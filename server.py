import http.server
import socketserver
import json
import sqlite3
import hashlib
import os
import threading
import urllib.request
import urllib.parse
import uuid
import base64

PORT = 8000
DB_FILE = "database.sqlite"
WEBHOOK_URL = "https://gupy2.app.n8n.cloud/webhook/contracts/upload"

# --- Database Setup ---
def init_db():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contracts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            filename TEXT NOT NULL,
            status TEXT NOT NULL,
            risk_level TEXT,
            analysis_data TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    conn.commit()
    conn.close()

def hash_password(password, salt=None):
    if salt is None:
        salt = os.urandom(16).hex()
    dk = hashlib.pbkdf2_hmac('sha256', password.encode(), salt.encode(), 100000)
    return f"{salt}${dk.hex()}"

def verify_password(stored_password, provided_password):
    try:
        salt, stored_hash = stored_password.split('$')
        dk = hashlib.pbkdf2_hmac('sha256', provided_password.encode(), salt.encode(), 100000)
        return dk.hex() == stored_hash
    except Exception:
        return False

# In-memory session store (In production, use Redis or a DB table)
SESSIONS = {}

def create_session(user_id):
    token = uuid.uuid4().hex
    SESSIONS[token] = user_id
    return token

def get_user_from_session(handler):
    token = handler.headers.get('X-Session-Token')
    return SESSIONS.get(token)

init_db()

# --- n8n Integration Background Task ---
def process_contract_n8n(contract_id, filename, b64content, user_id):
    print(f"[DEBUG] Iniciando processamento do contrato #{contract_id}: {filename} (User: {user_id})")
    try:
        file_data = base64.b64decode(b64content)
        print(f"[DEBUG] Conteúdo Base64 decodificado. Tamanho: {len(file_data)} bytes")
        
        boundary = uuid.uuid4().hex
        headers = {'Content-Type': f'multipart/form-data; boundary={boundary}'}
        
        body = bytearray()
        
        # Add contract_id
        body.extend(f'--{boundary}\r\n'.encode('utf-8'))
        body.extend(b'Content-Disposition: form-data; name="contract_id"\r\n\r\n')
        body.extend(f'{contract_id}\r\n'.encode('utf-8'))
        
        # Add user_id (required by n8n workflow)
        body.extend(f'--{boundary}\r\n'.encode('utf-8'))
        body.extend(b'Content-Disposition: form-data; name="user_id"\r\n\r\n')
        body.extend(f'{user_id}\r\n'.encode('utf-8'))
        
        # Add file
        body.extend(f'--{boundary}\r\n'.encode('utf-8'))
        body.extend(f'Content-Disposition: form-data; name="files"; filename="{filename}"\r\n'.encode('utf-8'))
        body.extend(b'Content-Type: application/pdf\r\n\r\n')
        body.extend(file_data)
        body.extend(b'\r\n')
        
        body.extend(f'--{boundary}--\r\n'.encode('utf-8'))
        
        print(f"[DEBUG] Enviando POST para: {WEBHOOK_URL}")
        req = urllib.request.Request(WEBHOOK_URL, data=body, headers=headers, method='POST')
        
        try:
            with urllib.request.urlopen(req, timeout=120) as response:
                status = response.getcode()
                res_body = response.read().decode('utf-8')
                print(f"[DEBUG] Resposta do n8n (Status {status}): {res_body}")
                
                conn = sqlite3.connect(DB_FILE)
                cursor = conn.cursor()
                
                try:
                    res_json = json.loads(res_body)
                    risk_level = res_json.get('risk_level', 'Desconhecido')
                    cursor.execute("UPDATE contracts SET status = 'completed', risk_level = ?, analysis_data = ? WHERE id = ?", (risk_level, res_body, contract_id))
                except json.JSONDecodeError:
                    print(f"[DEBUG] Resposta não é JSON: {res_body}")
                    cursor.execute("UPDATE contracts SET status = 'completed', analysis_data = ? WHERE id = ?", (res_body, contract_id))
                    
                conn.commit()
                conn.close()
                print(f"[DEBUG] Banco de dados atualizado para o contrato #{contract_id}")
        except urllib.error.HTTPError as e:
            err_body = ''
            try:
                err_body = e.read().decode('utf-8')
            except Exception:
                pass
            print(f"[DEBUG] Erro HTTP do n8n (Status {e.code}): {err_body}")

            # Caso especial: n8n recebeu os dados mas o workflow não tem nó "Respond to Webhook"
            # Neste caso, os dados chegaram ao n8n. Tentamos salvar a resposta mesmo assim.
            if e.code == 500 and 'No Respond to Webhook' in err_body:
                print(f"[DEBUG] n8n recebeu os dados mas falta o nó 'Respond to Webhook' no workflow.")
                print(f"[AVISO] Adicione um nó 'Respond to Webhook' ao seu workflow n8n para completar a integração.")
                # Deixar o contrato como 'processing' — o n8n recebeu mas não respondeu
                # Marcar como failed com uma mensagem clara para o usuário
                conn = sqlite3.connect(DB_FILE)
                cursor = conn.cursor()
                cursor.execute(
                    "UPDATE contracts SET status = 'failed', analysis_data = ? WHERE id = ?",
                    ('Erro de configuração n8n: Adicione um nó "Respond to Webhook" ao final do seu workflow n8n. Os dados chegaram ao n8n, mas o workflow não retornou uma resposta.', contract_id)
                )
                conn.commit()
                conn.close()
                return  # Não re-lançar como exceção genérica

            # Tentar parsear a resposta de erro — talvez o n8n tenha incluído dados úteis
            try:
                res_json = json.loads(err_body)
                if 'risk_level' in res_json or 'summary' in res_json:
                    print(f"[DEBUG] n8n retornou dados de análise mesmo num status de erro. Salvando...")
                    risk_level = res_json.get('risk_level', 'Desconhecido')
                    conn = sqlite3.connect(DB_FILE)
                    cursor = conn.cursor()
                    cursor.execute("UPDATE contracts SET status = 'completed', risk_level = ?, analysis_data = ? WHERE id = ?", (risk_level, err_body, contract_id))
                    conn.commit()
                    conn.close()
                    return
            except Exception:
                pass

            raise Exception(f"n8n HTTP Error {e.code}: {err_body}")
        except urllib.error.URLError as e:
            print(f"[DEBUG] Erro de rede/conexão com n8n: {e}")
            raise Exception(f"Network Error: {e}")

    except Exception as e:
        print(f"[DEBUG] Erro crítico no processo n8n: {e}")
        conn = sqlite3.connect(DB_FILE)
        cursor = conn.cursor()
        cursor.execute("UPDATE contracts SET status = 'failed', analysis_data = ? WHERE id = ?", (str(e), contract_id))
        conn.commit()
        conn.close()

