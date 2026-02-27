// Router Simples para a SPA (Single Page Application)
const routes = {
    '/': renderHome,
    '/login': renderLogin,
    '/dashboard': renderDashboard,
    '/upload': renderDashboard, // Fallback for old URL
    '/analysis': renderAnalysis
};

// Componente Header Principal (Público)
function renderHeader() {
    return `
        <header class="app-header">
            <div class="container">
                <div class="logo-container">
                    <span class="logo">Stocche</span>
                    <span class="logo-white" style="font-weight: 300; font-size: 1.5rem;">Forbes</span>
                </div>
                <nav class="nav-links">
                    <a href="#" onclick="navigate('/')">Início</a>
                    <a href="#como-funciona">Como Funciona</a>
                    <a href="#beneficios">Benefícios</a>
                </nav>
                <div class="nav-actions">
                    <a href="#" class="btn-login" onclick="navigate('/login')">Entrar</a>
                    <button class="btn btn-primary" onclick="navigate('/login')">Começar Agora</button>
                </div>
            </div>
        </header>
    `;
}

// Componente Footer Principal (Público)
function renderFooter() {
    return `
        <footer class="app-footer">
            <div class="container text-center text-muted">
                <p>&copy; 2026 Stocche Forbes. Todos os direitos reservados.</p>
                <p class="mt-2" style="font-size: 0.85rem">Solução desenvolvida com Inteligência Artificial para análise contratual avançada.</p>
            </div>
        </footer>
    `;
}

// Página Inicial (Home)
function renderHome() {
    return `
        ${renderHeader()}
        <main class="view-container">
            <!-- Hero Section -->
            <section class="hero-section">
                <div class="container hero-content">
                    <div class="hero-text">
                        <span class="badge-new">Novo Sistema V1.0</span>
                        <h1>Analise contratos em minutos com Inteligência Artificial</h1>
                        <p class="hero-subtitle">Faça upload de múltiplos contratos e receba análises jurídicas detalhadas, identificação de riscos e respostas inteligentes em tempo recorde.</p>
                        <div class="hero-actions">
                            <button class="btn btn-primary btn-lg" onclick="navigate('/login')">
                                <i data-lucide="zap"></i> Começar Agora
                            </button>
                            <button class="btn btn-outline btn-lg" onclick="document.getElementById('como-funciona').scrollIntoView({behavior: 'smooth'})">
                                Entenda como funciona
                            </button>
                        </div>
                    </div>
                    <div class="hero-image-container">
                        <div class="glass-card mockup-card">
                            <div class="mockup-header">
                                <i data-lucide="file-check-2" style="color: var(--color-primary)"></i>
                                <span>Relatório de Análise.pdf</span>
                            </div>
                            <div class="mockup-body">
                                <div class="pulse-line"></div>
                                <div class="pulse-line short"></div>
                                <div class="risk-badge high">Risco: Médio</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Como Funciona Section -->
            <section id="como-funciona" class="steps-section">
                <div class="container">
                    <div class="section-title text-center mb-8">
                        <h2>Como Funciona em 3 Passos</h2>
                        <p>Simplicidade e eficiência na ponta dos seus dedos.</p>
                    </div>
                    <div class="steps-grid">
                        <div class="step-card">
                            <div class="step-icon">
                                <i data-lucide="upload-cloud"></i>
                            </div>
                            <h3>1. Envie seus contratos</h3>
                            <p>Faça upload de múltiplos arquivos PDF ou DOCX em um ambiente seguro e criptografado.</p>
                        </div>
                        <div class="step-card">
                            <div class="step-icon">
                                <i data-lucide="cpu"></i>
                            </div>
                            <h3>2. A IA analisa automaticamente</h3>
                            <p>Nossa inteligência artificial avançada lê, interpreta e extrai cláusulas importantes e riscos ocultos.</p>
                        </div>
                        <div class="step-card">
                            <div class="step-icon">
                                <i data-lucide="message-square-text"></i>
                            </div>
                            <h3>3. Receba insights e pergunte</h3>
                            <p>Obtenha resumos executivos detalhados e faça perguntas específicas diretamente ao contrato no nosso chat virtual.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Benefícios Section -->
            <section id="beneficios" class="benefits-section bg-gray">
                <div class="container">
                    <div class="section-title text-center mb-8">
                        <h2>Por que usar nossa ferramenta?</h2>
                        <p>Vantagens competitivas para equipes jurídicas de alta performance.</p>
                    </div>
                    <div class="benefits-grid">
                        <div class="benefit-item">
                            <i data-lucide="clock" class="benefit-icon"></i>
                            <h4>Economia de Tempo</h4>
                            <p>Reduza horas de leitura manual com resumos instantâneos.</p>
                        </div>
                        <div class="benefit-item">
                            <i data-lucide="layers" class="benefit-icon"></i>
                            <h4>Padronização</h4>
                            <p>Análises uniformes e comparáveis de todos os contratos.</p>
                        </div>
                        <div class="benefit-item">
                            <i data-lucide="alert-triangle" class="benefit-icon"></i>
                            <h4>Identificação Rápida de Riscos</h4>
                            <p>Destaque imediato para cláusulas abusivas ou incomuns.</p>
                        </div>
                        <div class="benefit-item">
                            <i data-lucide="folder-check" class="benefit-icon"></i>
                            <h4>Organização Centralizada</h4>
                            <p>Todos os seus documentos inteligentes em um só lugar seguro.</p>
                        </div>
                        <div class="benefit-item">
                            <i data-lucide="brain" class="benefit-icon"></i>
                            <h4>Apoio Estratégico</h4>
                            <p>Decisões embasadas por dados extraídos com precisão.</p>
                        </div>
                        <div class="benefit-item">
                            <i data-lucide="shield-check" class="benefit-icon"></i>
                            <h4>Confidencialidade</h3>
                            <p>Seus contratos protegidos por protocolos de segurança rigorosos.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
        ${renderFooter()}
    `;
}

