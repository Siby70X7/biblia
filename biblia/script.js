// Elementos DOM principais
const themeSwitcher = document.getElementById('theme-switcher');
const currentDateElement = document.getElementById('current-date');
const dailyVerseText = document.getElementById('daily-verse-text');
const dailyVerseReference = document.getElementById('daily-verse-reference');
const dailyMessage = document.getElementById('daily-message');
const themeCards = document.querySelectorAll('.theme-card');
const randomVerseBtn = document.getElementById('random-verse');
const shareDailyBtn = document.getElementById('share-daily');
const audioDailyBtn = document.getElementById('audio-daily');
const currentYearElement = document.getElementById('current-year');

// Elementos dos modais
const themeModal = document.getElementById('theme-modal');
const randomModal = document.getElementById('random-modal');
const supportModal = document.getElementById('support-modal');
const termsModal = document.getElementById('terms-modal');
const reminderModal = document.getElementById('reminder-modal');

// Botões de abrir/fechar modais
const closeThemeModal = document.getElementById('close-theme-modal');
const closeRandomModal = document.getElementById('close-random-modal');
const closeSupportModal = document.getElementById('close-support-modal');
const closeTermsModal = document.getElementById('close-terms-modal');
const closeReminderModal = document.getElementById('close-reminder-modal');

const supportBtn = document.getElementById('support-btn');
const termsBtn = document.getElementById('terms-btn');
const privacyBtn = document.getElementById('privacy-btn');
const contactBtn = document.getElementById('contact-btn');

// Botões de funcionalidades
const emailReminderBtn = document.getElementById('email-reminder');
const whatsappReminderBtn = document.getElementById('whatsapp-reminder');
const browserReminderBtn = document.getElementById('browser-reminder');
const viewTransparencyBtn = document.getElementById('view-transparency');
const copyPixBtn = document.getElementById('copy-pix');
const copyCryptoBtn = document.getElementById('copy-crypto');

// Toast
const toast = document.getElementById('toast');

// Estado da aplicação
let currentTheme = '';
let viewedVerses = JSON.parse(localStorage.getItem('viewedVerses')) || {};
let currentRandomVerse = null;
let currentThemeVerse = null;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Configurar data atual
    const hoje = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateElement.textContent = hoje.toLocaleDateString('pt-BR', options);
    
    // Configurar ano atual no footer
    currentYearElement.textContent = hoje.getFullYear();
    
    // Configurar data de atualização dos termos
    document.getElementById('terms-update-date').textContent = hoje.toLocaleDateString('pt-BR');
    
    // Carregar versículo do dia
    loadDailyVerse();
    
    // Configurar tema (claro/escuro)
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    // Configurar eventos
    setupEventListeners();
    
    // Configurar Service Worker para recursos offline
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(error => {
            console.log('Falha ao registrar Service Worker:', error);
        });
    }
});

// Configurar todos os event listeners
function setupEventListeners() {
    // Alternar tema
    themeSwitcher.addEventListener('click', toggleTheme);
    
    // Cards de tema
    themeCards.forEach(card => {
        card.addEventListener('click', function() {
            const tema = this.getAttribute('data-theme');
            openThemeModal(tema);
        });
    });
    
    // Botão "Palavra para mim"
    randomVerseBtn.addEventListener('click', openRandomModal);
    
    // Botões de compartilhamento e áudio
    shareDailyBtn.addEventListener('click', shareDailyVerse);
    audioDailyBtn.addEventListener('click', playDailyVerseAudio);
    
    // Fechar modais
    closeThemeModal.addEventListener('click', () => closeModal(themeModal));
    closeRandomModal.addEventListener('click', () => closeModal(randomModal));
    closeSupportModal.addEventListener('click', () => closeModal(supportModal));
    closeTermsModal.addEventListener('click', () => closeModal(termsModal));
    closeReminderModal.addEventListener('click', () => closeModal(reminderModal));
    
    // Abrir modais do footer
    supportBtn.addEventListener('click', () => openModal(supportModal));
    termsBtn.addEventListener('click', () => openModal(termsModal));
    privacyBtn.addEventListener('click', () => openModal(termsModal));
    contactBtn.addEventListener('click', () => showToast('Funcionalidade de contato em desenvolvimento'));
    
    // Botões dentro dos modais
    document.getElementById('new-theme-verse').addEventListener('click', loadNewThemeVerse);
    document.getElementById('share-theme-verse').addEventListener('click', shareThemeVerse);
    document.getElementById('audio-theme-verse').addEventListener('click', playThemeVerseAudio);
    
    document.getElementById('new-random-verse').addEventListener('click', loadNewRandomVerse);
    document.getElementById('share-random-verse').addEventListener('click', shareRandomVerse);
    document.getElementById('save-random-verse').addEventListener('click', saveRandomVerse);
    
    // Botões de lembrete
    emailReminderBtn.addEventListener('click', () => openModal(reminderModal));
    whatsappReminderBtn.addEventListener('click', () => openModal(reminderModal));
    browserReminderBtn.addEventListener('click', () => openModal(reminderModal));
    
    // Botões do modal de lembretes
    document.getElementById('activate-email').addEventListener('click', activateEmailReminder);
    document.getElementById('activate-whatsapp').addEventListener('click', activateWhatsAppReminder);
    document.getElementById('activate-browser').addEventListener('click', activateBrowserReminder);
    
    // Botões de apoio
    viewTransparencyBtn.addEventListener('click', showTransparency);
    copyPixBtn.addEventListener('click', copyPixKey);
    copyCryptoBtn.addEventListener('click', copyCryptoAddress);
    
    // Fechar modal ao clicar fora
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Fechar modal com tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                closeModal(modal);
            });
        }
    });
}

