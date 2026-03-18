const btnTema = document.getElementById('btn-tema');
const body = document.body;

const temaSalvo = localStorage.getItem('tema');

if (temaSalvo === 'escuro') {
    body.classList.add('dark-mode');
    btnTema.textContent = '☀️ Modo Claro';
}

btnTema.addEventListener('click', function() {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        btnTema.textContent = '💡 Modo Claro 💡';
        localStorage.setItem('tema', 'escuro'); 
    } else {
        btnTema.textContent = '🌙 Modo Escuro 🌙 ';
        localStorage.setItem('tema', 'claro'); 
    }
});


// validação
const formContato = document.getElementById('form-contato');

if (formContato) {
    formContato.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nome === '') {
            alert('Por favor, preencha o campo Nome.');
            return; 
        }

        if (email === '') {
            alert('Por favor, preencha o campo E-mail.');
            return;
        }

        if (!regexEmail.test(email)) {
            alert('Por favor, insira um e-mail válido (ex: usuario@dominio.com).');
            return;
        }

        if (mensagem === '') {
            alert('Por favor, escreva uma mensagem.');
            return;
        }

        alert(`Sucesso! Obrigado pelo contato, ${nome}. Sua mensagem foi enviada.`);
        formContato.reset();
    });
}