// Área de Autenticação (Login & Register)
const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:8000/api'
    : '/api';

function renderLogin() {
    return `
        <div class="auth-container">
            <div class="auth-card">
                <div class="text-center mb-8">
                    <div class="logo" style="justify-content: center; font-size: 2rem;">
                        <span style="color: var(--color-primary)">STOCCHE</span>
                        <span style="color: var(--color-gray-800)">FORBES</span>
                    </div>
                    <p class="text-muted mt-2">Área Restrita - Análise Contratual</p>
                </div>
                
                <div id="auth-error" style="color: #EF4444; margin-bottom: 16px; text-align: center; font-size: 0.9rem; display: none;"></div>
                
                <form id="login-form" class="auth-form" onsubmit="event.preventDefault(); handleAuthAction('login')">
                    <div class="form-group">
                        <label for="email">E-mail Corporativo</label>
                        <input type="email" id="email" class="form-control" placeholder="advogado@stoccheforbes.com.br" required>
                    </div>
                    <div class="form-group mt-4">
                        <label for="password">Senha</label>
                        <input type="password" id="password" class="form-control" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block mt-8">Entrar na Plataforma</button>
                    <div class="text-center mt-4">
                        <p style="font-size: 0.9rem" class="text-muted">Não possui conta? <a href="#" onclick="event.preventDefault(); toggleAuthForm('register')" style="color: var(--color-primary); font-weight: 500;">Criar uma conta</a></p>
                    </div>
                </form>

                <form id="register-form" class="auth-form" onsubmit="event.preventDefault(); handleAuthAction('register')" style="display: none;">
                    <div class="form-group">
                        <label for="reg-name">Nome Completo</label>
                        <input type="text" id="reg-name" class="form-control" placeholder="Seu Nome" required>
                    </div>
                    <div class="form-group mt-4">
                        <label for="reg-email">E-mail Corporativo</label>
                        <input type="email" id="reg-email" class="form-control" placeholder="advogado@stoccheforbes.com.br" required>
                    </div>
                    <div class="form-group mt-4">
                        <label for="reg-password">Senha</label>
                        <input type="password" id="reg-password" class="form-control" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block mt-8">Criar Conta</button>
                    <div class="text-center mt-4">
                        <p style="font-size: 0.9rem" class="text-muted">Já possui conta? <a href="#" onclick="event.preventDefault(); toggleAuthForm('login')" style="color: var(--color-primary); font-weight: 500;">Faça o login</a></p>
                    </div>
                </form>

                <div class="text-center mt-4 text-muted">
                    <p style="font-size: 0.9rem; margin-top: 16px;"><a href="#" onclick="navigate('/')" style="color: var(--color-primary); font-weight: 500;">&larr; Voltar para a Home</a></p>
                </div>
            </div>
        </div>
    `;
}

window.toggleAuthForm = function (type) {
    const errorDiv = document.getElementById('auth-error');
    errorDiv.style.display = 'none';
    errorDiv.style.color = '#EF4444';
    if (type === 'register') {
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'block';
    } else {
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('login-form').style.display = 'block';
    }
}

window.handleAuthAction = async function (action) {
    const errorDiv = document.getElementById('auth-error');
    errorDiv.style.display = 'none';
    let data = {};
    let endpoint = '';

    if (action === 'login') {
        data.email = document.getElementById('email').value;
        data.password = document.getElementById('password').value;
        endpoint = '/login';
    } else {
        data.name = document.getElementById('reg-name').value;
        data.email = document.getElementById('reg-email').value;
        data.password = document.getElementById('reg-password').value;
        endpoint = '/register';
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            if (action === 'login') {
                localStorage.setItem('token', result.token);
                localStorage.setItem('user', JSON.stringify(result.user));
                navigate('/dashboard');
            } else {
                toggleAuthForm('login');
                errorDiv.innerText = 'Conta criada com sucesso! Faça seu login.';
                errorDiv.style.color = '#10B981';
                errorDiv.style.display = 'block';

                // Clear fields
                document.getElementById('reg-name').value = '';
                document.getElementById('reg-email').value = '';
                document.getElementById('reg-password').value = '';
            }
        } else {
            errorDiv.style.color = '#EF4444';
            errorDiv.innerText = result.error || 'Ocorreu um erro.';
            errorDiv.style.display = 'block';
        }
    } catch (e) {
        errorDiv.style.color = '#EF4444';
        errorDiv.innerText = 'Erro ao conectar no servidor. Certifique-se que o backend python está rodando.';
        errorDiv.style.display = 'block';
    }
}

window.handleAuthActionAutoLogin = async function (email, password) {
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const result = await response.json();
        if (response.ok) {
            localStorage.setItem('user', JSON.stringify(result.user));
            navigate('/dashboard');
        }
    } catch (e) {
        console.error("Auto login falhou:", e);
    }
}