// Carregar versículo do dia
function loadDailyVerse() {
    const versiculoDoDia = getVersiculoDoDia();
    
    dailyVerseText.textContent = versiculoDoDia.texto;
    dailyVerseReference.textContent = versiculoDoDia.referencia;
    dailyMessage.textContent = versiculoDoDia.mensagem;
    
    // Armazenar versículo do dia para compartilhamento
    dailyVerseText.dataset.verse = versiculoDoDia.texto;
    dailyVerseText.dataset.reference = versiculoDoDia.referenciaOriginal;
}

// Gerenciamento de tema (claro/escuro)
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Atualizar ícone do botão
    const icon = themeSwitcher.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        themeSwitcher.setAttribute('aria-label', 'Alternar para tema claro');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        themeSwitcher.setAttribute('aria-label', 'Alternar para tema escuro');
    }
}

// Gerenciamento de modais
function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Modal de temas
function openThemeModal(tema) {
    currentTheme = tema;
    openModal(themeModal);
    
    // Configurar título e mensagem fixa
    const titulos = {
        amor: "Amor Divino",
        salvacao: "Salvação em Cristo",
        alegria: "Alegria no Senhor",
        consolo: "Consolo Divino",
        arrependimento: "Arrependimento e Perdão",
        promessas: "Promessas de Deus"
    };
    
    const subtitulos = {
        amor: "O amor incondicional de Deus",
        salvacao: "Graça e redenção em Cristo",
        alegria: "Alegria que vem do Senhor",
        consolo: "Conforto nos momentos difíceis",
        arrependimento: "Perdão e renovação espiritual",
        promessas: "Fidelidade e propósito divino"
    };
    
    document.getElementById('modal-theme-title').textContent = titulos[tema] || tema;
    document.getElementById('modal-theme-subtitle').textContent = subtitulos[tema] || '';
    document.getElementById('theme-message-text').textContent = MENSAGENS_FIXAS[tema] || '';
    
    // Carregar versículo do tema
    loadNewThemeVerse();
}

function loadNewThemeVerse() {
    if (!currentTheme) return;
    
    // Obter versículos do tema atual
    const versiculosTema = getVersiculosPorTema(currentTheme);
    
    // Verificar quais versículos já foram vistos neste tema
    if (!viewedVerses[currentTheme]) {
        viewedVerses[currentTheme] = [];
    }
    
    // Filtrar versículos não vistos
    const versiculosNaoVistos = versiculosTema.filter(v => !viewedVerses[currentTheme].includes(v.id));
    
    let versiculoEscolhido;
    
    // Se todos já foram vistos, resetar ou escolher aleatório
    if (versiculosNaoVistos.length === 0) {
        // Resetar lista de vistos ou escolher aleatório
        viewedVerses[currentTheme] = [];
        versiculoEscolhido = versiculosTema[Math.floor(Math.random() * versiculosTema.length)];
    } else {
        // Escolher um versículo não visto
        versiculoEscolhido = versiculosNaoVistos[Math.floor(Math.random() * versiculosNaoVistos.length)];
    }
    
    // Adicionar à lista de vistos
    viewedVerses[currentTheme].push(versiculoEscolhido.id);
    localStorage.setItem('viewedVerses', JSON.stringify(viewedVerses));
    
    // Atualizar modal
    document.getElementById('theme-verse-text').textContent = versiculoEscolhido.texto;
    document.getElementById('theme-verse-reference').textContent = versiculoEscolhido.referencia;
    
    // Armazenar para compartilhamento e áudio
    currentThemeVerse = versiculoEscolhido;
}

