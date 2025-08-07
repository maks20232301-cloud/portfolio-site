document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM загружен');
  const sliderEl = document.querySelector('.mySwiper');
  console.log('Элемент слайдера:', sliderEl);

  if (sliderEl) {
    const swiper = new Swiper('.mySwiper', {
      loop: true,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
    });
    console.log('Swiper инициализирован');
  } else {
    console.error('Элемент с классом .mySwiper не найден!');
  }
});




function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('open');
  }


document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.querySelector('.overlay');
  const popup = document.querySelector('.popup');
  const openBtn = document.querySelector('.btn__login');
  const closeBtn = document.querySelector('.close-btn');

  if (openBtn && closeBtn && overlay && popup) {
    openBtn.addEventListener('click', () => {
      overlay.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
      overlay.classList.remove('active');
    });

    overlay.addEventListener('click', (e) => {
      if (!popup.contains(e.target)) {
        overlay.classList.remove('active');
      }
    });
  } else {
    console.error('Один из элементов не найден в DOM');
  }
});






document.addEventListener('DOMContentLoaded', () => {
  const blocks = document.querySelectorAll('.section__title, .section__description');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('loaded');
      } else {
        entry.target.classList.remove('loaded');
      }
    });
  }, {
    threshold: 0.9
  });

  blocks.forEach(block => {
    observer.observe(block);
  });
});



document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.categories__item');
  items.forEach((item, index) => {
    item.style.animationDelay = `${0.2 + index * 0.2}s`;
  });
});