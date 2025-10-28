const abrirBtn = document.getElementById("abrirBtn");
const envelope = document.getElementById("envelope");
const carta = document.getElementById("carta");
const mensagem = document.getElementById("mensagem");
const textoCarta = document.getElementById("textoCarta");
const dataInput = document.getElementById("dataNamoro");
const finalizarBtn = document.getElementById("finalizarBtn");

let tentativas = 0;
const dataCorreta = "30/11/2024"; 


abrirBtn.addEventListener("click", () => {
  tentativas++;
  if (tentativas < 3) {
    mensagem.textContent = [
      "Hmm... ainda não, tenta de novo",
      "Ta quase kkkk"
    ][tentativas - 1];
    moverBotao();
  } else {
    abrirCarta();
  }
});

function moverBotao() {
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 100);
  abrirBtn.style.position = "absolute";
  abrirBtn.style.left = `${x}px`;
  abrirBtn.style.top = `${y}px`;
}


function abrirCarta() {
  envelope.style.display = "none";
  carta.style.display = "block";
  coracoesFlutuando();
  mostrarTextoGradual("Você conseguiu abrir a carta 😍\nAgora digite a data do nosso pedido de namoro para desbloquear a surpresa kkkkk ♥ ");
}


function mostrarTextoGradual(texto) {
  textoCarta.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    textoCarta.textContent += texto.charAt(i);
    i++;
    if (i >= texto.length) clearInterval(interval);
  }, 50);
}


finalizarBtn.addEventListener("click", () => {
  const data = dataInput.value.trim();
  if (data === dataCorreta) {
    alert("💖 Surpresa! Você desbloqueou meu coração vida");
    mostrarTextoGradual("Eu te amo demais meu bem, Obrigada por ser meu amor! Cada sorriso seu ilumina meus dias, e cada abraço me faz sentir em casa, vida ♥");
    coracoesFlutuando();
  } else {
    alert("Hmm… essa não é a data kkkkk tenta de novo!");
  }
});


function coracoesFlutuando() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💖";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 400);
}