// Modal "Palavra para mim"
function openRandomModal() {
    openModal(randomModal);
    loadNewRandomVerse();
}

function loadNewRandomVerse() {
    // Obter versículo aleatório de todo o banco
    const versiculo = getVersiculoAleatorio();
    
    // Atualizar modal
    document.getElementById('random-verse-text').textContent = versiculo.texto;
    document.getElementById('random-verse-reference').textContent = versiculo.referencia;
    
    // Armazenar para compartilhamento/salvamento
    currentRandomVerse = versiculo;
}

// Funções de compartilhamento
function shareDailyVerse() {
    const texto = dailyVerseText.dataset.verse;
    const referencia = dailyVerseText.dataset.reference;
    shareVerse(texto, referencia);
}

function shareThemeVerse() {
    if (!currentThemeVerse) return;
    shareVerse(currentThemeVerse.texto, currentThemeVerse.referenciaOriginal);
}

function shareRandomVerse() {
    if (!currentRandomVerse) return;
    shareVerse(currentRandomVerse.texto, currentRandomVerse.referenciaOriginal);
}

function shareVerse(texto, referencia) {
    const versiculoCompleto = `${texto} - ${referencia}`;
    const mensagem = `📖 Palavra Diária:\n\n${versiculoCompleto}\n\nVeja mais em: ${window.location.href}`;
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Abrir link do WhatsApp
    window.open(`https://wa.me/?text=${mensagemCodificada}`, '_blank');
    
    showToast('Versículo compartilhado no WhatsApp!');
}

// ==============================================
// FUNÇÕES DE ÁUDIO MODIFICADAS PARA NARRAÇÃO PERFEITA
// ==============================================

function playDailyVerseAudio() {
    const texto = dailyVerseText.textContent;
    const referenciaFormatada = formatarReferenciaParaNarracao(dailyVerseText.dataset.reference);
    const mensagem = dailyMessage.textContent;
    
    // Criar texto completo para narração
    const textoNarracao = `${texto}. ${referenciaFormatada}. ${mensagem}`;
    
    playTextToSpeech(textoNarracao);
}

function playThemeVerseAudio() {
    if (!currentThemeVerse) return;
    
    const texto = currentThemeVerse.texto;
    const referenciaFormatada = formatarReferenciaParaNarracao(currentThemeVerse.referenciaOriginal);
    const mensagem = currentThemeVerse.mensagem;
    const mensagemTema = MENSAGENS_FIXAS[currentTheme] || '';
    
    // Criar texto completo para narração
    const textoNarracao = `${mensagemTema}. ${texto}. ${referenciaFormatada}. ${mensagem}`;
    
    playTextToSpeech(textoNarracao);
}

function playTextToSpeech(texto) {
    if ('speechSynthesis' in window) {
        // Cancelar fala atual se houver
        speechSynthesis.cancel();
        
        // Configurar a fala para melhor compreensão
        const utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR';
        utterance.rate = 0.85; // Velocidade reduzida para melhor compreensão
        utterance.pitch = 1.0; // Tom natural
        utterance.volume = 1.0; // Volume máximo
        
        // Tentar selecionar uma voz feminina brasileira (se disponível)
        const voices = speechSynthesis.getVoices();
        const brazilianVoice = voices.find(voice => 
            voice.lang === 'pt-BR' && voice.name.includes('Brazilian')
        );
        
        if (brazilianVoice) {
            utterance.voice = brazilianVoice;
        }
        
        // Eventos para feedback
        utterance.onstart = function() {
            showToast('Iniciando narração...');
        };
        
        utterance.onend = function() {
            showToast('Narração concluída');
        };
        
        utterance.onerror = function(event) {
            console.error('Erro na narração:', event);
            showToast('Erro na narração. Tente novamente.');
        };
        
        speechSynthesis.speak(utterance);
        
    } else {
        showToast('Seu navegador não suporta síntese de voz');
    }
}

