const btnTema = document.querySelector('#btn-tema');
const body = document.body;

if (localStorage.getItem('tema') === 'dark') {
    body.classList.add('dark');
}

btnTema.addEventListener('click', () => {
    body.classList.toggle('dark');
    const eEscuro = body.classList.contains('dark');
    localStorage.setItem('tema', eEscuro ? 'dark' : 'light');
    btnTema.textContent = eEscuro ? 'Tema Claro' : 'Tema Escuro';
});

const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('ativo'));
        card.classList.add('ativo');
    });
});

const textarea = document.querySelector('#mensagem');
const contador = document.querySelector('#contador-caracteres');

textarea.addEventListener('input', () => {
    const total = textarea.value.length;
    contador.textContent = `${total}/300 caracteres`;
    contador.style.color = total >= 300 ? 'red' : 'inherit';
});

const form = document.querySelector('#form-contato');
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const status = document.querySelector('#status-envio');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome.length < 3) {
        status.textContent = "Erro: Nome muito curto!";
        status.style.color = "red";
    } else if (!emailRegex.test(email)) {
        status.textContent = "Erro: E-mail inválido!";
        status.style.color = "red";
    } else {
        status.textContent = "Mensagem enviada com sucesso!";
        status.style.color = "green";
        form.reset();
    }
});