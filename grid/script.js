document.getElementById("btn-saudacao").onclick = function () {
  alert("Olá, desenvolvedor!");
};

// Inicialização: Carrega projetos do LocalStorage
let projetos = JSON.parse(localStorage.getItem('meusProjetos') || '[]');
if (projetos.length === 0) {
  projetos = [  // Array inicial
    {nome: 'Site Semana Web', desc: 'Landing page com HTML semântico e CSS Grid.'},
    {nome: 'Galeria Responsiva', desc: 'Imagens em Grid que se adaptam a qualquer tela.'},
    {nome: 'Menu Interativo', desc: 'Navegação com hover e alinhamento automático.'},
    {nome: 'Formulário Validado', desc: 'JS tempo real'},
    {nome: 'Cards Dinâmicos', desc: 'Arrays e Loops'},
    {nome: 'Projeto Extra', desc: 'Exemplo de projeto adicional para demonstração.'}
  ];
  localStorage.setItem('meusProjetos', JSON.stringify(projetos));
}
renderizarCards();  // Loop forEach gera cards

// Função reutilizável para renderizar cards
function renderizarCards() {
  let container = document.getElementById('cards-container');
  container.innerHTML = '';  // Limpa
  projetos.map(p => p.nome.toUpperCase()).forEach((tituloMaius, index) => {  // map + forEach
    let card = document.createElement('article');
    card.className = 'card';
    card.dataset.card = index + 1;
    card.innerHTML = `<h3 id="card${index+1}-titulo">${tituloMaius}</h3><p>${projetos[index].desc}</p>`;
    container.appendChild(card);
  });
}

// Delegação de eventos nos cards
document.getElementById('cards-container').addEventListener('click', function(event) {
  let card = event.target.closest('.card');
  if (card) {
    card.classList.toggle('destaque');
    event.stopPropagation();
  }
});
/*
document.querySelectorAll('.card').forEach(function(card) {
    let tituloId = 'card' + card.dataset.card + '-titulo';
    let titulo = document.getElementById(tituloId);
    card.dataset.originalTitle = titulo.textContent;
    card.dataset.originalBackground = card.style.background || '';

    card.onclick = function() {
        if (titulo.textContent === 'Projeto em destaque!') {
            titulo.textContent = card.dataset.originalTitle;
            titulo.style.color = '';
            titulo.style.fontWeight = '';
            card.style.background = card.dataset.originalBackground;
        } else {
            titulo.textContent = 'Projeto em destaque!';
            titulo.style.color = 'red';
            titulo.style.fontWeight = 'bold';
            card.style.background = '#eef4ff';
        }
    };
});
*/
let menuVisivel = true;
document.getElementById("btn-toggle").onclick = function () {
  let menu = document.getElementById("menu-nav");
  if (menuVisivel) {
    menu.style.display = "none";
    menuVisivel = false;
  } else {
    menu.style.display = "grid";
    menuVisivel = true;
  }
};

window.onload = function () {
  let lista = document.getElementById("lista-habilidades");
  //let habilidades = Array.from(lista.children).map(li => li.textContent);
  let habilidades = lista.querySelectorAll("li");
  for (let i = 0; i < habilidades.length; i++) {
    console.log("Habilidades carregadas:", habilidades[i].textContent);
  }
  console.log("Total de habilidades:", habilidades.length);
};
/*
// Validação Formulário
let form = document.getElementById("form-contato");

// Validação em tempo real (onblur)
document.getElementById("nome").onblur = validaNome;
document.getElementById("email").onblur = validaEmail;
document.getElementById("mensagem").onblur = validaMensagem;

function validaNome() {
  let campo = document.getElementById("nome");
  if (campo.value.length < 3) {
    campo.classList.add("erro");
    campo.classList.remove("valido");
  } else {
    campo.classList.add("valido");
    campo.classList.remove("erro");
  }
}

function validaEmail() {
  let campo = document.getElementById("email");
  if (!campo.value.includes("@") || !campo.value.includes(".")) {
    campo.classList.add("erro");
    campo.classList.remove("valido");
  } else {
    campo.classList.add("valido");
    campo.classList.remove("erro");
  }
}

function validaMensagem() {
  let campo = document.getElementById("mensagem");
  if (campo.value.length < 10) {
    campo.classList.add("erro");
    campo.classList.remove("valido");
  } else {
    campo.classList.add("valido");
    campo.classList.remove("erro");
  }
}

// Validação no submit
form.addEventListener("submit", function (event) {
  validaNome();
  validaEmail();
  validaMensagem();

  let erros = document.querySelectorAll(".erro");
  if (erros.length > 0) {
    alert("Corrija os erros antes de enviar!");
    event.preventDefault();
    return;
  }

  alert("Mensagem enviada com sucesso!");
  // event.preventDefault(); // Descomente para simular (não envia)
});

// Limpar formulário
document.getElementById("btn-limpar").onclick = function () {
  form.reset();
  document.querySelectorAll("input, textarea").forEach((campo) => {
    campo.classList.remove("erro", "valido");
  });
};
*/
// Validação form
let form = document.getElementById('form-contato');
['nome', 'email', 'mensagem'].forEach(id => document.getElementById(id).onblur = validarCampo);
document.getElementById('proj-nome').onblur = validarCampo;  // Novos campos projeto