// Salvar versículo aleatório
function saveRandomVerse() {
    if (!currentRandomVerse) return;
    
    // Obter versículos salvos do localStorage
    let savedVerses = JSON.parse(localStorage.getItem('savedVerses')) || [];
    
    // Verificar se já está salvo
    const jaSalvo = savedVerses.some(v => v.id === currentRandomVerse.id);
    
    if (!jaSalvo) {
        savedVerses.push(currentRandomVerse);
        localStorage.setItem('savedVerses', JSON.stringify(savedVerses));
        showToast('Versículo salvo com sucesso!');
    } else {
        showToast('Este versículo já está salvo');
    }
}

// Lembretes
function activateEmailReminder() {
    const email = document.getElementById('reminder-email').value;
    
    if (!email || !validateEmail(email)) {
        showToast('Por favor, insira um e-mail válido');
        return;
    }
    
    // Simular envio (em produção, integraria com um serviço de e-mail)
    showToast('Lembrete por e-mail ativado! Você receberá mensagens diárias.');
    closeModal(reminderModal);
    document.getElementById('reminder-email').value = '';
}

function activateWhatsAppReminder() {
    const phone = document.getElementById('reminder-phone').value;
    
    if (!phone || phone.length < 10) {
        showToast('Por favor, insira um número de telefone válido com DDD');
        return;
    }
    
    // Simular ativação (em produção, integraria com API de WhatsApp)
    showToast('Lembrete por WhatsApp ativado! Em breve você receberá uma mensagem de confirmação.');
    closeModal(reminderModal);
    document.getElementById('reminder-phone').value = '';
}

function activateBrowserReminder() {
    if (!("Notification" in window)) {
        showToast("Este navegador não suporta notificações");
        return;
    }
    
    if (Notification.permission === "granted") {
        scheduleDailyNotification();
        showToast('Notificações diárias ativadas!');
        closeModal(reminderModal);
    } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                scheduleDailyNotification();
                showToast('Notificações diárias ativadas!');
                closeModal(reminderModal);
            }
        });
    }
}

function scheduleDailyNotification() {
    // Verificar se notificações são suportadas
    if (!("Notification" in window) || Notification.permission !== "granted") {
        return;
    }
    
    // Agendar notificação para um horário específico (ex: 8h da manhã)
    const now = new Date();
    const notificationTime = new Date();
    notificationTime.setHours(8, 0, 0, 0);
    
    // Se já passou das 8h hoje, agendar para amanhã
    if (now > notificationTime) {
        notificationTime.setDate(notificationTime.getDate() + 1);
    }
    
    const timeUntilNotification = notificationTime.getTime() - now.getTime();
    
    setTimeout(() => {
        const versiculo = getVersiculoDoDia();
        const notification = new Notification("Palavra Diária", {
            body: `${versiculo.texto} - ${versiculo.referencia}`,
            icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📖</text></svg>"
        });
        
        // Agendar próxima notificação para amanhã
        scheduleDailyNotification();
    }, timeUntilNotification);
}

// Funções de apoio
function showTransparency() {
    showToast('Página de transparência em desenvolvimento');
    // Em produção, abriria uma página com comprovantes
}

function copyPixKey() {
    // Substituir por sua chave PIX real quando tiver
    const pixKey = "palavradiaria@exemplo.com";
    navigator.clipboard.writeText(pixKey)
        .then(() => showToast('Chave PIX copiada para a área de transferência!'))
        .catch(err => showToast('Erro ao copiar chave PIX'));
}

function copyCryptoAddress() {
    const cryptoAddress = `Bitcoin: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
Ethereum: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e`;
    
    navigator.clipboard.writeText(cryptoAddress)
        .then(() => showToast('Endereços de criptomoedas copiados!'))
        .catch(err => showToast('Erro ao copiar endereços'));
}

// Toast (feedback visual)
function showToast(message) {
    const toastMessage = toast.querySelector('.toast-message');
    toastMessage.textContent = message;
    
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Validação de e-mail
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Service Worker para funcionamento offline
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registrado com sucesso: ', registration.scope);
            })
            .catch(error => {
                console.log('Falha ao registrar ServiceWorker: ', error);
            });
    });
}