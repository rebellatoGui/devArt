gsap.registerPlugin(ScrollTrigger);

// MAPEAMENTO
const botaoNext = document.querySelector(".botaoNext");
const botaoPrev = document.querySelector(".botaoPrev");
const slides = document.querySelectorAll(".slide"); // 4 SLIDES
const bullets = document.querySelectorAll(".bullets li"); // 4 BULLETS

const imgsNext = document.querySelectorAll(".imgNext"); // 4 IMAGENS

let i = 0;

function animacaoTexto() {
  const text = new SplitType(".slide.active h2", { types: "words, chars" });
  gsap.from(text.chars, {
    y: "100%",
    opacity: 0,
    duration: 0.5,
    stagger: { each: 0.05, overlap: 0.1 },
    delay: 0.3,
  });
}

function passarSlide() {
  slides[i].classList.remove("active");
  bullets[i].classList.remove("active");
  if (i === slides.length - 1) {
    i = 0;
  } else {
    i++;
  }
  slides[i].classList.add("active");
  bullets[i].classList.add("active");
  animacaoTexto();
}

function voltarSlide() {
  slides[i].classList.remove("active");
  if (i === 0) {
    i = slides.length - 1;
  } else {
    i--;
  }
  slides[i].classList.add("active");
  animacaoTexto();
}

botaoNext.onclick = () => {
  passarSlide();
};

imgsNext.forEach((imgNext) => {
  imgNext.onclick = () => {
    passarSlide();
  };
});

botaoPrev.onclick = () => {
  voltarSlide();
};

// MENU
const menuBotao = document.querySelector(".menuHamburguer");
const menuMobile = document.querySelector(".menuMobile");

function alternarMenu(aberto) {
  menuMobile.classList.toggle("aberto", aberto);
  menuBotao.setAttribute("aria-expanded", String(aberto));
  menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
}

menuBotao.onclick = () => alternarMenu(!menuMobile.classList.contains("aberto"));
menuMobile.querySelectorAll("a").forEach((link) => (link.onclick = () => alternarMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && alternarMenu(false));

// FAIXA ANIMADA
gsap.to("textPath", {
  attr: { startOffset: "-20%" },
  scrollTrigger: {
    trigger: ".marquee-inner",
    start: "top 70%",
    end: "bottom top",
    scrub: 2,
  },
});

// LINHA VETORIAL
const linhaPath = document.querySelector(".linhaVetorial svg path");
const linhaComprimento = linhaPath.getTotalLength();

const timeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".secao2",
    start: "15% 80%",
    end: "bottom 50%",
    scrub: 3,
  },
});

gsap.set(linhaPath, {
  strokeDasharray: linhaComprimento,
  strokeDashoffset: linhaComprimento,
});

timeline.fromTo(
  linhaPath,
  {
    strokeDashoffset: linhaComprimento,
  },
  {
    strokeDashoffset: 0,
    duration: 5,
  }
);


// LATAS

gsap.to(".laranja .lataEtapa", {
  y: -80,
  scrollTrigger: {
    trigger: ".laranja",
    start: "top 70%",
    end: "bottom top",
    scrub: 2,
  },
});

gsap.to(".azul .lataEtapa", {
  y: -30,
  scrollTrigger: {
    trigger: ".azul",
    start: "top 70%",
    end: "bottom top",
    scrub: 2,
  },
});

gsap.to(".verde .lataEtapa", {
  y: -60,
  scrollTrigger: {
    trigger: ".verde",
    start: "top 70%",
    end: "bottom top",
    scrub: 2,
  },
});

// SEÇÃO FINAL
gsap
  .timeline({
    scrollTrigger: {
      trigger: ".secao3",
      start: "top 80%",
      once: true,
    },
  })
  .to(".secao3", { backgroundColor: "rgba(255, 255, 255, 1)", duration: 0.6, ease: "power1.out" })
  .from(".secao3 h2", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.2")
  .from(".devArt", { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" }, "-=0.45")
  .from(".lataPringlesOriginal", { y: 60, opacity: 0, duration: 0.9, ease: "power3.out" }, "-=0.5");
