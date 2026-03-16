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

  welcome.style.backgroundImage = `url("${encodeURI(images[index])}")`;
  welcome.style.backgroundSize = "cover";
  welcome.style.backgroundPosition = "center";
  welcome.style.backgroundRepeat = "no-repeat";

  index = (index + 1) % images.length;
}

// Run only if welcome section exists
if (welcome) {
  changeBackground();
  setInterval(changeBackground, 8000);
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