// Área Logada - Layout Base
function renderLayoutLogado(content, activeMenu = 'dashboard') {
    const user = JSON.parse(localStorage.getItem('user')) || { name: 'Usuário' };
    const nameParts = user.name.split(' ');
    const initials = nameParts.length > 1
        ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
        : nameParts[0].substring(0, 2).toUpperCase();

    return `
        <div class="layout-logado">
            <input type="file" id="dashboard-file-input" multiple accept="application/pdf" style="display: none;" onchange="handleFileSelect(event)">
            <!-- Sidebar -->
            <aside class="sidebar">
                <div class="sidebar-header">
                    <div class="logo">
                        <span style="color: var(--color-primary)">STOCCHE</span>
                        <span style="color: var(--color-white)">FORBES</span>
                    </div>
                </div>
                <nav class="sidebar-nav">
                    <a href="#" onclick="event.preventDefault(); navigate('/dashboard')" class="menu-item ${activeMenu === 'dashboard' ? 'active' : ''}">
                        <i data-lucide="layout-dashboard"></i> Dashboard
                    </a>
                    <a href="#" onclick="event.preventDefault(); triggerUpload();" class="menu-item ${activeMenu === 'upload' ? 'active' : ''}">
                        <i data-lucide="upload-cloud"></i> Enviar Contratos
                    </a>
                </nav>
                <div class="sidebar-footer">
                    <a href="#" onclick="event.preventDefault(); navigate('/')" class="menu-item text-danger">
                        <i data-lucide="log-out"></i> Sair
                    </a>
                </div>
            </aside>

            <!-- Main Content -->
        <div class="main-content">
            <header class="topbar">
                <div class="topbar-search">
                    <i data-lucide="search" class="text-muted"></i>
                    <input type="text" placeholder="Buscar contratos...">
                </div>
                <div class="topbar-user">
                    <div class="user-avatar">${initials}</div>
                    <span>${user.name}</span>
                </div>
            </header>
            <main class="page-content view-container">
                ${content}
            </main>
        </div>
        
        <!-- Modal Root -->
        <div id="upload-modal-root"></div>
        
        <!-- Blocking Loader -->
        <div id="blocking-loader" class="blocking-loader" style="display: none;">
            <div class="ai-animation-container">
                <div class="ai-pulse-ring"></div>
                <div class="ai-pulse-ring"></div>
                <div class="ai-pulse-ring"></div>
                <i data-lucide="brain-circuit" class="ai-brain-icon"></i>
            </div>
            <h2>Analisando seus contratos...</h2>
            <p>Nossa inteligência artificial está processando as cláusulas e riscos.</p>
            <p class="timer-warning mt-4">Pode levar até 3 minutos para documentos complexos.</p>
            <p style="font-size: 0.9rem; margin-top: 10px;" class="text-muted">Por favor, mantenha esta tela aberta.</p>
        </div>
        </div>
    `;
}

// Dashboard View
window.currentContracts = [];

function renderDashboard() {
    console.log("Rendering Dashboard View...");
    setTimeout(() => {
        if (window.fetchContracts) window.fetchContracts();
    }, 50);

    const content = `
        <div class="dashboard-header">
            <div>
                <h1 class="page-title">Meus Contratos</h1>
                <p class="text-muted mt-2">Acompanhe as análises estruturadas dos seus documentos.</p>
            </div>
        </div>

        <div class="filters-container mt-8">
            <div class="filter-row">
                <div class="filter-item">
                    <label>Status do Processamento</label>
                    <div class="select-wrapper">
                        <select class="form-control" onchange="fetchContracts(this.value, document.getElementById('sort-select').value)">
                            <option value="">Apresentar Todos</option>
                            <option value="completed">Concluídos</option>
                            <option value="processing">Em análise</option>
                            <option value="failed">Falhas</option>
                        </select>
                    </div>
                </div>
                <div class="filter-item">
                    <label>Ordenar Por</label>
                    <div class="select-wrapper">
                        <select id="sort-select" class="form-control" onchange="fetchContracts(document.querySelector('.filters-container select').value, this.value)">
                            <option value="newest">Mais recentes</option>
                            <option value="criticality">Maior Criticidade</option>
                            <option value="lowest_risk">Menor Risco</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <div id="contracts-grid" class="contract-grid">
            <div class="loader-container" style="grid-column: 1/-1; text-align: center; padding: 60px;">
                <div class="spinner"></div>
                <p class="mt-4 text-muted">Buscando sua base de contratos...</p>
            </div>
        </div>
    `;
    return renderLayoutLogado(content, 'dashboard');
}

