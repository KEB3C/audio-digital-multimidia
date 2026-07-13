// ========== MENU HAMBÚRGUER ==========
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
navToggle.addEventListener("click", () => mainNav.classList.toggle("aberto"));
mainNav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => mainNav.classList.remove("aberto"))
);

// ========== HERO CTA ==========
const ctaBtn = document.getElementById("cta-btn");
ctaBtn?.addEventListener("click", () => {
  document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" });
});

// ========== CAROUSEL ==========
const carouselTrack = document.getElementById("carousel-track");
if (carouselTrack) {
  const slides = Array.from(carouselTrack.children);
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const dotsContainer = document.getElementById("carousel-dots");
  let slideIndex = 0;

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    if (index === 0) dot.classList.add("ativo");
    dot.addEventListener("click", () => irParaSlide(index));
    dotsContainer.appendChild(dot);
  });
  const dots = Array.from(dotsContainer.children);

  function atualizarCarousel() {
    const offset = -slideIndex * 100;
    carouselTrack.style.transform = `translateX(${offset}%)`;
    dots.forEach((d, i) => d.classList.toggle("ativo", i === slideIndex));
  }

  function irParaSlide(index) {
    slideIndex = (index + slides.length) % slides.length;
    atualizarCarousel();
  }

  prevBtn.addEventListener("click", () => irParaSlide(slideIndex - 1));
  nextBtn.addEventListener("click", () => irParaSlide(slideIndex + 1));

  slides.forEach(slide => {
    slide.addEventListener("click", () => {
      const target = slide.getAttribute("data-target");
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

// ========== CARDS ==========
document.querySelectorAll(".card").forEach(card =>
  card.addEventListener("click", () => {
    document.querySelector(card.getAttribute("data-target"))?.scrollIntoView({ behavior: "smooth" });
  })
);

// ========== QUIZ ==========
// 🔊 CAPTURA DE ÁUDIO (AGORA FUNCIONA!)
const somAcerto = document.getElementById("som-acerto");
const somErro = document.getElementById("som-erro");

// PERGUNTAS
const perguntasBase = [
  { enunciado: "O que é som, em termos físicos?", alternativas:["Uma onda mecânica que se propaga em um meio material","Um tipo de onda eletromagnética","Um feixe de luz visível","Um campo magnético estático"], correta: 0 },
  { enunciado: "O que é áudio digital?", alternativas:["Som analógico amplificado","Som representado por uma sequência de valores numéricos","Som comprimido em formato de imagem","Som transmitido apenas por rádio"], correta: 1 },
  { enunciado: "O que é frequência de amostragem?", alternativas:["Quantidade de bits usada para representar cada amostra","Número de amostras de áudio capturadas por segundo","Número de canais de áudio (mono, estéreo)","Taxa de compressão do arquivo de áudio"], correta: 1 },
  { enunciado:"Qual das alternativas corresponde a uma taxa típica de amostragem para áudio de CD?", alternativas:["22,05 kHz","32 kHz","44,1 kHz","96 kHz"], correta:2 },
  { enunciado: "O que é quantização em áudio digital?", alternativas:["Processo de filtrar ruídos da gravação","Processo de converter a amplitude das amostras para valores discretos","Processo de misturar duas faixas de áudio","Processo de equalizar graves e agudos"], correta: 1 },
  { enunciado:"O que significa 'lossy'?", alternativas:["Sem compressão","Perde informações","Arquivo maior","Áudio criptografado"], correta:1 },
  { enunciado:"Qual formato é sem compressão?", alternativas:["MP3","WAV","OGG","AAC"], correta:1 },
  { enunciado:"O que é um arquivo MIDI?", alternativas:["Forma de onda real","Vídeo com trilha","Instruções musicais","Texto de música"], correta:2 },
  { enunciado:"Áudio digitalizado x MIDI?", alternativas:["Digitalizado é sempre melhor","MIDI é imagem do som","Digitalizado grava som; MIDI guarda instruções","São iguais"], correta:2 },
  { enunciado:"Uso de áudio em multimídia:", alternativas:["Só trilha","Só efeitos","Só acessibilidade","Trilha, efeitos, narração e acessibilidade"], correta:3 },
  { enunciado:"O que NÃO é uso de áudio?", alternativas:["Efeitos em jogos","Narração educativa","Música de fundo","Vibração silenciosa"], correta:3 },
  { enunciado:"Maior amostragem implica:", alternativas:["Menor arquivo e qualidade","Maior arquivo e potencial qualidade","Menor arquivo e maior qualidade","Sem relação"], correta:1 },
  { enunciado:"Resolução em bits define:", alternativas:["Amostras/segundo","Canais","Níveis de amplitude","Efeitos"], correta:2 },
  { enunciado:"Função de codec:", alternativas:["Converter texto","Codificar/decodificar áudio","Controlar volume","Sincronizar legendas"], correta:1 },
  { enunciado:"Narração em apps educacionais:", alternativas:["Prejudica","Substitui tudo","Ajuda reforçando conteúdo","Impede deficientes visuais"], correta:2 }
];

const btnIniciarQuiz = document.getElementById("btn-iniciar-quiz");
const quizForm = document.getElementById("quiz-form");
const quizResultado = document.getElementById("quiz-resultado");

btnIniciarQuiz.addEventListener("click", iniciarQuiz);

function iniciarQuiz() {
  quizResultado.innerHTML = "";
  quizForm.innerHTML = "";
  perguntasSelecionadas = [...perguntasBase];

  perguntasSelecionadas.forEach((pergunta, index) => {
    const bloco = document.createElement("div");
    bloco.className = "quiz-question";
    bloco.innerHTML = `<h3>Pergunta ${index + 1}: ${pergunta.enunciado}</h3>`;
    pergunta.alternativas.forEach((alt, i) => {
      bloco.innerHTML += `
      <label class="quiz-option">
        <input type="radio" name="pergunta-${index}" value="${i}">
        <span>${alt}</span>
      </label>`;
    });
    quizForm.appendChild(bloco);
  });

  quizForm.innerHTML += `<button type="button" class="cta-btn quiz-start" id="btn-corrigir">enviar respostas</button>`;
  document.getElementById("btn-corrigir").addEventListener("click", corrigirQuiz);
}

// 🎯 CORRIGIR COM CORES + SOM + MEDALHA
function corrigirQuiz() {
  let acertos = 0;

  perguntasSelecionadas.forEach((pergunta, index) => {
    const selecionado = document.querySelector(`input[name="pergunta-${index}"]:checked`);
    const opcoes = document.querySelectorAll(`input[name="pergunta-${index}"]`);

    opcoes.forEach((opc, i) => {
      const label = opc.parentElement;
      label.style.background = "#171b2a";

      if (i === pergunta.correta) label.style.background = "rgba(0,200,80,0.35)";
      if (selecionado && parseInt(selecionado.value) === i && i !== pergunta.correta)
        label.style.background = "rgba(200,0,80,0.35)";
    });

    if (selecionado && parseInt(selecionado.value) === pergunta.correta) acertos++;
  });

  // 🔊 SOM SEM BUG
  if (acertos >= perguntasSelecionadas.length * 0.6) {
    somAcerto.currentTime = 0;
    somAcerto.play();
  } else {
    somErro.currentTime = 0;
    somErro.play();
  }

  const total = perguntasSelecionadas.length;
  const percentual = ((acertos / total) * 100).toFixed(0);

  // 🏅 MEDALHA
  let medalha = (percentual == 100) ? "medalha-ouro.png"
              : (percentual >= 60) ? "medalha-prata.png"
              : "medalha-bronze.png";

  quizResultado.innerHTML = `
    <p>Você acertou <strong>${acertos}</strong> de <strong>${total}</strong> (${percentual}%)</p>
    <img src="midias/${medalha}" style="width:140px;margin-top:10px;">
  `;
}
