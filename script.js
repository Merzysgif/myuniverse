const universe = document.getElementById("universe");
const modal = document.getElementById("modal");
const message = document.getElementById("message");
const closeBtn = document.getElementById("close");

// ✨ ESCREVA AQUI OS TEXTOS DAS ESTRELAS ✨
const messages = [
  "Você apareceu como estrela cadente, mas diferente das outras, ficou.",
  "Se meu dia está difícil, é só lembrar do seu sorriso que tudo se ajeita.",
  "Eu não prometo perfeição. Prometo ficar. E ficar de verdade.",
  "No meio do caos encontrei calma, seu abraço é casa da minha alma. Se o amor tem som e cor, ele tem seu nome, meu amor..",
  "Entre erros, medos e emoção, você virou minha direção. Se o destino escreve com ardor, escreveu nós dois com amor.",
  "Obrigado por existir na minha vida Kayla.",
  "Você é meu sonho realizado.",
  "O meu amor por você, é como o céu, não se encontra fim.",
  "Você me faz querer ser melhor todos os dias."
];

// Criar estrelas
messages.forEach((text) => {
  const star = document.createElement("div");
  star.classList.add("star");

  // posição aleatória
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";

  star.addEventListener("click", () => {
    message.textContent = text;
    modal.classList.remove("hidden");
  });

  universe.appendChild(star);
});

// Fechar modal
closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// Fechar clicando fora
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});