window.fetchContracts = async function (statusFilter = '', sortBy = 'newest') {
    console.log("Fetching contracts...");
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');
    if (!user || !token) {
        navigate('/login');
        return;
    }
    try {
        const response = await fetch(`${API_URL}/contracts`, {
            headers: { 'X-Session-Token': token }
        });
        if (response.status === 401) {
            localStorage.clear();
            navigate('/login');
            return;
        }
        let contracts = await response.json();
        console.log(`Fetched ${contracts.length} contracts.`);

        // Ensure analysis_data is parsed if it's a string
        contracts = contracts.map(c => {
            if (typeof c.analysis_data === 'string') {
                try {
                    c.analysis_data = JSON.parse(c.analysis_data);
                } catch (e) { }
            }
            return c;
        });

        window.currentContracts = contracts;

        if (statusFilter) {
            contracts = contracts.filter(c => c.status === statusFilter);
        }

        // Sorting Logic
        if (sortBy === 'criticality') {
            contracts.sort((a, b) => {
                const getRiskScore = (risk) => {
                    if (!risk) return 0;
                    if (risk.includes('Crítico') || risk.includes('Critical')) return 100;
                    if (risk.includes('Alto') || risk.includes('High')) return 75;
                    if (risk.includes('Médio') || risk.includes('Medium')) return 50;
                    if (risk.includes('Baixo') || risk.includes('Low')) return 25;
                    // Try to parse number if format is "82/100"
                    const match = risk.match(/(\d+)\/100/);
                    if (match) return parseInt(match[1]);
                    return 0;
                };
                return getRiskScore(b.risk_level) - getRiskScore(a.risk_level);
            });
        } else if (sortBy === 'lowest_risk') {
            contracts.sort((a, b) => {
                const getRiskScore = (risk) => {
                    if (!risk) return 1000;
                    if (risk.includes('Baixo') || risk.includes('Low')) return 10;
                    if (risk.includes('Médio') || risk.includes('Medium')) return 50;
                    if (risk.includes('Alto') || risk.includes('High')) return 100;
                    if (risk.includes('Crítico') || risk.includes('Critical')) return 200;
                    return 50;
                };
                return getRiskScore(a.risk_level) - getRiskScore(b.risk_level);
            });
        }
        // default is newest, which comes from server

        let html = '';
        if (contracts.length === 0) {
            html = '<div class="text-muted" style="grid-column: 1/-1; text-align: center; padding: 40px;">Nenhum contrato encontrado.</div>';
        } else {
            contracts.forEach(c => {
                const date = new Date(c.created_at).toLocaleDateString('pt-BR');
                const analysis = c.analysis_data || {};

                // Get parties string
                let partiesStr = 'Partes não identificadas';
                if (analysis.parties && Array.isArray(analysis.parties)) {
                    partiesStr = analysis.parties.map(p => p.name).join(' x ');
                }

                // Risk level and score
                let riskClass = 'medium';
                const riskLabel = c.risk_level || 'Médio';
                const lowerRisk = riskLabel.toLowerCase();
                if (lowerRisk.includes('baixo') || lowerRisk.includes('low')) riskClass = 'low';
                if (lowerRisk.includes('alto') || lowerRisk.includes('high') || lowerRisk.includes('crítico')) riskClass = 'high';

                // Critical clauses
                const redFlagsCount = (analysis.red_flags && Array.isArray(analysis.red_flags)) ? analysis.red_flags.length : 0;

                // Financials
                const value = (analysis.financials && analysis.financials.price_or_value) ? analysis.financials.price_or_value : 'Consultar análise';
                const terms = (analysis.financials && analysis.financials.payment_terms) ? analysis.financials.payment_terms : '-';

                // Tags (extract from red flags or object)
                let tags = ['Multa', 'Juros', 'Rescisão'];
                if (analysis.object_and_scope && analysis.object_and_scope.object) {
                    if (analysis.object_and_scope.object.toLowerCase().includes('compra')) tags.push('M&A');
                }

                let statusOverlay = '';
                if (c.status === 'processing') {
                    statusOverlay = `
                        <div style="position: absolute; inset:0; background: rgba(255,255,255,0.8); display:flex; flex-direction:column; align-items:center; justify-content:center; z-index:5;">
                            <div class="spinner"></div>
                            <p style="margin-top:10px; font-weight:600; color:var(--color-primary);"> IA analisando...</p>
                        </div>
                    `;
                }

                html += `
                    <div class="contract-card risk-${riskClass}" onclick="openAnalysis(${c.id})">
                        ${statusOverlay}
                        <div class="card-actions-overlay" onclick="event.stopPropagation()">
                             <button class="btn-action" onclick="editContractName(${c.id}, '${c.filename}')"><i data-lucide="edit-3" style="width:14px;"></i></button>
                             <button class="btn-action" onclick="deleteContract(${c.id})"><i data-lucide="trash-2" style="width:14px; color:var(--color-primary);"></i></button>
                        </div>

                        <div class="card-header-row">
                            <div class="card-title-group">
                                <h3 class="card-main-title">${c.filename}</h3>
                                <p class="card-subtitle">Partes: ${partiesStr}</p>
                            </div>
                            <span class="risk-pill ${riskClass}">
                                ${riskLabel}
                            </span>
                        </div>

                        <div class="card-info-grid">
                            <div class="info-item">
                                <span class="info-label">Risco</span>
                                <span class="info-value ${riskClass === 'high' ? 'critical' : ''}">${riskLabel}</span>
                                <span style="font-size:0.7rem; color:var(--color-text-muted)">${redFlagsCount} cláusulas críticas</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">Valor e Prazo</span>
                                <span class="info-value">${value}</span>
                                <span style="font-size:0.7rem; color:var(--color-text-muted)">${terms}</span>
                            </div>
                        </div>

                        <div class="card-responsible">
                            <strong>Advogado responsável:</strong> Carolina Stocche
                        </div>

                        <div class="card-tag-group">
                            ${tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                        </div>
                        
                        <div style="margin-top: auto; display:flex; justify-content:space-between; align-items:center; font-size: 0.75rem; color: var(--color-text-muted); opacity: 0.7;">
                            <span>ID: #${c.id}</span>
                            <span>Enviado em: ${date}</span>
                        </div>
                    </div>
                `;
            });
        }

        const grid = document.getElementById('contracts-grid');
        if (grid) {
            grid.innerHTML = html;
            if (window.lucide) window.lucide.createIcons();
        }
    } catch (e) {
        console.error("Erro ao buscar contratos", e);
    }
}

