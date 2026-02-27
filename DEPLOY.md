# Guia de Deploy - Stocche Forbes Contract Analysis 🚀

Este guia detalha o processo para colocar o sistema no ar em uma VPS Hostinger (Ubuntu).

## 1. Preparação Inicial da VPS
Acesse sua VPS via SSH:
```bash
ssh root@IP_DO_SEU_SERVIDOR
```

Atualize o sistema:
```bash
sudo apt update && sudo apt upgrade -y
```

## 2. Instalação de Dependências
Precisamos do Python para o backend, Nginx para o frontend e Git para trazer o código.

```bash
# Instalar Python, Pip e Nginx
sudo apt install python3 python3-pip nginx git -y

# Instalar Node.js e PM2 (Para manter o servidor rodando 24h)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

## 3. Clone do Projeto
Navegue para a pasta de sites do Nginx e clone seu repositório:

```bash
cd /var/www
# Substitua pela sua URL do GitHub
git clone https://github.com/pricardoeng/stoccheforbes.git
cd stoccheforbes
```

## 4. Configuração do Backend (Python)
Inicie o backend usando o PM2 para que ele reinicie sozinho caso o servidor caia:

```bash
# Iniciar o servidor python com PM2
pm2 start server.py --name "stocche-backend" --interpreter python3

# Salvar a lista de processos para reiniciar com o boot
pm2 save
pm2 startup
```

## 5. Configuração do Frontend (Nginx)
O Nginx servirá os arquivos HTML/JS e redirecionará as chamadas de API para o backend.

Crie um arquivo de configuração:
```bash
sudo nano /etc/nginx/sites-available/stoccheforbes
```

Cole o conteúdo abaixo (substitua `seu-dominio.com` pelo seu domínio ou IP):
```nginx
server {
    listen 80;
    server_name seu-dominio.com; # Ou o IP da VPS

    root /var/www/stoccheforbes;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Proxy para o Backend Python
    location /api {
        proxy_pass http://localhost:8000/api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Ative o site e reinicie o Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/stoccheforbes /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 6. Ajuste Final no Frontend
No seu `app.js` local, antes do último commit e push, certifique-se de que a `API_URL` aponta para o caminho relativo:

```javascript
// No arquivo app.js
const API_URL = '/api'; // Mudar de http://localhost:8000/api para apenas /api
```

## 7. Segurança (Opcional - Recomendado)
Instale o SSL gratuito (HTTPS) com o Certbot:

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d seu-dominio.com
```

---
### Comandos Úteis no Servidor
- **Ver logs do backend**: `pm2 logs stocche-backend`
- **Reiniciar backend**: `pm2 restart stocche-backend`
- **Ver erros do Nginx**: `sudo tail -f /var/log/nginx/error.log`
