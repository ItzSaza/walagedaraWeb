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
    welcome.style.backgroundImage = `url(${encodeURI(images[index])})`;
    index = (index + 1) % images.length;
}

// Initial image
changeBackground();

// Change every 5 seconds
setInterval(changeBackground, 8000);

// Statistic Counter Animation
const counters = document.querySelectorAll('.stat-number');
let started = false;

function startCount() {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const speed = target / 200;

    const updateCount = () => {
      count += speed;
      if (count < target) {
        counter.innerText = Math.ceil(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
}

window.addEventListener('scroll', () => {
  const section = document.getElementById('kcc-stats');
  const sectionTop = section.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (sectionTop < screenHeight && !started) {
    startCount();
    started = true;
  }
});

// Load saved news from localStorage
document.addEventListener("DOMContentLoaded", function () {
    const newsTitle = localStorage.getItem("newsTitle");
    const newsText = localStorage.getItem("newsText");

    if (newsTitle) {
        document.getElementById("news-title").innerText = newsTitle;
    }

    if (newsText) {
        document.getElementById("news-text").innerText = newsText;
    }
});