window.deleteContract = async function (id) {
    if (!confirm('Tem certeza que deseja excluir esta análise de forma permanente?')) return;
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/contracts/${id}`, {
            method: 'DELETE',
            headers: { 'X-Session-Token': token }
        });
        if (response.ok) {
            fetchContracts();
        } else {
            const err = await response.json();
            alert('Erro ao excluir: ' + (err.error || 'Erro desconhecido'));
        }
    } catch (e) {
        alert('Falha de conexão.');
    }
}

window.editContractName = async function (id, currentName) {
    const newName = prompt('Novo nome para o contrato:', currentName);
    if (!newName || newName === currentName) return;

    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/contracts/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'X-Session-Token': token
            },
            body: JSON.stringify({ filename: newName })
        });
        if (response.ok) {
            fetchContracts();
        } else {
            const err = await response.json();
            alert('Erro ao renomear: ' + (err.error || 'Erro desconhecido'));
        }
    } catch (e) {
        alert('Falha de conexão.');
    }
}

window.triggerUpload = function () {
    window.openUploadModal();
};

window.openUploadModal = function (files = []) {
    const root = document.getElementById('upload-modal-root');
    if (!root) return;

    let modalContent = '';
    if (files.length === 0) {
        modalContent = `
            <div class="text-center">
                <div class="upload-icon mb-4" style="font-size: 3rem; color: var(--color-primary)">
                    <i data-lucide="file-up"></i>
                </div>
                <h3>Enviar Novos Contratos</h3>
                <p class="text-muted mt-2 mb-6">Por favor, selecione arquivos no formato <strong>PDF</strong> para análise inteligente de cláusulas e riscos.</p>
                <button class="btn btn-primary btn-lg btn-block" onclick="document.getElementById('dashboard-file-input').click()">
                    Selecionar Arquivos
                </button>
            </div>
        `;
    } else {
        modalContent = `
            <div>
                <h4 class="mb-4">Arquivos Carregados (${files.length})</h4>
                <div class="modal-file-list">
                    ${files.map((f, i) => `
                        <div class="modal-file-item">
                            <i data-lucide="file-text" style="color: var(--color-primary)"></i>
                            <div style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <strong>${f.name}</strong>
                                <div class="text-muted" style="font-size: 0.75rem">${(f.size / 1024 / 1024).toFixed(2)} MB</div>
                            </div>
                            <button class="btn-ghost" onclick="removeFile(${i})" style="padding: 4px;"><i data-lucide="x" style="width:14px;"></i></button>
                        </div>
                    `).join('')}
                </div>
                <button class="btn btn-primary btn-lg btn-block mt-6" onclick="simulateUpload()">
                    Enviar para Análise com IA
                </button>
                <button class="btn btn-ghost btn-block mt-2" onclick="document.getElementById('dashboard-file-input').click()">
                    Adicionar mais arquivos
                </button>
            </div>
        `;
    }

    root.innerHTML = `
        <div class="modal-backdrop">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Upload de Contratos</h2>
                    <button class="btn-ghost" onclick="closeUploadModal()"><i data-lucide="x"></i></button>
                </div>
                <div class="modal-body">
                    ${modalContent}
                </div>
            </div>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
}

window.closeUploadModal = function () {
    const root = document.getElementById('upload-modal-root');
    if (root) root.innerHTML = '';
    window.selectedFilesToUpload = [];
}

// Upload feature is now inline on dashboard

// Lógica Visual do Upload
window.selectedFilesToUpload = [];

