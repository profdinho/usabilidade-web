document.getElementById("btn-saudacao").onclick = function () {
  alert("Olá, desenvolvedor!");
};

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

form.nome.value;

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
