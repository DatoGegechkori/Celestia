document.addEventListener('DOMContentLoaded', () => {
  const starContainer = document.querySelector('.star-container');
  const constContainer = document.querySelector('.const-container');
  const superContainer = document.querySelector('.super-container');

  if (starContainer) {
    fetch('data/stars.json')
      .then(res => res.json())
      .then(stars => {
        stars.forEach(star => {
          const card = document.createElement('div');
          card.className = 'star-card';
          card.innerHTML = `
            <a href="${star.wiki}" target="_blank">
              <img src="${star.image}" alt="${star.name}">
              <h3>${star.name}</h3>
              <p>${star.description}</p>
            </a>
          `;
          starContainer.appendChild(card);
        });
      });
  }

  if (constContainer) {
    fetch('data/constellations.json')
      .then(res => res.json())
      .then(items => {
        items.forEach(c => {
          const card = document.createElement('div');
          card.className = 'const-card';
          card.innerHTML = `
            <a href="${c.wiki}" target="_blank">
              <img src="${c.image}" alt="${c.name}">
              <h3>${c.name}</h3>
            </a>
          `;
          constContainer.appendChild(card);
        });
      });
  }

  if (superContainer) {
    fetch('data/supernovas.json')
      .then(res => res.json())
      .then(items => {
        items.forEach(s => {
          const card = document.createElement('div');
          card.className = 'super-card';
          let content = `
            <img src="${s.image}" alt="${s.name}">
            <h3>${s.name}</h3>
            <p><strong>${s.description}</strong></p>
            <p><em>Fun Fact:</em> ${s.funfact}</p>
          `;
          if (s.wiki) {
            content = `<a href="${s.wiki}" target="_blank">${content}</a>`;
          }
          card.innerHTML = content;
          superContainer.appendChild(card);
        });
      });
  }
});