window.handleFileSelect = function (event) {
    const files = event.target.files;
    const validFiles = Array.from(files).filter(f => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'));

    if (validFiles.length < files.length) {
        alert("Apenas arquivos no formato PDF são suportados. Os demais foram descartados.");
    }

    if (validFiles.length > 0) {
        window.selectedFilesToUpload = [...window.selectedFilesToUpload, ...validFiles];
        window.openUploadModal(window.selectedFilesToUpload);
    }
};

window.removeFile = function (index) {
    window.selectedFilesToUpload.splice(index, 1);
    if (window.selectedFilesToUpload.length === 0) {
        window.openUploadModal();
    } else {
        window.openUploadModal(window.selectedFilesToUpload);
    }
}

window.simulateUpload = async function () {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || window.selectedFilesToUpload.length === 0) return;

    // Show blocking loader
    document.getElementById('upload-modal-root').innerHTML = '';
    document.getElementById('blocking-loader').style.display = 'flex';

    const uploadedIds = [];

    for (const file of window.selectedFilesToUpload) {
        try {
            const base64 = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result.split(',')[1]);
                reader.readAsDataURL(file);
            });

            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/upload`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Session-Token': token
                },
                body: JSON.stringify({
                    filename: file.name,
                    content: base64
                })
            });

            if (response.ok) {
                const res = await response.json();
                uploadedIds.push(res.contract_id);
            }
        } catch (e) {
            console.error("Upload falhou", e);
        }
    }

    // Start Polling if we have at least one success
    if (uploadedIds.length > 0) {
        window.pollAnalysisStatus(uploadedIds);
    } else {
        document.getElementById('blocking-loader').style.display = 'none';
        alert('Falha ao enviar os arquivos para o servidor. Por favor, tente novamente.');
        window.openUploadModal(window.selectedFilesToUpload);
    }
};

window.pollAnalysisStatus = function (ids) {
    const user = JSON.parse(localStorage.getItem('user'));
    let attempts = 0;
    let interval = setInterval(async () => {
        attempts++;
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`${API_URL}/contracts`, {
                headers: { 'X-Session-Token': token }
            });
            const contracts = await response.json();

            // Check if all our new IDs are no longer "processing"
            const myContracts = contracts.filter(c => ids.includes(c.id));
            const allFinished = myContracts.length > 0 && myContracts.every(c => c.status !== 'processing');

            if (allFinished || attempts > 90) { // Timeout after ~3 minutes (90 * 2s)
                clearInterval(interval);
                document.getElementById('blocking-loader').style.display = 'none';
                window.selectedFilesToUpload = [];
                navigate('/dashboard');
                if (attempts > 90) {
                    alert('A análise está demorando um pouco. Você pode aguardar no Dashboard ou recarregar a página para ver o status atualizado na tabela.');
                }
            }
        } catch (e) {
            console.error("Erro no polling", e);
        }
    }, 2000);
};

window.openAnalysis = function (id) {
    const contract = window.currentContracts.find(c => c.id === id);
    if (contract) {
        window.currentAnalysis = contract;
        navigate('/analysis');
    }
}

function renderAnalysis() {
    const c = window.currentAnalysis;
    if (!c) {
        setTimeout(() => navigate('/dashboard'), 100);
        return '<div>Loading...</div>';
    }

    const data = c.analysis_data || {};

    // Severity Helper
    const getSeverityClass = (sev) => {
        const s = (sev || '').toLowerCase();
        if (s.includes('alto') || s.includes('alta') || s.includes('high')) return 'severity-high';
        if (s.includes('baixo') || s.includes('baixa') || s.includes('low')) return 'severity-low';
        return 'severity-medium';
    };

    const getRiskCardClass = (sev) => {
        const s = (sev || '').toLowerCase();
        if (s.includes('alto') || s.includes('alta') || s.includes('high')) return 'high';
        if (s.includes('baixo') || s.includes('baixa') || s.includes('low')) return 'low';
        return 'medium';
    }

    // Mapping from n8n Schema
    const severityLabel = c.risk_level || data.risk_level || (data.red_flags && data.red_flags.some(r => r.severity === 'high') ? 'Alto' : 'Médio');
    const severityClass = getSeverityClass(severityLabel);

    // Metadata
    const uploadDate = c.created_at ? new Date(c.created_at).toLocaleDateString('pt-BR') : 'Recente';
    const statusLabel = c.status === 'completed' ? 'Concluído' : 'Processando';
    const statusIcon = c.status === 'completed' ? 'check-circle' : 'clock';

    // Content Mapping from n8n JSON
    const summary = data.summary_executive || data.resumo || "Resumo não disponível.";
    const parties = Array.isArray(data.parties) ? data.parties : [];
    const object = (data.object_and_scope && data.object_and_scope.object) || data.objeto || "Não especificado";
    const financial = {
        valor: (data.financials && data.financials.price_or_value) || 'Não identificado',
        prazos: (data.financials && data.financials.payment_terms) || 'Não identificado'
    };
    const obligations = {
        contratante: (data.obligations && data.obligations.party_a) || [],
        contratada: (data.obligations && data.obligations.party_b) || []
    };
    const critical = Array.isArray(data.red_flags) ? data.red_flags.filter(r => r.severity === 'high') : [];
    const penalties = (data.sla_and_quality && data.sla_and_quality.penalties) || (data.termination && data.termination.rescission_penalties) || "Não identificado";
    const law = (data.jurisdiction && data.jurisdiction.governing_law) || "Não especificado";
    const risks = Array.isArray(data.red_flags) ? data.red_flags : [];
    const attention = Array.isArray(data.missing_points) ? data.missing_points : [];
    const questions = Array.isArray(data.questions_to_ask_client) ? data.questions_to_ask_client : [];

    const content = `
        <div class="analysis-header-institutional">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                    <h1>${c.filename}</h1>
                    <div class="analysis-meta">
                        <div class="analysis-meta-item">
                            <i data-lucide="user"></i>
                            <span>Cliente: ${data.client_name || 'Individual'}</span>
                        </div>
                        <div class="analysis-meta-item">
                            <i data-lucide="calendar"></i>
                            <span>Upload: ${uploadDate}</span>
                        </div>
                        <div class="analysis-meta-item">
                            <i data-lucide="${statusIcon}"></i>
                            <span>Status: <strong>${statusLabel}</strong></span>
                        </div>
                    </div>
                </div>
                <div class="analysis-actions">
                    <button class="btn btn-outline" onclick="window.print()">
                        <i data-lucide="download"></i> Exportar PDF
                    </button>
                    <button class="btn btn-ghost" onclick="navigate('/dashboard')">
                        <i data-lucide="arrow-left"></i> Voltar
                    </button>
                    <button class="btn btn-delete-analysis" onclick="window.handleDeleteWithConfirm(${c.id})">
                        <i data-lucide="trash-2"></i> Excluir
                    </button>
                </div>
            </div>
        </div>

        <div class="analysis-grid">
            <div class="analysis-content">
                
                <!-- Resumo e Risco -->
                <div class="info-card">
                    <div class="info-card-header">
                        <i data-lucide="file-text"></i>
                        <h3>Resumo Executivo & Risco Geral</h3>
                        <div style="margin-left: auto;">
                            <span class="severity-badge ${severityClass}">
                                <i data-lucide="shield"></i> Risco: ${severityLabel}
                            </span>
                        </div>
                    </div>
                    <div class="info-card-body">
                        <p style="font-size: 1.1rem; line-height: 1.6; color: var(--color-gray-800)">${summary}</p>
                    </div>
                </div>

                <div class="details-grid">
                    <!-- Partes Envolvidas -->
                    <div class="info-card">
                        <div class="info-card-header">
                            <i data-lucide="users"></i>
                            <h3>Partes Envolvidas</h3>
                        </div>
                        <div class="info-card-body">
                            ${parties.length ? parties.map(p => `
                                <div class="mb-2"><strong>${p.role || 'Parte'}:</strong> ${p.name}</div>
                            `).join('') : '<p class="text-muted">Partes não identificadas.</p>'}
                        </div>
                    </div>

                    <!-- Objeto e Escopo -->
                    <div class="info-card">
                        <div class="info-card-header">
                            <i data-lucide="target"></i>
                            <h3>Objeto e Escopo</h3>
                        </div>
                        <div class="info-card-body">
                            <p>${object}</p>
                        </div>
                    </div>

                    <!-- Financeiro -->
                    <div class="info-card full-width">
                        <div class="info-card-header">
                            <i data-lucide="dollar-sign"></i>
                            <h3>Valores, Prazos e Condições Financeiras</h3>
                        </div>
                        <div class="info-card-body">
                            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                                <div>
                                    <h4 class="mb-2">Valores</h4>
                                    <p>${financial.valor}</p>
                                </div>
                                <div>
                                    <h4 class="mb-2">Prazos e Pagamento</h4>
                                    <p>${financial.prazos}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Obrigações -->
                    <div class="info-card full-width">
                        <div class="info-card-header">
                            <i data-lucide="clipboard-list"></i>
                            <h3>Obrigações das Partes</h3>
                        </div>
                        <div class="info-card-body">
                            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                                <div>
                                    <h4 class="mb-2 text-primary" style="color:var(--color-primary)">Contratante</h4>
                                    <ul style="padding-left: 20px;">
                                        ${obligations.contratante.length ? obligations.contratante.map(o => `<li class="mb-1">${o}</li>`).join('') : 'Não localizado.'}
                                    </ul>
                                </div>
                                <div>
                                    <h4 class="mb-2 text-primary" style="color:var(--color-primary)">Contratada</h4>
                                    <ul style="padding-left: 20px;">
                                        ${obligations.contratada.length ? obligations.contratada.map(o => `<li class="mb-1">${o}</li>`).join('') : 'Não localizado.'}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Riscos Críticos (Red Flags) -->
                    <div class="info-card full-width">
                        <div class="info-card-header">
                            <i data-lucide="alert-triangle"></i>
                            <h3>Alertas Críticos (High Severity)</h3>
                        </div>
                        <div class="info-card-body">
                            ${critical.length ? critical.map(r => `
                                <div class="attention-item">
                                    <i data-lucide="shield-alert" style="color: #EF4444"></i>
                                    <div>
                                        <strong>${r.title}:</strong> ${r.description}
                                        <p class="mt-1" style="font-size: 0.9rem"><em>Sugestão: ${r.suggested_fix || 'Revisão jurídica necessária.'}</em></p>
                                    </div>
                                </div>
                            `).join('') : '<p class="text-muted">Nenhum alerta crítico de alta severidade identificado.</p>'}
                        </div>
                    </div>

                    <!-- Penalidades e Rescisão -->
                    <div class="info-card">
                        <div class="info-card-header">
                            <i data-lucide="gavel"></i>
                            <h3>Penalidades</h3>
                        </div>
                        <div class="info-card-body">
                            <p>${penalties}</p>
                        </div>
                    </div>

                    <!-- Foro e Legislação -->
                    <div class="info-card">
                        <div class="info-card-header">
                            <i data-lucide="map-pin"></i>
                            <h3>Legislação e Foro</h3>
                        </div>
                        <div class="info-card-body">
                            <p>${law}</p>
                        </div>
                    </div>
                </div>

                <!-- Todos os Riscos -->
                <h3 class="mb-4 mt-8">Todos os Riscos Mapeados</h3>
                <div class="risk-cards-container mb-8">
                    ${risks.length ? risks.map(r => `
                        <div class="risk-detail-card ${getRiskCardClass(r.severity)}">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                <h4 style="margin:0">${r.title}</h4>
                                <span class="severity-badge ${getSeverityClass(r.severity)}">${r.severity}</span>
                            </div>
                            <p>${r.description}</p>
                        </div>
                    `).join('') : '<p class="text-muted">Nenhum risco catalogado.</p>'}
                </div>

                <!-- Atenção e Perguntas -->
                <div class="details-grid mb-12">
                     <div class="info-card">
                        <div class="info-card-header">
                            <i data-lucide="info"></i>
                            <h3>Pontos Faltantes / Atenção</h3>
                        </div>
                        <div class="info-card-body">
                            ${attention.map(a => `
                                <div class="attention-item">
                                    <i data-lucide="arrow-right"></i>
                                    <span>${a}</span>
                                </div>
                            `).join('') || '<p class="text-muted">Nenhum ponto adicional identificado.</p>'}
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-card-header">
                            <i data-lucide="help-circle"></i>
                            <h3>Perguntas Sugeridas</h3>
                        </div>
                        <div class="info-card-body">
                            ${questions.map(q => `
                                <div class="question-item">
                                    <i data-lucide="message-square"></i>
                                    <span>${q}</span>
                                </div>
                            `).join('') || '<p class="text-muted">Nenhuma sugestão.</p>'}
                        </div>
                    </div>
                </div>

            </div>

            <!-- Chat Sidebar -->
            <div class="chat-sidebar panel">
                <div class="panel-header chat-header">
                    <div class="chat-title">
                        <i data-lucide="bot" style="color: var(--color-primary)"></i>
                        <h2>Assistente Jurídico SF</h2>
                    </div>
                </div>
                
                <div class="chat-messages" id="chat-messages">
                    <div class="message ai-message">
                        <div class="avatar"><i data-lucide="bot"></i></div>
                        <div class="message-bubble">
                            Sou seu assistente jurídico especializado. Analisei o documento <strong>${c.filename}</strong> conforme o workflow de IA. Como posso ajudar?
                        </div>
                    </div>
                </div>

                <div class="chat-input-area">
                    <div class="suggested-questions mb-2">
                            <button class="suggest-btn" onclick="sendSuggestedMsg('Resuma as obrigações da contratada')">Obrigações</button>
                            <button class="suggest-btn" onclick="sendSuggestedMsg('Quais são as multas rescisórias?')">Multas</button>
                    </div>
                    <form onsubmit="handleChatSubmit(event)" class="chat-form">
                        <input type="text" id="chat-input" placeholder="Pergunte sobre o contrato..." autocomplete="off">
                        <button type="submit" class="btn-send">
                            <i data-lucide="send"></i>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    `;
    return renderLayoutLogado(content, 'dashboard');
}

// Chat Logic
window.handleChatSubmit = function (event) {
    event.preventDefault();
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (msg) {
        addMessage(msg, 'user-message');
        input.value = '';

        // Simular inteligência artificial respondendo
        setTimeout(() => {
            const botResponse = gerarRespostaSimulada(msg);
            addMessage(botResponse, 'ai-message');
        }, 1200);
    }
}

window.sendSuggestedMsg = function (msg) {
    document.getElementById('chat-input').value = msg;
    // Disparar envio
    document.querySelector('.chat-form button[type="submit"]').click();
}

function addMessage(text, type) {
    const container = document.getElementById('chat-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type} `;

    if (type === 'ai-message') {
        msgDiv.innerHTML = `
            <div class="avatar"><i data-lucide="bot"></i></div>
            <div class="message-bubble">${text}</div>
        `;
    } else {
        msgDiv.innerHTML = `
            <div class="message-bubble">${text}</div>
        `;
    }

    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
    if (window.lucide) lucide.createIcons();
}

