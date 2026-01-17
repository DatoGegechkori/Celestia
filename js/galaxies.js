document.addEventListener('DOMContentLoaded', () => {
  const modal = document.createElement('div');
  modal.classList.add('galaxy-modal');
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close-modal">&times;</span>
      <img src="" alt="">
      <h2></h2>
      <p class="modal-description"></p>
      <p class="modal-details"></p>
      <a href="" target="_blank" class="wiki-link">Read on Wikipedia</a>
    </div>
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector('img');
  const modalTitle = modal.querySelector('h2');
  const modalDesc = modal.querySelector('.modal-description');
  const modalDetails = modal.querySelector('.modal-details');
  const wikiLink = modal.querySelector('.wiki-link');
  const closeBtn = modal.querySelector('.close-modal');

  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  fetch('data/galaxies.json')
    .then(res => res.json())
    .then(data => {
      const carousel = document.getElementById('galaxyCarousel');
      const slides = carousel.querySelector('.slides');
      const desc = document.querySelector('.carousel-description');
      const filters = document.querySelector('.filters');
      const grid = document.querySelector('#galaxyGrid');

      const prevBtn = document.createElement('button');
      prevBtn.className = 'carousel-btn prev';
      prevBtn.innerHTML = '&lsaquo;';
      carousel.appendChild(prevBtn);

      const nextBtn = document.createElement('button');
      nextBtn.className = 'carousel-btn next';
      nextBtn.innerHTML = '&rsaquo;';
      carousel.appendChild(nextBtn);

      const dotsContainer = document.createElement('div');
      dotsContainer.className = 'carousel-dots';
      carousel.after(dotsContainer);

      const carouselItems = data.slice(0, 5);
      let currentSlide = 0;

      carouselItems.forEach((g, i) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.innerHTML = `
          <img src="${g.image}" alt="${g.name}">
          <div class="galaxy-name">${g.name}</div>
        `;
        slides.appendChild(slide);

        const dot = document.createElement('span');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
          currentSlide = i;
          updateCarousel();
        });
        dotsContainer.appendChild(dot);
      });

      const dots = dotsContainer.querySelectorAll('span');

      function updateCarousel() {
        slides.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
        desc.textContent = carouselItems[currentSlide].description;
      }

      prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + carouselItems.length) % carouselItems.length;
        updateCarousel();
      });

      nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % carouselItems.length;
        updateCarousel();
      });

      const types = ['All', ...new Set(data.map(g => g.type))];
      types.forEach(type => {
        const btn = document.createElement('button');
        btn.textContent = type;
        if (type === 'All') btn.classList.add('active');
        btn.addEventListener('click', () => {
          filters.querySelectorAll('button').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderGrid(type);
        });
        filters.appendChild(btn);
      });

      function renderGrid(filter) {
        grid.innerHTML = '';
        const filtered = filter === 'All' ? data : data.filter(g => g.type === filter);
        filtered.forEach(g => {
          const card = document.createElement('div');
          card.className = 'galaxy-card';
          card.innerHTML = `
            <img src="${g.image}" alt="${g.name}">
            <div class="card-body">
              <h3>${g.name}</h3>
              <p>${g.description}</p>
            </div>
          `;
          card.addEventListener('click', () => {
            modalImg.src = g.image;
            modalImg.alt = g.name;
            modalTitle.textContent = g.name;
            modalDesc.textContent = g.description;
            modalDetails.textContent = g.details || '';
            wikiLink.href = g.wiki;
            modal.classList.add('active');
          });
          grid.appendChild(card);
        });
      }

      renderGrid('All');
      updateCarousel();
    });
});