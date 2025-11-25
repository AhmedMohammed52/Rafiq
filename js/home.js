let testSwitchBtns = document.querySelectorAll(
  ".testBox .rightside .switchBtns button"
);
let rightContent = document.querySelectorAll(
  ".testBox .rightside .rightContent"
);

testSwitchBtns.forEach((ele, index) => {
  ele.addEventListener("click", () => {
    testSwitchBtns.forEach((ele) => {
      ele.classList.remove("active");
    });
    ele.classList.add("active");

    rightContent.forEach((cont) => {
      cont.classList.remove("active");
    });
    rightContent[index].classList.add("active");
  });
});

const swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: false,
  spaceBetween: 30,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    620: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
