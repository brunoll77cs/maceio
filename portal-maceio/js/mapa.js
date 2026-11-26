const pontosTuristicos = [
    {
        id: 'praia-ipioca',
        nome: 'Praia de Ipioca',
        categoria: 'praia',
        categoriaLabel: 'Praia',
        bairro: 'Litoral Norte',
        descricao: 'Praia de águas claras, coqueirais e faixas tranquilas de areia.',
        coordenadas: [-9.5046, -35.5972],
        localizacao: 'Praia de Ipioca, Maceió, Alagoas'
    },
    {
        id: 'ponta-verde',
        nome: 'Praia de Ponta Verde',
        categoria: 'praia',
        categoriaLabel: 'Praia',
        bairro: 'Ponta Verde',
        descricao: 'Orla urbana com calçadão, piscinas naturais na maré baixa e o Farol de Ponta Verde.',
        coordenadas: [-9.6681, -35.6978],
        localizacao: 'Praia de Ponta Verde, Maceió, Alagoas'
    },
    {
        id: 'pajucara',
        nome: 'Praia de Pajuçara',
        categoria: 'praia',
        categoriaLabel: 'Praia',
        bairro: 'Pajuçara',
        descricao: 'Praia conhecida pelas jangadas que levam às piscinas naturais.',
        coordenadas: [-9.6744, -35.7115],
        localizacao: 'Praia de Pajuçara, Maceió, Alagoas'
    },
    {
        id: 'cruz-das-almas',
        nome: 'Praia de Cruz das Almas',
        categoria: 'praia',
        categoriaLabel: 'Praia',
        bairro: 'Cruz das Almas',
        descricao: 'Praia urbana de mar aberto, conhecida pelo visual amplo e pela orla de Cruz das Almas.',
        coordenadas: [-9.6365, -35.6977],
        localizacao: 'Praia de Cruz das Almas, Maceió, Alagoas'
    },
    {
        id: 'praia-gunga',
        nome: 'Praia do Gunga',
        categoria: 'praia',
        categoriaLabel: 'Praia',
        bairro: 'Roteiro, Alagoas',
        descricao: 'Praia famosa pelo encontro do mar com a Lagoa do Roteiro e pelas falésias.',
        coordenadas: [-9.8738, -35.8950],
        localizacao: 'Praia do Gunga, Roteiro, Alagoas'
    },
    {
        id: 'praia-sereia',
        nome: 'Praia da Sereia',
        categoria: 'praia',
        categoriaLabel: 'Praia',
        bairro: 'Riacho Doce',
        descricao: 'Praia do litoral norte conhecida pela escultura da sereia e pelas piscinas naturais.',
        coordenadas: [-9.5585, -35.6354],
        localizacao: 'Praia da Sereia, Maceió, Alagoas'
    },
    {
        id: 'restaurantes-jatiuca',
        nome: 'Restaurantes de Jatiúca',
        categoria: 'restaurante',
        categoriaLabel: 'Restaurantes',
        bairro: 'Jatiúca',
        descricao: 'Região com diversas opções de restaurantes, frutos do mar e culinária regional.',
        coordenadas: [-9.6509, -35.7048],
        localizacao: 'Restaurantes em Jatiúca, Maceió, Alagoas'
    },
    {
        id: 'restaurantes-pontal',
        nome: 'Gastronomia do Pontal da Barra',
        categoria: 'restaurante',
        categoriaLabel: 'Restaurantes',
        bairro: 'Pontal da Barra',
        descricao: 'Restaurantes e sabores locais às margens da Lagoa Mundaú.',
        coordenadas: [-9.6991, -35.7781],
        localizacao: 'Restaurantes no Pontal da Barra, Maceió, Alagoas'
    },
    {
        id: 'hoteis-ponta-verde',
        nome: 'Hotéis da orla de Ponta Verde',
        categoria: 'hospedagem',
        categoriaLabel: 'Hospedagens',
        bairro: 'Ponta Verde',
        descricao: 'Hospedagens próximas ao calçadão, à praia e aos serviços da orla.',
        coordenadas: [-9.6650, -35.7004],
        localizacao: 'Hotéis na orla de Ponta Verde, Maceió, Alagoas'
    },
    {
        id: 'hoteis-pajucara',
        nome: 'Hotéis da orla de Pajuçara',
        categoria: 'hospedagem',
        categoriaLabel: 'Hospedagens',
        bairro: 'Pajuçara',
        descricao: 'Opções de hospedagem próximas à praia, à feira de artesanato e aos passeios de jangada.',
        coordenadas: [-9.6781, -35.7101],
        localizacao: 'Hotéis na orla de Pajuçara, Maceió, Alagoas'
    }
];