# --- HTTP Request Handler ---
class SimpleAuthHandler(http.server.SimpleHTTPRequestHandler):
    
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        
        if parsed.path == '/api/contracts':
            user_id = get_user_from_session(self)
            if not user_id:
                self._send_response(401, {"error": "Não autorizado"})
                return
                
            conn = sqlite3.connect(DB_FILE)
            cursor = conn.cursor()
            # Strict multi-tenancy: only fetch contracts for the logged-in user
            cursor.execute("SELECT id, filename, status, risk_level, created_at, analysis_data FROM contracts WHERE user_id = ? ORDER BY id DESC", (user_id,))
            rows = cursor.fetchall()
            conn.close()
            
            contracts = []
            for row in rows:
                contracts.append({
                    "id": row[0],
                    "filename": row[1],
                    "status": row[2],
                    "risk_level": row[3] or '-',
                    "created_at": row[4],
                    "analysis_data": json.loads(row[5]) if row[5] and row[5].startswith('{') else row[5]
                })
                
            self._send_response(200, contracts)
        else:
            # Serve static files properly
            super().do_GET()

    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        
        try:
            data = json.loads(post_data.decode('utf-8'))
        except json.JSONDecodeError:
            self._send_response(400, {"error": "Invalid JSON format."})
            return

        if self.path == '/api/register':
            self.handle_register(data)
        elif self.path == '/api/login':
            self.handle_login(data)
        elif self.path == '/api/upload':
            self.handle_upload(data)
        else:
            self._send_response(404, {"error": "Not Found"})

    def handle_upload(self, data):
        user_id = get_user_from_session(self)
        if not user_id:
            self._send_response(401, {"error": "Não autorizado"})
            return

        filename = data.get('filename')
        content = data.get('content')
        
        if not filename or not content:
            self._send_response(400, {"error": "Arquivo inválido"})
            return
            
        conn = sqlite3.connect(DB_FILE)
        cursor = conn.cursor()
        cursor.execute("INSERT INTO contracts (user_id, filename, status) VALUES (?, ?, 'processing')", (user_id, filename))
        contract_id = cursor.lastrowid
        conn.commit()
        conn.close()
        
        # Start background thread
        thread = threading.Thread(target=process_contract_n8n, args=(contract_id, filename, content, user_id))
        thread.start()
        
        self._send_response(200, {"message": "Upload started", "contract_id": contract_id})

    def handle_register(self, data):
        name = data.get('name', '').strip()
        email = data.get('email', '').strip().lower()
        password = data.get('password', '')

        if not name or not email or not password or len(password) < 6:
            self._send_response(400, {"error": "Nome, email e senha (mín. 6 chars) são obrigatórios."})
            return

        conn = sqlite3.connect(DB_FILE)
        cursor = conn.cursor()
        try:
            hashed = hash_password(password)
            cursor.execute("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)", 
                           (name, email, hashed))
            conn.commit()
            self._send_response(201, {"message": "Usuário registrado com sucesso."})
        except sqlite3.IntegrityError:
            self._send_response(409, {"error": "Este e-mail já está cadastrado."})
        except Exception as e:
            self._send_response(500, {"error": "Erro interno no servidor."})
        finally:
            conn.close()

    def handle_login(self, data):
        email = data.get('email', '').strip().lower()
        password = data.get('password', '')

        if not email or not password:
            self._send_response(400, {"error": "Email e senha são obrigatórios."})
            return

        conn = sqlite3.connect(DB_FILE)
        cursor = conn.cursor()
        cursor.execute("SELECT id, name, password_hash FROM users WHERE email = ?", (email,))
        user_row = cursor.fetchone()
        conn.close()

        if user_row and verify_password(user_row[2], password):
            token = create_session(user_row[0])
            self._send_response(200, {
                "message": "Login realizado com sucesso.", 
                "token": token,
                "user": {"id": user_row[0], "name": user_row[1], "email": email}
            })
        else:
            self._send_response(401, {"error": "E-mail ou senha inválidos."})

    def _send_response(self, status, payload):
        self.send_response(status)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS, DELETE, PATCH')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
        self.wfile.write(json.dumps(payload).encode('utf-8'))
        
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS, DELETE, PATCH')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
        
        

    def do_DELETE(self):
        user_id = get_user_from_session(self)
        if not user_id:
            self._send_response(401, {"error": "Não autorizado"})
            return

        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith('/api/contracts/'):
            try:
                contract_id = int(parsed.path.split('/')[-1])
            except ValueError:
                self._send_response(400, {"error": "ID inválido"})
                return

            conn = sqlite3.connect(DB_FILE)
            cursor = conn.cursor()
            # Multi-tenancy check: only delete if the user owns it
            cursor.execute("DELETE FROM contracts WHERE id = ? AND user_id = ?", (contract_id, user_id))
            conn.commit()
            
            if cursor.rowcount > 0:
                self._send_response(200, {"message": "Contrato excluído"})
            else:
                self._send_response(404, {"error": "Contrato não encontrado ou sem permissão"})
                
            conn.close()
        else:
            self._send_response(404, {"error": "Not Found"})

    def do_PATCH(self):
        user_id = get_user_from_session(self)
        if not user_id:
            self._send_response(401, {"error": "Não autorizado"})
            return

        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith('/api/contracts/'):
            try:
                contract_id = int(parsed.path.split('/')[-1])
            except ValueError:
                self._send_response(400, {"error": "ID inválido"})
                return

            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = json.loads(post_data.decode('utf-8'))
            
            new_filename = data.get('filename')
            if not new_filename:
                self._send_response(400, {"error": "Nome é obrigatório"})
                return

            conn = sqlite3.connect(DB_FILE)
            cursor = conn.cursor()
            # Multi-tenancy check
            cursor.execute("UPDATE contracts SET filename = ? WHERE id = ? AND user_id = ?", (new_filename, contract_id, user_id))
            conn.commit()
            
            if cursor.rowcount > 0:
                self._send_response(200, {"message": "Contrato atualizado"})
            else:
                self._send_response(404, {"error": "Contrato não encontrado ou sem permissão"})
                
            conn.close()
        else:
            self._send_response(404, {"error": "Not Found"})

if __name__ == "__main__":
    Handler = SimpleAuthHandler
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"Serving HTTP on port {PORT} with SQLite backend")
        httpd.serve_forever()
