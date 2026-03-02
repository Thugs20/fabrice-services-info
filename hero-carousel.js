// hero-carousel.js
document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".carousel-track");
    const items = Array.from(document.querySelectorAll(".carousel-item"));
    const gap = 15; // espacement entre images

    // CLONER les premières images à la fin pour boucle infinie
    items.forEach(item => {
        const clone = item.cloneNode(true);
        track.appendChild(clone);
    });

    let index = 0;

    function slideCarousel() {
        index++;
        const itemWidth = items[0].offsetWidth + gap;
        track.style.transition = "transform 0.5s ease-in-out";
        track.style.transform = `translateX(-${index * itemWidth}px)`;

        // Reset instantané après dernière image clone
        if (index === items.length) {
            setTimeout(() => {
                track.style.transition = "none";
                track.style.transform = `translateX(0px)`;
                index = 0;
            }, 510); // juste après la transition
        }
    }

    setInterval(slideCarousel, 3000);
});




// Sélectionne toutes les cartes du portfolio
const projectCards = document.querySelectorAll('.project-card');

// Messages personnalisés pour chaque carte
const messages = [
  "Création en cours… bientôt disponible !",      // Projet Web
  "Design en cours… restez à l’affût !",        // Graphisme
  "Installation et mise à jour en cours…",      // Virtualisation PC
  "Développement en cours…",                     // Applications Mobile
  "Nouveaux projets à venir !"                   // Projets en cours
];

// Ajoute un événement clic à chaque carte
projectCards.forEach((card, index) => {
  card.addEventListener('click', () => {
    // Crée le pop-up
    const popup = document.createElement('div');
    popup.textContent = messages[index]; // Message personnalisé
    popup.style.position = 'absolute';
    popup.style.background = '#2c2a58ff';
    popup.style.color = 'white';
    popup.style.padding = '10px 15px';
    popup.style.borderRadius = '8px';
    popup.style.top = '10px';
    popup.style.left = '50%';
    popup.style.transform = 'translateX(-50%)';
    popup.style.zIndex = '100';
    popup.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
    popup.style.opacity = '0';
    popup.style.transition = 'opacity 0.3s';

    // Ajoute le pop-up à la carte
    card.appendChild(popup);

    // Animation fade-in
    requestAnimationFrame(() => {
      popup.style.opacity = '1';
    });

    // Disparition après 2 secondes
    setTimeout(() => {
      popup.style.opacity = '0';
      setTimeout(() => {
        popup.remove();
      }, 300);
    }, 2000);
  });
});