document.addEventListener('DOMContentLoaded', function () {
    const mapFrame = document.getElementById('googleMapFrame');
    const listElement = document.getElementById('mapLocationsList');
    const countElement = document.getElementById('mapPointsCount');
    const activeCard = document.getElementById('mapActiveCard');
    const sidebar = document.getElementById('mapLocationsSidebar');
    const mapWrapper = document.getElementById('mapCanvasWrapper');
    const filterButtons = document.querySelectorAll('#mapFilterGroup [data-map-cat]');

    if (!mapFrame || !listElement || !countElement || !activeCard || !sidebar || !mapWrapper) {
        return;
    }

    let activePointId = null;
    let activeCategory = 'todos';

    function selectPoint(point) {
        activePointId = point.id;

        listElement.querySelectorAll('.map-list-item').forEach(function (item) {
            const isActive = item.dataset.pointId === point.id;
            item.classList.toggle('active', isActive);
            item.setAttribute('aria-pressed', String(isActive));
        });

        activeCard.replaceChildren();

        const details = document.createElement('div');
        const categoryLabel = document.createElement('span');
        categoryLabel.className = 'section-eyebrow';
        categoryLabel.textContent = `${point.categoryLabel} • ${point.bairro}`;

        const title = document.createElement('h4');
        title.textContent = point.nome;

        const description = document.createElement('p');
        description.textContent = point.descricao;

        details.append(categoryLabel, title, description);

        const directions = document.createElement('a');
        directions.className = 'section-link';
        directions.href = `https://www.google.com/maps/dir/?api=1&destination=${point.coordenadas[0]},${point.coordenadas[1]}`;
        directions.target = '_blank';
        directions.rel = 'noopener noreferrer';
        directions.innerHTML = 'Como chegar <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>';

        activeCard.append(details, directions);
        mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(point.localizacao)}&z=16&output=embed`;
    }

    function renderMap(category) {
        activeCategory = category;
        const mapOnly = category === 'todos';
        const filteredPoints = pontosTuristicos.filter(function (point) {
            return category === 'todos' || point.categoria === category;
        });

        sidebar.hidden = mapOnly;
        activeCard.hidden = mapOnly;
        mapWrapper.classList.toggle('map-canvas-full', mapOnly);
        mapWrapper.classList.toggle('col-lg-8', !mapOnly);
        mapWrapper.classList.toggle('col-lg-12', mapOnly);
        mapWrapper.classList.toggle('col-12', mapOnly);

        if (mapOnly) {
            activePointId = null;
            mapFrame.src = 'https://www.google.com/maps?q=-9.6658%2C-35.7353&z=12&output=embed';
            return;
        }

        countElement.textContent = `${filteredPoints.length} ${filteredPoints.length === 1 ? 'local' : 'locais'}`;
        listElement.replaceChildren();

        filteredPoints.forEach(function (point) {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'map-list-item';
            item.dataset.pointId = point.id;
            item.setAttribute('aria-pressed', 'false');

            const marker = document.createElement('i');
            marker.className = 'fa-solid fa-location-dot map-list-marker';
            marker.setAttribute('aria-hidden', 'true');

            const content = document.createElement('span');
            content.className = 'map-list-content';

            const categoryLabel = document.createElement('span');
            categoryLabel.className = 'map-list-cat';
            categoryLabel.textContent = `${point.categoryLabel} • ${point.bairro}`;

            const title = document.createElement('h4');
            title.textContent = point.nome;

            const description = document.createElement('p');
            description.textContent = point.descricao;

            content.append(categoryLabel, title, description);
            item.append(marker, content);
            item.addEventListener('click', function () {
                selectPoint(point);
            });
            listElement.append(item);
        });

        const selectedPoint = filteredPoints.find(function (point) {
            return point.id === activePointId;
        }) || filteredPoints[0];

        if (selectedPoint) {
            selectPoint(selectedPoint);
        }
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            filterButtons.forEach(function (filter) {
                filter.classList.toggle('active', filter === button);
            });
            renderMap(button.dataset.mapCat);
        });
    });

    renderMap(activeCategory);
});
