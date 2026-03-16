const images = [
  "Web Photo/photos/4.jpeg",
  "Web Photo/photos/wmvbgimage/2.jpeg",
  "Web Photo/photos/IMG-20240430-WA0051.jpg",
  "Web Photo/photos/wmvbgimage/1.jpeg",
  "Web Photo/photos/wmvbgimage/6.jpeg"
];

let index = 0;
const welcome = document.getElementById("welcome");

function changeBackground() {
  if (!welcome) return;

  welcome.classList.add("fade-out");

  setTimeout(() => {
    welcome.style.setProperty("--bg-image", `url("${encodeURI(images[index])}")`);
    welcome.classList.remove("fade-out");
    index = (index + 1) % images.length;
  }, 700);
}

if (welcome) {
  welcome.style.setProperty("--bg-image", `url("${encodeURI(images[index])}")`);
  index = (index + 1) % images.length;

  setInterval(changeBackground, 6000);
}

// Statistic Counter Animation
const counters = document.querySelectorAll(".stat-number");
const statsSection = document.getElementById("kcc-stats");
let started = false;

function startCount() {
  counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-target"));
    let count = 0;
    const speed = target / 200;

    function updateCount() {
      count += speed;
      if (count < target) {
        counter.innerText = Math.ceil(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    }

    updateCount();
  });
}

window.addEventListener("scroll", () => {
  if (!statsSection || started) return;

  const sectionTop = statsSection.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (sectionTop < screenHeight) {
    startCount();
    started = true;
  }
});

// Smooth Scroll for Navigation Links
let lastScrollTop = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        // Scrolling down
        navbar.style.top = "-100px";
    } else {
        // Scrolling up
        navbar.style.top = "0";
    }

    lastScrollTop = scrollTop;
});

// News slider
const slider = document.querySelector(".news-slider");
const track = document.querySelector(".news-track");
let items = document.querySelectorAll(".news-item");

if (slider && track && items.length > 0) {
    const firstClone = items[0].cloneNode(true);
    track.appendChild(firstClone);

    items = document.querySelectorAll(".news-item");

    let nindex = 0;
    let interval;

    function slideNews() {
        nindex++;
        track.style.transform = `translateX(-${nindex * 100}%)`;

        if (nindex === items.length - 1) {
            setTimeout(() => {
                track.style.transition = "none";
                nindex = 0;
                track.style.transform = "translateX(0)";
                setTimeout(() => {
                    track.style.transition = "transform 0.8s ease-in-out";
                }, 50);
            }, 800);
        }
    }

    function startSlider() {
        interval = setInterval(slideNews, 5000);
    }

    function stopSlider() {
        clearInterval(interval);
    }

    startSlider();
    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
}

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    navLinks.classList.add("active");
    menuToggle.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  };

  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = navLinks.classList.contains("active");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("click", () => {
    closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}
