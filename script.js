//СЛАЙДЕР

document.addEventListener("DOMContentLoaded", () => {
  const sliderTrack = document.querySelector(".slider-track");
  const currentSpan = document.querySelector(".page-count .current");
  const totalSpan = document.querySelector(".page-count .total");
  const squares = document.querySelectorAll(".squares .square");
  const leftArrow = document.querySelector(".arrows .left");
  const rightArrow = document.querySelector(".arrows .right");

  const totalSlides = squares.length;
  let currentIndex = 0;
  const slideWidth = 1000;
  const swipeThreshold = 30;

  let startX = 0;
  let isDragging = false;

  // Отключаем перетаскивание картинок
  document.querySelectorAll(".slider-track img").forEach((img) => {
    img.draggable = false;
  });

  totalSpan.textContent = totalSlides < 10 ? "0" + totalSlides : totalSlides;

  function updateSlider(index) {
    sliderTrack.style.transition = "transform 0.3s ease";
    sliderTrack.style.transform = `translateX(${-index * slideWidth}px)`;
    currentSpan.textContent = index + 1 < 10 ? "0" + (index + 1) : index + 1;

    squares.forEach((sq) => sq.classList.remove("active"));
    squares[index].classList.add("active");
  }

  function startDrag(x) {
    startX = x;
    isDragging = true;
    sliderTrack.style.transition = "none";
  }

  function moveDrag(x) {
    if (!isDragging) return;
    const diff = x - startX;
    sliderTrack.style.transform = `translateX(${
      -currentIndex * slideWidth + diff
    }px)`;
  }

  function endDrag(x) {
    if (!isDragging) return;
    isDragging = false;
    const diff = x - startX;
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      } else {
        currentIndex = (currentIndex + 1) % totalSlides;
      }
    }
    updateSlider(currentIndex);
  }

  // Мышь
  sliderTrack.addEventListener("mousedown", (e) => {
    e.preventDefault();
    startDrag(e.clientX);
  });
  window.addEventListener("mousemove", (e) => moveDrag(e.clientX));
  window.addEventListener("mouseup", (e) => endDrag(e.clientX));

  // Тач
  sliderTrack.addEventListener("touchstart", (e) => {
    e.preventDefault();
    startDrag(e.touches[0].clientX);
  });
  window.addEventListener("touchmove", (e) => moveDrag(e.touches[0].clientX));
  window.addEventListener("touchend", (e) =>
    endDrag(e.changedTouches[0].clientX)
  );

  // Стрелки
  leftArrow.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider(currentIndex);
  });
  rightArrow.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider(currentIndex);
  });

  // Пагинация
  squares.forEach((sq, i) => {
    sq.addEventListener("click", () => {
      currentIndex = i;
      updateSlider(currentIndex);
    });
  });

  updateSlider(currentIndex);
});

// ВИДЕО СЛАЙДЕР


document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".video-slider-track");
  const slides = document.querySelectorAll(".slide");
  const leftArrow = document.querySelector(".video-arrow.left");
  const rightArrow = document.querySelector(".video-arrow.right");
  const dots = document.querySelectorAll(".dot");
  const mainVideo = document.querySelector(".videofile");

  const slideWidth = slides[0].offsetWidth + 42;

  // Массив всех видео
  let videoQueue = [
    "https://www.youtube.com/embed/zp1BXPX8jcU?si=WgS9lBhXib_AmAdM",
    ...Array.from(slides).map((slide) => slide.querySelector("iframe").src),
  ];

  let activeDotIndex = 0; // индекс активной точки

  function updateMainVideo() {
    mainVideo.src = videoQueue[0].replace(/\?.*$/, "") + "?autoplay=0";
  }

  function updateSlider() {
    let miniVideos = videoQueue.slice(1);

    slides.forEach((slide, i) => {
      let iframe = slide.querySelector("iframe");
      if (miniVideos[i]) {
        iframe.src = miniVideos[i];
        slide.style.display = "";
      } else {
        slide.style.display = "none";
      }
    });

    track.style.transform = "translateX(0)";
  }

  function updateDots() {
    dots.forEach((dot) => dot.classList.remove("active"));
    dots[activeDotIndex].classList.add("active");
  }

  function updateAll() {
    updateMainVideo();
    updateSlider();
    updateDots();
  }

  rightArrow.addEventListener("click", () => {
    let first = videoQueue.shift();
    videoQueue.push(first);

    activeDotIndex = (activeDotIndex + 1) % dots.length;
    updateAll();
  });

  leftArrow.addEventListener("click", () => {
    let last = videoQueue.pop();
    videoQueue.unshift(last);

    activeDotIndex = (activeDotIndex - 1 + dots.length) % dots.length;
    updateAll();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      let shiftCount = (i - activeDotIndex + dots.length) % dots.length;

      for (let j = 0; j < shiftCount; j++) {
        let first = videoQueue.shift();
        videoQueue.push(first);
      }

      activeDotIndex = i;
      updateAll();
    });
  });

  updateAll();
});

// ГАЛЕРЕЯ
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".gallery img");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Добавляем класс для анимации и НЕ убираем его
          entry.target.classList.add("animate");
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  images.forEach((img) => observer.observe(img));
});

// EXPLORE
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".compare-container");
  const imgAfter = document.querySelector(".img-after");
  const handle = document.querySelector(".slider-handle");

  let containerRect = container.getBoundingClientRect();
  let containerWidth = containerRect.width;

  function setPosition(x) {
    let posX = Math.min(Math.max(x, containerRect.left), containerRect.right);
    let relativeX = posX - containerRect.left;

    // Процент от ширины
    let percent = (relativeX / containerWidth) * 100;

    // clip-path inset: top right bottom left
    imgAfter.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;

    handle.style.left = percent + "%";
  }

  // Начальное положение 50%
  setPosition(containerRect.left + containerWidth / 2);

  let dragging = false;

  handle.addEventListener("mousedown", () => {
    dragging = true;
    containerRect = container.getBoundingClientRect();
    containerWidth = containerRect.width;
  });

  window.addEventListener("mouseup", () => {
    dragging = false;
  });

  window.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    setPosition(e.clientX);
  });

  // Для тач-устройств
  handle.addEventListener("touchstart", () => {
    dragging = true;
    containerRect = container.getBoundingClientRect();
    containerWidth = containerRect.width;
  });

  window.addEventListener("touchend", () => {
    dragging = false;
  });

  window.addEventListener("touchmove", (e) => {
    if (!dragging) return;
    setPosition(e.touches[0].clientX);
  });

  // При ресайзе
  window.addEventListener("resize", () => {
    containerRect = container.getBoundingClientRect();
    containerWidth = containerRect.width;
    setPosition(containerRect.left + containerWidth / 2);
  });
});