function validarCampo() {
  let campo = this;
  let isValid = true;
  if (campo.id === 'nome' || campo.id === 'proj-nome') isValid = campo.value.length >= 3;
  else if (campo.id === 'email') isValid = campo.value.includes('@') && campo.value.includes('.');
  else if (campo.id === 'mensagem') isValid = campo.value.length >= 10;
  campo.classList.toggle('erro', !isValid);
  campo.classList.toggle('valido', isValid);
}

form.onsubmit = function(event) {
  validarCampo.call(document.getElementById('nome'));
  validarCampo.call(document.getElementById('email'));
  validarCampo.call(document.getElementById('mensagem'));
  if (document.querySelector('.erro')) {
    alert('Corrija erros!');
    event.preventDefault();
    return;
  }
  // Salva novo projeto
  let novoProjNome = document.getElementById('proj-nome').value;
  let novoProjDesc = document.getElementById('proj-desc').value;
  if (novoProjNome) {
    projetos.push({nome: novoProjNome, desc: novoProjDesc});
    localStorage.setItem('meusProjetos', JSON.stringify(projetos));
    renderizarCards();
  }
  // Salva histórico
  let historico = JSON.parse(localStorage.getItem('historico') || '[]');
  historico.push({nome: document.getElementById('nome').value, data: new Date().toLocaleString()});
  localStorage.setItem('historico', JSON.stringify(historico));
  renderizarHistorico();
  alert('Enviado e salvo!');
  // event.preventDefault();  // Simula envio
};

document.getElementById('btn-limpar').onclick = () => {
  form.reset();
  document.querySelectorAll('input, textarea').forEach(c => c.classList.remove('erro', 'valido'));
};

// Renderiza histórico
function renderizarHistorico() {
  let historico = JSON.parse(localStorage.getItem('historico') || '[]');
  let ul = document.getElementById('historico-envios');
  ul.innerHTML = '';
  historico.slice(-5).reverse().forEach(h => {  // Últimos 5
    let li = document.createElement('li');
    li.textContent = `${h.nome} - ${h.data}`;
    ul.appendChild(li);
  });
}
renderizarHistorico();

// Fetch API
document.getElementById('btn-fetch').onclick = async () => {
  try {
    /*
    // Chamada cotação dólar BACEN
    let response = await fetch('https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarDia(dataCotacao=@dataCotacao)?%40dataCotacao=\'04-16-2026\'&%24format=json');
    if (!response.ok) throw new Error('Erro na API');
    let data = await response.json();
    console.log(data);
    let ul = document.getElementById('lista-api');
    ul.innerHTML = '';
    let li = document.createElement('li');
    li.textContent = `Dólar em 16/04/2026: R$ ${data.value[0].cotacaoCompra}`;
    ul.appendChild(li);
    */
    let response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Erro na API');
    let users = await response.json();
    let ul = document.getElementById('lista-api');
    ul.innerHTML = '';
    users.slice(0, 5).forEach(user => {  // Primeiros 5
      let li = document.createElement('li');
      li.textContent = `${user.name} (${user.email})`;
      ul.appendChild(li);
    });
  } catch (erro) {
    alert('Erro na conexão: ' + erro.message);
    console.error(erro);
  }
};