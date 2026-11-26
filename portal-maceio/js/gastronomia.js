(() => {
    const categories = [
        {
            id: 'regional',
            name: 'Cozinha alagoana',
            intro: 'Receitas regionais e sabores que contam um pouco da história de Alagoas.',
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
            places: [
                {
                    name: 'Bodega do Sertão',
                    description: 'Uma parada conhecida pela culinária regional e pelos sabores nordestinos.',
                    mapQuery: 'Bodega do Sertão Maceió Alagoas'
                },
                {
                    name: 'Divina Gula',
                    description: 'Cozinha brasileira com opções para quem quer explorar ingredientes e receitas locais.',
                    mapQuery: 'Divina Gula Maceió Alagoas'
                }
            ]
        },
        {
            id: 'frutos-do-mar',
            name: 'Frutos do mar',
            intro: 'Peixes, camarões e receitas inspiradas na proximidade de Maceió com o mar.',
            image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85',
            places: [
                {
                    name: 'Imperador dos Camarões',
                    description: 'Uma referência local para quem procura pratos com camarão e frutos do mar.',
                    mapQuery: 'Imperador dos Camarões Maceió Alagoas'
                },
                {
                    name: 'Janga Praia',
                    description: 'Restaurante à beira-mar com opções de peixes e frutos do mar.',
                    mapQuery: 'Janga Praia Maceió Alagoas'
                }
            ]
        },
        {
            id: 'pizzarias',
            name: 'Pizzarias',
            intro: 'Uma seleção de pizzarias para um jantar descontraído durante a viagem.',
            image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85',
            places: [
                {
                    name: 'Armazém Guimarães',
                    description: 'Um endereço tradicional da cidade para uma refeição em clima informal.',
                    mapQuery: 'Armazém Guimarães Maceió Alagoas'
                },
                {
                    name: 'Santorégano',
                    description: 'Uma opção para incluir no roteiro de pizzarias e restaurantes da cidade.',
                    mapQuery: 'Santorégano Maceió Alagoas'
                }
            ]
        },
        {
            id: 'cafes',
            name: 'Cafés & brunch',
            intro: 'Cafés, doces e pausas tranquilas para recarregar as energias entre um passeio e outro.',
            image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
            places: [
                {
                    name: 'Le Brulé Café',
                    description: 'Uma sugestão para uma pausa com café e sobremesa durante o passeio.',
                    mapQuery: 'Le Brulé Café Maceió Alagoas'
                },
                {
                    name: 'Café da Linda',
                    description: 'Um endereço local para descobrir cafés e opções para um lanche tranquilo.',
                    mapQuery: 'Café da Linda Maceió Alagoas'
                }
            ]
        },
        {
            id: 'autoral',
            name: 'Cozinha autoral',
            intro: 'Cozinhas com personalidade para quem gosta de descobrir combinações e experiências diferentes.',
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85',
            places: [
                {
                    name: 'Wanchako',
                    description: 'Culinária peruana em Maceió, com pratos para uma experiência gastronômica diferente.',
                    mapQuery: 'Wanchako Maceió Alagoas'
                },
                {
                    name: 'Maria Antonieta',
                    description: 'Restaurante de inspiração italiana para uma refeição especial na cidade.',
                    mapQuery: 'Maria Antonieta Restaurante Maceió Alagoas'
                }
            ]
        }
    ];

    function initializeCarousel() {
        const carousel = document.querySelector('[data-gastronomy-carousel]');
        if (!carousel) return;

        const track = carousel.querySelector('[data-carousel-track]');
        const dotsContainer = document.querySelector('[data-carousel-dots]');
        const previousButton = document.querySelector('[data-carousel-prev]');
        const nextButton = document.querySelector('[data-carousel-next]');
        const originalCards = Array.from(track.children);
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let cloneCount = 0;
        let index = 0;
        let timer;
        let isHovered = false;
        let hasFocus = false;
        let dots = [];

        if (originalCards.length < 2) return;

        dots = dotsContainer
            ? originalCards.map((_, dotIndex) => {
                const dot = document.createElement('button');
                dot.className = 'gastronomy-dot';
                dot.type = 'button';
                dot.setAttribute('aria-label', `Ir para categoria ${dotIndex + 1}`);
                dot.addEventListener('click', () => {
                    index = cloneCount + dotIndex;
                    updatePosition();
                    stopAutoplay();
                });
                dotsContainer.append(dot);
                return dot;
            })
            : [];

        function cardStep() {
            const firstCard = track.querySelector('.gastronomy-card');
            const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
            return firstCard.getBoundingClientRect().width + gap;
        }

        function createLoopClones() {
            track.querySelectorAll('[data-carousel-clone]').forEach((card) => card.remove());

            const visibleCardCount = Math.ceil(carousel.clientWidth / cardStep());
            cloneCount = Math.max(originalCards.length, visibleCardCount + 1);

            const beforeClones = Array.from({ length: cloneCount }, (_, cloneIndex) => {
                const sourceIndex = (originalCards.length - cloneCount + cloneIndex % originalCards.length + originalCards.length) % originalCards.length;
                return originalCards[sourceIndex].cloneNode(true);
            });
            const afterClones = Array.from({ length: cloneCount }, (_, cloneIndex) => {
                return originalCards[cloneIndex % originalCards.length].cloneNode(true);
            });

            [...beforeClones, ...afterClones].forEach((card) => {
                card.dataset.carouselClone = 'true';
                card.setAttribute('aria-hidden', 'true');
                card.setAttribute('tabindex', '-1');
                card.querySelectorAll('a, button').forEach((element) => element.setAttribute('tabindex', '-1'));
            });

            track.prepend(...beforeClones);
            track.append(...afterClones);
            index = cloneCount;
            updatePosition(false);
        }

        function updatePosition(animate = true) {
            if (!animate) track.style.transition = 'none';
            track.style.transform = `translate3d(${-index * cardStep()}px, 0, 0)`;
            if (!animate) {
                track.offsetHeight;
                track.style.transition = '';
            }

            const activeDotIndex = (index - cloneCount + originalCards.length) % originalCards.length;
            dots.forEach((dot, dotIndex) => {
                const isActive = dotIndex === activeDotIndex;
                dot.classList.toggle('is-active', isActive);
                dot.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
        }

        function move(direction) {
            index += direction;
            updatePosition();
        }

        function stopAutoplay() {
            window.clearInterval(timer);
        }

        function startAutoplay() {
            stopAutoplay();
            if (reducedMotion.matches || isHovered || hasFocus || document.hidden) return;
            timer = window.setInterval(() => move(1), 4200);
        }

        track.addEventListener('transitionend', (event) => {
            if (event.propertyName !== 'transform') return;

            if (index >= cloneCount + originalCards.length) {
                index = cloneCount;
                updatePosition(false);
                track.offsetHeight;
                track.style.transition = '';
            } else if (index < cloneCount) {
                index = cloneCount + originalCards.length - 1;
                updatePosition(false);
                track.offsetHeight;
                track.style.transition = '';
            }

            startAutoplay();
        });

        previousButton.addEventListener('click', () => {
            move(-1);
            stopAutoplay();
        });
        nextButton.addEventListener('click', () => {
            move(1);
            stopAutoplay();
        });

        carousel.addEventListener('pointerenter', () => {
            isHovered = true;
            stopAutoplay();
        });
        carousel.addEventListener('pointerleave', () => {
            isHovered = false;
            startAutoplay();
        });
        carousel.addEventListener('focusin', () => {
            hasFocus = true;
            stopAutoplay();
        });
        carousel.addEventListener('focusout', () => {
            window.requestAnimationFrame(() => {
                hasFocus = carousel.contains(document.activeElement);
                startAutoplay();
            });
        });
        document.addEventListener('visibilitychange', startAutoplay);
        reducedMotion.addEventListener('change', startAutoplay);
        let resizeTimer;
        window.addEventListener('resize', () => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(createLoopClones, 120);
        });

        createLoopClones();
        startAutoplay();
    }

    function initializeGuide() {
        const placesContainer = document.querySelector('#food-places');
        const categoriesContainer = document.querySelector('[data-food-categories]');
        if (!placesContainer || !categoriesContainer) return;

        const parameters = new URLSearchParams(window.location.search);
        const requestedCategory = parameters.get('categoria');
        const activeCategory = categories.find((category) => category.id === requestedCategory);
        const visibleCategories = activeCategory ? [activeCategory] : categories;
        const title = document.querySelector('#food-title');
        const intro = document.querySelector('#food-intro');

        if (activeCategory) {
            title.innerHTML = `${activeCategory.name}<br>em <em>Maceió.</em>`;
            intro.textContent = activeCategory.intro;
            document.title = `${activeCategory.name} em Maceió | Sabores de Alagoas`;
        }

        categoriesContainer.innerHTML = [
            `<a class="food-category-chip${activeCategory ? '' : ' is-active'}" href="gastronomia.html">Todas as categorias</a>`,
            ...categories.map((category) => `<a class="food-category-chip${category.id === requestedCategory ? ' is-active' : ''}" href="gastronomia.html?categoria=${encodeURIComponent(category.id)}">${category.name}</a>`)
        ].join('');

        placesContainer.innerHTML = visibleCategories.flatMap((category) => category.places.map((place) => `
            <article class="food-place-card">
                <div class="food-place-image">
                    <img src="${category.image}" alt="${category.name} em Maceió" loading="lazy">
                </div>
                <div class="food-place-copy">
                    <span class="food-place-category">${category.name}</span>
                    <h3>${place.name}</h3>
                    <p>${place.description}</p>
                    <a class="food-map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}" target="_blank" rel="noopener noreferrer">
                        Ver localização e informações
                        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            </article>
        `)).join('');
    }

    initializeCarousel();
    initializeGuide();
})();
