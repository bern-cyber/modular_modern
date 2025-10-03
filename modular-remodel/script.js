const cityData = {
  london: `
    <h1>London</h1>
    <p>London is the capital city of England. It is the most populous city in the United Kingdom, with a metropolitan area of over 13 million inhabitants.</p>
    <p>Standing on the River Thames, London has been a major settlement for two millennia, its history going back to its founding by the Romans, who named it Londinium.</p>
  `,
  paris: `
    <h1>Paris</h1>
    <p>Paris is the capital city of France. It is one of the most populous cities in Europe, with a metropolitan area of over 11 million inhabitants.</p>
    <p>Located along the River Seine, Paris has been a major center of art, culture, fashion, and history for centuries. It was originally a settlement founded by the Parisii, a Celtic tribe, before becoming an important city during the Roman era.</p>
  `,
  tokyo: `
    <h1>Tokyo</h1>
    <p>Tokyo is the capital city of Japan. It is one of the most populous metropolitan areas in the world, with over 37 million residents in the Greater Tokyo Area.</p>
    <p>Located on the eastern coast of Honshu, Tokyo has evolved from a small fishing village named Edo into a vibrant global center of culture, technology, and economy. It became the imperial capital in 1868 when Emperor Meiji moved the seat of government from Kyoto.</p>
  `
};

// Load default city on startup
document.addEventListener("DOMContentLoaded", () => {
  loadCity("london");
});

// Add click events to nav links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const page = link.getAttribute("data-page");
    setActiveLink(link);
    loadCity(page);
  });
});

// Inject content
function loadCity(page) {
  const content = cityData[page];
  document.getElementById("content").innerHTML = content || "<p>Page not found.</p>";
}

// Active link highlight
function setActiveLink(activeLink) {
  document.querySelectorAll("nav a").forEach(link => link.classList.remove("active"));
  activeLink.classList.add("active");
}
    