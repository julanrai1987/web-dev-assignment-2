function animateText(el, newText) {
  el.style.opacity = "0";
  el.style.transform = "translateY(6px)";
  el.style.transition = "opacity 0.22s ease, transform 0.22s ease";
  setTimeout(() => {
    el.textContent = newText;
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  }, 240);
}

function showFact() {
  const el = document.getElementById("fact-text");
  if (!el) return;

  const facts = [
    "The Milky Way galaxy contains over 200 billion stars.",
    "A day on Venus is longer than a year on Venus.",
    "Jupiter is so large that all other planets could fit inside it.",
    "Mars is red because of iron oxide — essentially rust — in its dust.",
    "Saturn's rings are made mostly of ice and rock, yet are incredibly thin.",
    "Light from the Sun takes about 8 minutes to reach Earth.",
    "Neutron stars can spin up to 600 times per second.",
    "There are more stars in the universe than grains of sand on all of Earth's beaches.",
  ];

  animateText(el, facts[Math.floor(Math.random() * facts.length)]);
}

function showMarsFact() {
  const el = document.getElementById("mars-fact-text");
  if (!el) return;

  const marsFacts = [
    "Mars has the tallest volcano in the solar system — Olympus Mons stands 22 km high.",
    "Mars has two small moons named Phobos and Deimos.",
    "Scientists believe Mars once had vast liquid oceans covering its surface.",
    "A year on Mars equals 687 Earth days.",
    "Mars can experience planet-wide dust storms that last for months.",
    "The Valles Marineris canyon on Mars is as wide as the entire United States.",
    "Mars has seasons like Earth because it tilts on its axis at a similar angle.",
  ];

  animateText(el, marsFacts[Math.floor(Math.random() * marsFacts.length)]);
}

function checkMarsAnswer(answer) {
  const result = document.getElementById("quiz-result");
  if (!result) return;

  if (answer === "a") {
    result.style.color = "#3d6b52";
    result.style.borderLeftColor = "#3d6b52";
    result.style.background = "rgba(61,107,82,0.1)";
    result.textContent =
      "✓ Correct! Mars is red because of iron oxide (rust) in its surface dust.";
  } else {
    result.style.color = "#c4552a";
    result.style.borderLeftColor = "#c4552a";
    result.style.background = "rgba(196,85,42,0.08)";
    result.textContent =
      "✗ Not quite. The answer is: because it is covered in iron-rich red dust.";
  }
}

function showPlanetHighlight() {
  const el = document.getElementById("planet-highlight-text");
  if (!el) return;

  const planets = [
    "Mercury — the smallest planet, with temperatures swinging from −180°C to 430°C.",
    "Venus — hotter than Mercury despite being farther from the Sun, with crushing pressure.",
    "Earth — the only known planet with liquid water on its surface and abundant life.",
    "Jupiter — 1,300 Earths could fit inside this colossal gas giant.",
    "Saturn — so low in density that it could theoretically float on water.",
    "Uranus — rotates on its side, rolling around the Sun like a marble.",
    "Neptune — winds here can reach 2,100 km/h, the fastest in the solar system.",
  ];

  animateText(el, planets[Math.floor(Math.random() * planets.length)]);
}

document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("main-menu");
  const header = document.querySelector("header");

  // for the current page replace
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((link) => {
    const linkPage = link.getAttribute("href").split("/").pop();
    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (navToggle && menu) {
    navToggle.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", function (event) {
      const clickedInsideHeader = event.target.closest("header");
      if (!clickedInsideHeader && menu.classList.contains("open")) {
        menu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (header) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 12) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }
});