function gerarRespostaSimulada(msg) {
    msg = msg.toLowerCase();
    if (msg.includes('rescisão') || msg.includes('cancelamento')) {
        return 'A rescisão unilateral sem justa causa acarreta em multa equivalente a 50% do valor total das parcelas vincendas, devendo ser notificada com 60 dias de antecedência (conforme estabelecido na Cláusula 9.1).';
    } else if (msg.includes('confidencialidade')) {
        return 'Sim. A cláusula 8 define que as obrigações de confidencialidade vigorarão durante todo o contrato e continuarão ativas por um período de 5 (cinco) anos após o seu término.';
    } else if (msg.includes('prazo') || msg.includes('vigência')) {
        return 'O prazo inicial de vigência é de 24 meses. Note que há renovação automática descrita na cláusula 4.2 se não houver manifestação contrária.';
    } else {
    }
}

// Gerenciador de Navegação
function navigate(path) {
    if (routes[path]) {
        window.history.pushState({}, '', window.location.origin + path);
        document.getElementById('app').innerHTML = routes[path]();

        // Rolagem pro topo e recarga de ícones
        window.scrollTo(0, 0);
        if (window.lucide) {
            lucide.createIcons();
        }
    }
}

// Lidando com navegação direta pelo browser (voltar/avançar)
window.addEventListener('popstate', () => {
    let path = window.location.pathname;
    // Ajuste simples para simulação de roteamento local
    if (window.location.protocol === 'file:') path = '/';
    if (routes[path]) {
        document.getElementById('app').innerHTML = routes[path]();
        if (window.lucide) window.lucide.createIcons();
    }
});

// Inicialização Inicial
document.addEventListener('DOMContentLoaded', () => {
    const initialPath = window.location.pathname === '/' || window.location.protocol === 'file:' ? '/' : window.location.pathname;
    navigate(initialPath);
});

// Global Deletion Handler with Confirmation
window.handleDeleteWithConfirm = async function (id) {
    if (confirm("Você tem certeza que deseja excluir permanentemente este contrato? Esta ação não pode ser desfeita.")) {
        const success = await deleteContract(id);
        if (success) {
            navigate('/dashboard');
        } else {
            alert("Erro ao excluir contrato. Tente novamente.");
        }
    }
}
