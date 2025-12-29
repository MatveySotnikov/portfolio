const menuLinks = document.querySelectorAll(".nav__menu a"); // все ссылки из меню

menuLinks.forEach(link => { //по каждой ссылке
  link.addEventListener("click", event => { //при клике по ссылке в меню
    event.preventDefault(); //выключаем резкий переход браузера к секции 

    const id = link.getAttribute("href"); //находим секцию
    const section = document.querySelector(id);

    section.scrollIntoView({ //плавная прокруточка 
      behavior: "smooth"
    });
  });
});

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => { //при каждом скроуле
  let currentSectionId = "";

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();

    if (rect.top <= 150 && rect.bottom >= 150) {
      currentSectionId = section.id; //когда прошлая секция прошла - меняем текущую секцию
    }
  });

  menuLinks.forEach(link => {
    link.classList.toggle(
      "active", //подсвечиваем (в cssе)
      link.getAttribute("href") === `#${currentSectionId}`
    );
  });
});


function revealSections() { //плавный показ секций (тренд)
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight - 100) {
      section.classList.add("visible"); //делаем видимой когда она показалась
    }
  });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);



const track = document.querySelector(".stack-carousel__track");
const cards = document.querySelectorAll(".stack-card");
const btnPrev = document.querySelector(".stack-carousel__btn--prev");
const btnNext = document.querySelector(".stack-carousel__btn--next");

let currentIndex = 0;
const totalCards = 4;

function updateCarousel() {
  const cardWidth = cards[0].offsetWidth;
  const offset = cardWidth * currentIndex;

  track.style.transform = "translateX(-" + offset + "px)";
}

btnNext.addEventListener("click", function () {
  currentIndex++;

  if (currentIndex === totalCards) {
    currentIndex = 0;
  }

  updateCarousel();
});

btnPrev.addEventListener("click", function () {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = totalCards - 1;
  }

  updateCarousel();
});

window.addEventListener("load", updateCarousel);
window.addEventListener("resize", updateCarousel);
