<p id="contador">Aberturas: 0</p>

const botao = document.querySelector("#botao-toggle");
const info = document.querySelector("#info");


let contador = 0;
const pContador = document.querySelector("#contador");


botao.addEventListener("click", function () {

  info.classList.toggle("oculto");

  
  const estaVisivel = !info.classList.contains("oculto");

  
  if (estaVisivel) {
    botao.textContent = "Esconder informações 🚫";

   
    contador++;
    if (pContador) {
      pContador.textContent = "Aberturas: " + contador;
    }

  } else {
    botao.textContent = "Mostrar informações 📂";
  }
});
