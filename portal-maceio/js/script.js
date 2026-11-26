
// ==========================================
// 1. ELEMENTOS DO SITE
// ==========================================

const header = document.querySelector('.main-header');
const backToTop = document.getElementById('backToTop');
const menuPrincipal = document.getElementById('menuPrincipal');


// ==========================================
// 2. CABEÇALHO E BOTÃO VOLTAR AO TOPO
// ==========================================

function atualizarNavegacao() {

    const posicao = window.scrollY;

    // Adiciona fundo ao cabeçalho durante a rolagem
    if (posicao > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Mostra o botão de voltar ao topo
    if (posicao > 400) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }

}

window.addEventListener('scroll', atualizarNavegacao);


// ==========================================
// 3. BOTÃO VOLTAR AO TOPO
// ==========================================

backToTop.addEventListener('click', function () {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


// ==========================================
// 4. FECHAR MENU NO CELULAR
// ==========================================

const linksMenu = document.querySelectorAll(
    '.navbar-nav .nav-link, .header-button'
);

linksMenu.forEach(function (link) {

    link.addEventListener('click', function () {

        if (window.innerWidth < 992 && menuPrincipal.classList.contains('show')) {

            const menuBootstrap = bootstrap.Collapse.getOrCreateInstance(
                menuPrincipal
            );

            menuBootstrap.hide();

        }

    });

});


// ==========================================
// 5. ANIMAÇÕES DE ENTRADA
// ==========================================

// Seleciona os elementos que terão animações
const elementosAnimados = document.querySelectorAll(
    '.intro-content, .section-heading, .beach-card, ' +
    '.experience-card, .gastronomy-content, .stay-card, ' +
    '.gallery-item, .gallery-heading, .final-cta'
);

// Adiciona a classe de animação
elementosAnimados.forEach(function (elemento) {
    elemento.classList.add('reveal');
});

// Verifica quando os elementos aparecem na tela
if ('IntersectionObserver' in window) {

    const observador = new IntersectionObserver(function (entradas, observer) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {

                entrada.target.classList.add('visible');

                observer.unobserve(entrada.target);

            }

        });

    }, {
        threshold: 0.12
    });

    elementosAnimados.forEach(function (elemento) {
        observador.observe(elemento);
    });

} else {

    elementosAnimados.forEach(function (elemento) {
        elemento.classList.add('visible');
    });

}


// ==========================================
// 6. ANO AUTOMÁTICO NO RODAPÉ
// ==========================================

const currentYear = document.getElementById('currentYear');

currentYear.textContent = new Date().getFullYear();


// ==========================================
// 7. INICIALIZAÇÃO
// ==========================================

atualizarNavegacao();

// ==========================================
// 1. BASE DE DADOS DO PORTAL EXPLORE MACEIÓ
// ==========================================

const LUGARES_DATA = [
    {
        id: 'ponta-verde',
        nome: 'Praia de Ponta Verde',
        categoria: 'praia',
        categoriaLabel: 'Praia Urbana',
        regiao: 'Orla Central',
        melhorHorario: '06h às 10h e pôr do sol',
        estrutura: 'Quiosques, ciclovia, aluguel de caiaque e SUP',
        nota: '4.9',
        resumo: 'Cartão-postal de Maceió com mar calmo, coqueiral icônico, bancos de areia na maré baixa e excelente infraestrutura.',
        descricao: 'A Praia de Ponta Verde é o coração pulsante da orla maceioense. Com águas verdes e tranquilas protegidas por recifes, oferece passeios de stand-up paddle, caiaque transparente, ciclovia arborizada e o famoso Farol de Ponta Verde.',
        imagem: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1100&q=85',
        mapId: 'map-ponta-verde'
    },
    {
        id: 'pajucara',
        nome: 'Praia de Pajuçara',
        categoria: 'praia',
        categoriaLabel: 'Piscinas Naturais',
        regiao: 'Orla Sul-Central',
        melhorHorario: 'Conforme tábua da maré baixa',
        estrutura: 'Jangadas credenciadas, feira de artesanato e bares',
        nota: '4.9',
        resumo: 'Ponto de partida das tradicionais jangadas rumo às piscinas naturais a 2 km da costa, com águas cristalinas.',
        descricao: 'Famosa pelo passeio de jangada até os bancos de corais, Pajuçara une cultura local, feirinhas de artesanato na orla e águas mornas e transparentes ideais para toda a família.',
        imagem: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1100&q=85',
        mapId: 'map-pajucara'
    },
    {
        id: 'ipioca',
        nome: 'Praia de Ipioca',
        categoria: 'praia',
        categoriaLabel: 'Litoral Norte',
        regiao: '20 km ao Norte',
        melhorHorario: '08h às 15h',
        estrutura: 'Beach clubs, piscinas naturais e extensa faixa de areia',
        nota: '4.8',
        resumo: 'Areia branca, mar azul intenso e coqueirais preservados no litoral norte, perfeita para quem busca tranquilidade.',
        descricao: 'Situada no litoral norte de Maceió, Ipioca encanta pela vastidão de areia clara, mar cristalino e beach clubs integrados à natureza, mantendo trechos praticamente desertos para caminhadas.',
        imagem: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1100&q=85',
        mapId: 'map-ipioca'
    },
    {
        id: 'lagoa-mundau',
        nome: 'Lagoa Mundaú & Pontal da Barra',
        categoria: 'lagoa',
        categoriaLabel: 'Lagoa & Artesanato',
        regiao: 'Sul de Maceió',
        melhorHorario: '15h30 às 18h (pôr do sol)',
        estrutura: 'Passeio das 9 Ilhas, rendeiras do Filé e bares',
        nota: '4.8',
        resumo: 'O encontro histórico da lagoa com o mar, famoso pelo passeio das 9 Ilhas e pelo tradicional bordado Filé.',
        descricao: 'No Pontal da Barra, as ruas coloridas guardam os ateliês das rendeiras do bordado Filé, patrimônio cultural de Alagoas. Ao fim da tarde, os catamarãs partem pela Lagoa Mundaú para um dos pores do sol mais bonitos do Nordeste.',
        imagem: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1100&q=85',
        mapId: 'map-pontal'
    },
    {
        id: 'jaragua',
        nome: 'Bairro Histórico de Jaraguá',
        categoria: 'historico',
        categoriaLabel: 'Patrimônio Histórico',
        regiao: 'Centro Histórico',
        melhorHorario: '09h às 17h',
        estrutura: 'Museus, casarões neoclássicos e centros culturais',
        nota: '4.7',
        resumo: 'Berço histórico e portuário de Maceió, com arquitetura do século XIX, museus e vida cultural ativa.',
        descricao: 'Jaraguá preserva armazéns antigos, o Museu da Imagem e do Som de Alagoas (MISA) e a Associação Comercial, contando a história econômica e cultural da capital alagoana.',
        imagem: 'https://images.unsplash.com/photo-1498307833015-e7b400441eb8?auto=format&fit=crop&w=1100&q=85',
        mapId: 'map-jaragua'
    },
    {
        id: 'mirante-sao-goncalo',
        nome: 'Mirante de São Gonçalo',
        categoria: 'mirante',
        categoriaLabel: 'Mirante Panorâmico',
        regiao: 'Farol',
        melhorHorario: '07h às 09h ou 16h30 às 18h',
        estrutura: 'Capela histórica, vista 180° do porto e orla',
        nota: '4.8',
        resumo: 'Vista privilegiada do encontro entre o centro histórico, o porto e o azul degradê do litoral maceioense.',
        descricao: 'Localizado no alto do bairro do Farol ao lado da charmosa Capela de São Gonçalo do Amarante, oferece um panorama completo da baía de Jaraguá e das praias urbanas.',
        imagem: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1100&q=85',
        mapId: 'map-mirante'
    }
];

const EXPERIENCIAS_DATA = [
    {
        id: 'exp-jangada',
        titulo: 'Passeio de Jangada em Pajuçara',
        tipo: 'mar',
        tipoLabel: 'No Mar',
        duracao: '2h30 de duração',
        icone: 'fa-sailboat',
        resumo: 'Travessia tradicional conduzida por jangadeiros locais até os recifes de corais na maré baixa.',
        destaques: ['Saída da Orla de Pajuçara', 'Parada para banho em águas rasas', 'Ideal para casais e famílias']
    },
    {
        id: 'exp-mergulho',
        titulo: 'Mergulho com Cilindro nos Naufrágios',
        tipo: 'aventura',
        tipoLabel: 'Aventura',
        duracao: '3h30 de duração',
        icone: 'fa-mask-snorkel',
        resumo: 'Batismo submarino com instrutor credenciado para observar a vida marinha e recifes de Maceió.',
        destaques: ['Equipamento completo incluso', 'Não exige experiência prévia', 'Fotos subaquáticas opcionais']
    },
    {
        id: 'exp-9-ilhas',
        titulo: 'Passeio das 9 Ilhas na Lagoa Mundaú',
        tipo: 'contemplacao',
        tipoLabel: 'Contemplação',
        duracao: '4h de duração',
        icone: 'fa-sun',
        resumo: 'Navegação de catamarã pelos canais e ilhas da lagoa com parada na Prainha da Barra Nova.',
        destaques: ['Pôr do sol na Lagoa Mundaú', 'Degustação de culinária lacustre', 'Saída do Pontal da Barra']
    },
    {
        id: 'exp-caiaque',
        titulo: 'Caiaque Transparente ao Amanhecer',
        tipo: 'mar',
        tipoLabel: 'No Mar',
        duracao: '1h30 de duração',
        icone: 'fa-water',
        resumo: 'Remada nas águas calmas de Ponta Verde nas primeiras horas da manhã com visibilidade total do fundo.',
        destaques: ['Mar espelhado até 09h', 'Coletes e instrução inclusos', 'Cenário perfeito para fotos']
    },
    {
        id: 'exp-litoral-norte',
        titulo: 'Expedição Litoral Norte (Ipioca a Carro Quebrado)',
        tipo: 'aventura',
        tipoLabel: 'Aventura',
        duracao: 'Dia inteiro',
        icone: 'fa-compass',
        resumo: 'Roteiro panorâmico pelas praias selvagens e falésias coloridas saindo de Maceió rumo ao norte.',
        destaques: ['Passeio de buggy nas falésias', 'Parada em piscinas naturais', 'Almoço pé na areia']
    },
    {
        id: 'exp-orla-bike',
        titulo: 'Ciclovia da Orla & Feirinhas Noturnas',
        tipo: 'contemplacao',
        tipoLabel: 'Contemplação',
        duracao: '2h livres',
        icone: 'fa-bicycle',
        resumo: 'Pedalada pela orla conectando Jatiúca, Ponta Verde e Pajuçara com parada no Pavilhão do Artesanato.',
        destaques: ['Ciclovia plana e iluminada', 'Água de coco e tapioca na orla', 'Artesanato regional']
    }
];

const CULTURA_DATA = {
    gastronomia: [
        {
            titulo: 'Sururu de Capote',
            tag: 'PATRIMÔNIO IMATERIAL',
            descricao: 'Molusco típico das lagoas Mundaú e Manguaba cozido na própria concha com leite de coco, coentro e temperos alagoanos.',
            dica: 'Onde provar: Bares tradicionais da Massagueira e do Pontal da Barra.',
            imagem: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85'
        },
        {
            titulo: 'Chiclete de Camarão',
            tag: 'CLÁSSICO DE MACEIÓ',
            descricao: 'Camarões selecionados envolvidos em um creme aveludado de queijos derretidos, leite de coco e azeite.',
            dica: 'Onde provar: Restaurantes da orla de Jatiúca e Ponta Verde.',
            imagem: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85'
        },
        {
            titulo: 'Tapioca Rendada & Queijo Coalho',
            tag: 'SABOR DA ORLA',
            descricao: 'Feita na hora com goma fresca de mandioca, recheada com coco ralado, queijo coalho assado ou carne de sol.',
            dica: 'Onde provar: Tapioqueiras da Orla de Pajuçara e Ponta Verde.',
            imagem: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85'
        }
    ],
    restaurantes: [
        {
            titulo: 'Corredor Gastronômico da Jatiúca',
            tag: 'ALTA GASTRONOMIA',
            descricao: 'Concentra alguns dos restaurantes mais premiados do Nordeste, unindo ingredientes regionais e técnicas contemporâneas.',
            dica: 'Ideal para jantares especiais após um dia de praia.',
            imagem: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85'
        },
        {
            titulo: 'Barracas de Praia de Ponta Verde',
            tag: 'PÉ NA AREIA',
            descricao: 'Estrutura completa com petiscos de frutos do mar frescos, drinks tropicais e vista direta para as piscinas naturais.',
            dica: 'Chegue antes das 10h nos fins de semana para garantir mesa na frente.',
            imagem: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=85'
        },
        {
            titulo: 'Polo Gastronômico da Massagueira',
            tag: 'TRADIÇÃO LACUSTRE',
            descricao: 'A poucos minutos do centro, às margens da Lagoa Manguaba, é referência absoluta em frutos do mar e culinária regional.',
            dica: 'Peça a casquinha de siri e o peixe ao molho de camarão.',
            imagem: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85'
        }
    ],
    artesanato: [
        {
            titulo: 'Bordado Filé do Pontal da Barra',
            tag: 'ARTE MANUAL',
            descricao: 'Técnica centenária tecida sobre rede de pesca com linhas coloridas, criando peças de vestuário e decoração únicas.',
            dica: 'Visite a Rua das Rendeiras no Pontal da Barra durante a tarde.',
            imagem: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=900&q=85'
        },
        {
            titulo: 'Pavilhão do Artesanato',
            tag: 'CULTURA & LEMBRANÇAS',
            descricao: 'Espaço tradicional na Pajuçara que reúne artesãos de todo o estado com cerâmica, madeira, renda e gastronomia.',
            dica: 'Funciona todos os dias, especialmente movimentado a partir das 17h.',
            imagem: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=85'
        },
        {
            titulo: 'Guerreiro Alagoano & Folguedos',
            tag: 'FOLCLORE VIVO',
            descricao: 'Manifestação cultural vibrante com chapéus espelhados em forma de catedral, danças e música tradicional de Alagoas.',
            dica: 'Apresentações frequentes em eventos culturais no Jaraguá e orla.',
            imagem: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=900&q=85'
        }
    ]
};

const ROTEIROS_BASE = {
    casal: {
        titulo: 'Roteiro Romântico em Maceió',
        subtitulo: 'Piscinas naturais, pores do sol na lagoa e jantares especiais à beira-mar.',
        dias: [
            { dia: 'Dia 01', titulo: 'Ponta Verde & Pajuçara', manha: 'Passeio de jangada nas piscinas naturais de Pajuçara.', tarde: 'Caminhada até o Farol de Ponta Verde na maré baixa.', noite: 'Jantar romântico no corredor gastronômico da Jatiúca.' },
            { dia: 'Dia 02', titulo: 'Litoral Norte & Ipioca', manha: 'Manhã relaxante em beach club pé na areia em Ipioca.', tarde: 'Banho de mar nas águas tranquilas e caminhada pelo coqueiral.', noite: 'Tapioca artesanal e música ao vivo na orla.' },
            { dia: 'Dia 03', titulo: 'Cultura & Pôr do Sol', manha: 'Passeio pelo Centro Histórico de Jaraguá e Mirante São Gonçalo.', tarde: 'Compras de bordado Filé no Pontal da Barra.', noite: 'Passeio de catamarã ao pôr do sol na Lagoa Mundaú.' },
            { dia: 'Dia 04', titulo: 'Paraíso do Gunga (Bate-volta)', manha: 'Saída para a Praia do Gunga e mirante dos coqueiros.', tarde: 'Passeio de lancha pelas falésias e encontro do rio com o mar.', noite: 'Noite livre na orla de Ponta Verde.' },
            { dia: 'Dia 05', titulo: 'São Miguel dos Milagres', manha: 'Excursão pela Rota Ecológica dos Milagres.', tarde: 'Piscinas naturais de águas mornas e vilarejo charmoso.', noite: 'Degustação de frutos do mar em Maceió.' },
            { dia: 'Dia 06', titulo: 'Caiaque & Bem-estar', manha: 'Caiaque transparente ao amanhecer em Ponta Verde.', tarde: 'Descanso no hotel ou spa frente ao mar.', noite: 'Feirinha de Pajuçara e jantar regional.' },
            { dia: 'Dia 07', titulo: 'Despedida à Beira-Mar', manha: 'Último mergulho na orla urbana e fotos nos marcos turísticos.', tarde: 'Almoço típico na Massagueira.', noite: 'Retorno com lembranças de Alagoas.' }
        ]
    },
    familia: {
        titulo: 'Roteiro em Família',
        subtitulo: 'Águas rasas e calmas, passeios seguros, estrutura completa e diversão para todas as idades.',
        dias: [
            { dia: 'Dia 01', titulo: 'Mar Calmo de Pajuçara', manha: 'Jangada até as piscinas naturais rasas de Pajuçara.', tarde: 'Almoço pé na areia com estrutura de praia em Ponta Verde.', noite: 'Passeio pelo Pavilhão do Artesanato.' },
            { dia: 'Dia 02', titulo: 'Ciclovia & Orla Urbana', manha: 'Aluguel de bicicletas familiares na orla fechada.', tarde: 'Banho de mar em Jatiúca e água de coco no calçadão.', noite: 'Pizzaria ou restaurante regional na Jatiúca.' },
            { dia: 'Dia 03', titulo: 'Passeio das 9 Ilhas', manha: 'Visita ao Mirante de São Gonçalo e Jaraguá.', tarde: 'Passeio de catamarã pelas 9 Ilhas na Lagoa Mundaú.', noite: 'Jantar leve próximo ao hotel.' },
            { dia: 'Dia 04', titulo: 'Praia do Francês', manha: 'Bate-volta à Praia do Francês (lado protegido por recifes).', tarde: 'Almoço com frutos do mar e descanso na areia.', noite: 'Sorveteria artesanal na Ponta Verde.' },
            { dia: 'Dia 05', titulo: 'Ipioca & Natureza', manha: 'Dia de praia em Ipioca com espaço amplo para crianças.', tarde: 'Recreação e piscinas naturais na maré baixa.', noite: 'Noite de tapiocas na orla.' },
            { dia: 'Dia 06', titulo: 'Lagoa & Gastronomia', manha: 'Manhã livre na piscina do resort ou praia.', tarde: 'Almoço tradicional na Massagueira.', noite: 'Caminhada noturna pela orla iluminada.' },
            { dia: 'Dia 07', titulo: 'Lembranças de Maceió', manha: 'Compras finais de artesanato e mergulho de despedida.', tarde: 'Organização da bagagem e almoço.', noite: 'Encerramento da viagem.' }
        ]
    },
    aventureiro: {
        titulo: 'Roteiro Aventura & Descobertas',
        subtitulo: 'Mergulho, trilhas costeiras, buggy nas falésias, stand-up paddle e praias preservadas.',
        dias: [
            { dia: 'Dia 01', titulo: 'Esportes Náuticos na Orla', manha: 'Caiaque transparente ou SUP ao nascer do sol em Ponta Verde.', tarde: 'Mergulho de batismo com cilindro nos recifes.', noite: 'Bares descontraídos em Jatiúca.' },
            { dia: 'Dia 02', titulo: 'Expedição Carro Quebrado', manha: 'Travessia rumo ao litoral norte até a Praia de Carro Quebrado.', tarde: 'Passeio de buggy pelas falésias multicoloridas.', noite: 'Retorno e gastronomia regional.' },
            { dia: 'Dia 03', titulo: 'Lagoa Mundaú & Pontal', manha: 'Exploração fotográfica pelo bairro histórico de Jaraguá.', tarde: 'Expedição de barco pelos canais da Lagoa Mundaú.', noite: 'Petiscos lacustres no Pontal da Barra.' },
            { dia: 'Dia 04', titulo: 'Falésias do Gunga', manha: 'Bate-volta ao Gunga com passeio de buggy ou quadriciclo.', tarde: 'Banho na Lagoa do Roteiro.', noite: 'Noite livre em Maceió.' },
            { dia: 'Dia 05', titulo: 'Maragogi & Galés', manha: 'Saída cedo para Maragogi e mergulho nas Galés.', tarde: 'Exploração das praias de Antunes e Barra Grande.', noite: 'Retorno para Maceió.' },
            { dia: 'Dia 06', titulo: 'Surf & Praias Selvagens', manha: 'Ondas na Praia de Cruz das Almas ou Pratagy.', tarde: 'Trilha leve e mirantes naturais do litoral norte.', noite: 'Jantar energético na orla.' },
            { dia: 'Dia 07', titulo: 'Último Mergulho', manha: 'Remada matinal em Pajuçara e café regional.', tarde: 'Check-out e visitas rápidas.', noite: 'Fim da expedição.' }
        ]
    }
};

const MAPA_PONTOS = [
    { id: 'map-ipioca', nome: 'Praia de Ipioca', categoria: 'praia', catLabel: 'Praia', top: '18%', left: '72%', bairro: 'Litoral Norte (20 km)', descricao: 'Faixa extensa de areia branca, coqueirais e águas cristalinas no norte de Maceió.' },
    { id: 'map-cruz', nome: 'Praia de Cruz das Almas', categoria: 'praia', catLabel: 'Praia', top: '38%', left: '64%', bairro: 'Cruz das Almas', descricao: 'Praia de ondas marcantes, visual aberto e fácil acesso pela avenida litorânea.' },
    { id: 'map-jatiuca', nome: 'Corredor Gastronômico Jatiúca', categoria: 'restaurante', catLabel: 'Restaurante', top: '47%', left: '54%', bairro: 'Jatiúca', descricao: 'Principal polo de restaurantes autorais, frutos do mar e vida noturna da cidade.' },
    { id: 'map-ponta-verde', nome: 'Praia de Ponta Verde', categoria: 'praia', catLabel: 'Praia', top: '56%', left: '61%', bairro: 'Ponta Verde', descricao: 'Mar calmo e verde-esmeralda com ciclovia, farol e quiosques estruturados.' },
    { id: 'map-hotel-orla', nome: 'Hotéis & Resorts da Orla', categoria: 'hospedagem', catLabel: 'Hospedagem', top: '53%', left: '47%', bairro: 'Ponta Verde / Pajuçara', descricao: 'Concentração de hotéis frente-mar com acesso imediato às piscinas naturais.' },
    { id: 'map-pajucara', nome: 'Piscinas Naturais de Pajuçara', categoria: 'atracao', catLabel: 'Atração', top: '65%', left: '67%', bairro: 'Pajuçara', descricao: 'Saída oficial das jangadas para os bancos de corais a 2 km da costa.' },
    { id: 'map-mirante', nome: 'Mirante de São Gonçalo & Jaraguá', categoria: 'atracao', catLabel: 'Atração', top: '69%', left: '43%', bairro: 'Farol / Jaraguá', descricao: 'Mirante panorâmico da baía e bairro histórico com museus e arquitetura colonial.' },
    { id: 'map-pontal', nome: 'Pontal da Barra & Lagoa Mundaú', categoria: 'restaurante', catLabel: 'Cultura & Sabores', top: '83%', left: '34%', bairro: 'Pontal da Barra', descricao: 'Polo das rendeiras do bordado Filé, passeio das 9 Ilhas e bares à beira da lagoa.' }
];


// ==========================================
// 2. ESTADO DA APLICAÇÃO
// ==========================================

let estado = {
    busca: '',
    filtroLugar: 'todos',
    filtroExp: 'todas',
    abaCultura: 'gastronomia',
    roteiroDias: 1,
    roteiroPerfil: 'casal',
    filtroMapa: 'todos',
    pontoMapaAtivo: 'map-ponta-verde',
    salvos: JSON.parse(localStorage.getItem('maceio_roteiro_salvo') || '[]')
};


// ==========================================
// 3. RENDERIZAÇÃO DOS MÓDULOS
// ==========================================

function renderizarLugares() {
    const grid = document.getElementById('placesGrid');
    const empty = document.getElementById('placesEmpty');
    const termo = estado.busca.toLowerCase().trim();

    const filtrados = LUGARES_DATA.filter(item => {
        const bateCategoria = estado.filtroLugar === 'todos' || item.categoria === estado.filtroLugar;
        const bateBusca = !termo ||
            item.nome.toLowerCase().includes(termo) ||
            item.resumo.toLowerCase().includes(termo) ||
            item.regiao.toLowerCase().includes(termo);
        return bateCategoria && bateBusca;
    });

    if (filtrados.length === 0) {
        grid.innerHTML = '';
        empty.classList.remove('d-none');
        return;
    }

    empty.classList.add('d-none');
    grid.innerHTML = filtrados.map(lugar => {
        const estaSalvo = estado.salvos.some(s => s.id === lugar.id);
        return `
            <div class="col-lg-4 col-md-6">
                <article class="place-card">
                    <div class="place-card-img">
                        <img src="${lugar.imagem}" alt="${lugar.nome}" loading="lazy">
                        <span class="place-badge">${lugar.categoriaLabel}</span>
                        <button type="button" class="place-bookmark-btn ${estaSalvo ? 'saved' : ''}"
                            onclick="alternarSalvo('${lugar.id}', '${lugar.nome}', '${lugar.categoriaLabel}')"
                            aria-label="Salvar ${lugar.nome} no roteiro">
                            <i class="fa-${estaSalvo ? 'solid' : 'regular'} fa-bookmark"></i>
                        </button>
                    </div>
                    <div class="place-card-body">
                        <span class="place-zone">${lugar.regiao}</span>
                        <h3>${lugar.nome}</h3>
                        <p>${lugar.resumo}</p>
                        <div class="place-meta-footer">
                            <span class="place-time"><i class="fa-regular fa-clock"></i> ${lugar.melhorHorario}</span>
                            <button type="button" class="btn-card-detail" onclick="abrirModalLugar('${lugar.id}')">
                                Ver detalhes <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        `;
    }).join('');
}

function renderizarExperiencias() {
    const grid = document.getElementById('experiencesGrid');
    const termo = estado.busca.toLowerCase().trim();

    const filtradas = EXPERIENCIAS_DATA.filter(exp => {
        const bateTipo = estado.filtroExp === 'todas' || exp.tipo === estado.filtroExp;
        const bateBusca = !termo ||
            exp.titulo.toLowerCase().includes(termo) ||
            exp.resumo.toLowerCase().includes(termo);
        return bateTipo && bateBusca;
    });

    grid.innerHTML = filtradas.map(exp => {
        const estaSalvo = estado.salvos.some(s => s.id === exp.id);
        return `
            <div class="col-lg-4 col-md-6">
                <article class="exp-card">
                    <div class="exp-top">
                        <div class="exp-icon"><i class="fa-solid ${exp.icone}"></i></div>
                        <span class="exp-duration-tag">${exp.duracao}</span>
                    </div>
                    <span class="exp-category-label">${exp.tipoLabel}</span>
                    <h3>${exp.titulo}</h3>
                    <p>${exp.resumo}</p>
                    <ul class="exp-highlights">
                        ${exp.destaques.map(d => `<li><i class="fa-solid fa-check"></i> ${d}</li>`).join('')}
                    </ul>
                    <div class="exp-actions">
                        <button type="button" class="btn-card-detail"
                            onclick="alternarSalvo('${exp.id}', '${exp.titulo}', 'Experiência • ${exp.tipoLabel}')">
                            <i class="fa-${estaSalvo ? 'solid' : 'regular'} fa-bookmark"></i>
                            ${estaSalvo ? 'Salvo no roteiro' : 'Salvar no roteiro'}
                        </button>
                        <a href="#roteiros" class="section-link">Ver roteiros <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </article>
            </div>
        `;
    }).join('');
}

function renderizarCultura() {
    const container = document.getElementById('cultureContent');
    const lista = CULTURA_DATA[estado.abaCultura] || [];

    container.innerHTML = `
        <div class="row g-4">
            ${lista.map(item => `
                <div class="col-lg-4 col-md-6">
                    <article class="culture-grid-card">
                        <img src="${item.imagem}" alt="${item.titulo}" loading="lazy">
                        <div class="culture-card-body">
                            <span class="culture-tag">${item.tag}</span>
                            <h3>${item.titulo}</h3>
                            <p>${item.descricao}</p>
                            <div class="culture-tip">
                                <i class="fa-solid fa-lightbulb text-primary-custom me-1"></i> ${item.dica}
                            </div>
                        </div>
                    </article>
                </div>
            `).join('')}
        </div>
    `;
}

function renderizarRoteiro() {
    const board = document.getElementById('itineraryBoard');
    const dadosPerfil = ROTEIROS_BASE[estado.roteiroPerfil];
    const diasExibidos = dadosPerfil.dias.slice(0, estado.roteiroDias);

    board.innerHTML = `
        <div class="itinerary-summary-header">
            <div>
                <span class="section-eyebrow">${estado.roteiroDias} ${estado.roteiroDias === 1 ? 'DIA' : 'DIAS'} • PERFIL ${estado.roteiroPerfil.toUpperCase()}</span>
                <h3>${dadosPerfil.titulo}</h3>
                <p class="text-muted small mb-0 mt-1">${dadosPerfil.subtitulo}</p>
            </div>
            <button type="button" class="btn-primary-custom border-0" onclick="salvarRoteiroCompleto()">
                <i class="fa-solid fa-bookmark"></i> Salvar este roteiro
            </button>
        </div>

        <div class="row g-3">
            ${diasExibidos.map(d => `
                <div class="${estado.roteiroDias === 1 ? 'col-12' : 'col-lg-4 col-md-6'}">
                    <div class="day-card">
                        <span class="day-badge">${d.dia}</span>
                        <h4>${d.titulo}</h4>
                        <ul class="day-periods">
                            <li><strong>Manhã</strong> ${d.manha}</li>
                            <li><strong>Tarde</strong> ${d.tarde}</li>
                            <li><strong>Noite</strong> ${d.noite}</li>
                        </ul>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderizarMapa() {
    const listContainer = document.getElementById('mapLocationsList');
    const activeCard = document.getElementById('mapActiveCard');
    const countLabel = document.getElementById('mapPointsCount');
    const googleMapFrame = document.getElementById('googleMapFrame');

    const filtrados = MAPA_PONTOS.filter(p =>
        estado.filtroMapa === 'todos' || p.categoria === estado.filtroMapa
    );

    if (!filtrados.some(p => p.id === estado.pontoMapaAtivo) && filtrados.length > 0) {
        estado.pontoMapaAtivo = filtrados[0].id;
    }

    countLabel.textContent = `${filtrados.length} ${filtrados.length === 1 ? 'local' : 'locais'}`;

    listContainer.innerHTML = filtrados.map(p => `
        <button type="button" class="map-list-item ${p.id === estado.pontoMapaAtivo ? 'active' : ''}"
            onclick="selecionarPontoMapa('${p.id}')">
            <span class="map-list-cat">${p.catLabel} • ${p.bairro}</span>
            <h4>${p.nome}</h4>
            <p>${p.descricao}</p>
        </button>
    `).join('');

    const selecionado = MAPA_PONTOS.find(p => p.id === estado.pontoMapaAtivo) || filtrados[0];
    if (selecionado) {
        const localizacao = `${selecionado.nome}, ${selecionado.bairro}, Maceió, Alagoas, Brasil`;
        googleMapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(localizacao)}&output=embed`;

        const estaSalvo = estado.salvos.some(s => s.id === selecionado.id);
        activeCard.innerHTML = `
            <div>
                <span class="section-eyebrow">${selecionado.catLabel} • ${selecionado.bairro}</span>
                <h4>${selecionado.nome}</h4>
                <p>${selecionado.descricao}</p>
            </div>
            <div class="d-flex gap-2 flex-wrap">
                <button type="button" class="btn-primary-custom border-0"
                    onclick="alternarSalvo('${selecionado.id}', '${selecionado.nome}', 'Mapa • ${selecionado.catLabel}')">
                    <i class="fa-${estaSalvo ? 'solid' : 'regular'} fa-bookmark"></i>
                    ${estaSalvo ? 'Salvo no Roteiro' : 'Adicionar ao Roteiro'}
                </button>
            </div>
        `;
    }
}


// ==========================================
// 4. INTERAÇÕES: MODAL, MAPA E ROTEIRO SALVO
// ==========================================

function abrirModalLugar(id) {
    const lugar = LUGARES_DATA.find(l => l.id === id);
    if (!lugar) return;

    document.getElementById('modalHeroImg').style.backgroundImage = `url('${lugar.imagem}')`;
    document.getElementById('modalCategoryBadge').textContent = lugar.categoriaLabel;
    document.getElementById('modalSubtitle').textContent = lugar.regiao;
    document.getElementById('detailModalTitle').textContent = lugar.nome;
    document.getElementById('modalRating').innerHTML = `<i class="fa-solid fa-star"></i> ${lugar.nota}`;
    document.getElementById('modalDescription').textContent = lugar.descricao;

    document.getElementById('modalSpecsGrid').innerHTML = `
        <div class="col-md-6">
            <div class="spec-box">
                <small>Melhor Horário</small>
                <strong>${lugar.melhorHorario}</strong>
            </div>
        </div>
        <div class="col-md-6">
            <div class="spec-box">
                <small>Infraestrutura</small>
                <strong>${lugar.estrutura}</strong>
            </div>
        </div>
    `;

    const jumpBtn = document.getElementById('modalMapJumpBtn');
    jumpBtn.onclick = function () {
        estado.filtroMapa = 'todos';
        estado.pontoMapaAtivo = lugar.mapId;
        renderizarMapa();
    };

    const saveBtn = document.getElementById('modalSaveBtn');
    saveBtn.onclick = function () {
        alternarSalvo(lugar.id, lugar.nome, lugar.categoriaLabel);
    };

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('detailModal'));
    modal.show();
}

function selecionarPontoMapa(id) {
    estado.pontoMapaAtivo = id;
    renderizarMapa();
}

function alternarSalvo(id, titulo, categoria) {
    const index = estado.salvos.findIndex(item => item.id === id);
    if (index > -1) {
        estado.salvos.splice(index, 1);
    } else {
        estado.salvos.push({ id, titulo, categoria });
    }
    persistirSalvos();
}

function salvarRoteiroCompleto() {
    const id = `roteiro-${estado.roteiroPerfil}-${estado.roteiroDias}d`;
    const titulo = `Roteiro ${estado.roteiroDias} ${estado.roteiroDias === 1 ? 'Dia' : 'Dias'} (${estado.roteiroPerfil})`;
    if (!estado.salvos.some(item => item.id === id)) {
        estado.salvos.push({ id, titulo, categoria: 'Roteiro Sugerido' });
        persistirSalvos();
    }
    const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('offcanvasRoteiro'));
    offcanvas.show();
}

function persistirSalvos() {
    localStorage.setItem('maceio_roteiro_salvo', JSON.stringify(estado.salvos));
    atualizarPainelSalvos();
    renderizarLugares();
    renderizarExperiencias();
    renderizarMapa();
}

function atualizarPainelSalvos() {
    const badge = document.getElementById('savedCount');
    const lista = document.getElementById('savedItemsList');

    badge.textContent = estado.salvos.length;

    if (estado.salvos.length === 0) {
        lista.innerHTML = `
            <div class="text-center py-5 text-muted">
                <i class="fa-regular fa-bookmark fs-2 mb-2 text-primary-custom"></i>
                <p class="small mb-0">Seu roteiro ainda está vazio.<br>Clique no ícone de salvar nos cards para montar sua lista.</p>
            </div>
        `;
        return;
    }

    lista.innerHTML = estado.salvos.map(item => `
        <div class="saved-item-card">
            <div>
                <span class="place-zone">${item.categoria}</span>
                <h6>${item.titulo}</h6>
            </div>
            <button type="button" class="btn btn-sm text-danger" onclick="alternarSalvo('${item.id}', '', '')" aria-label="Remover item">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>
    `).join('');
}


// ==========================================
// 5. EVENTOS DE FILTRO, BUSCA E NAVEGAÇÃO
// ==========================================

document.addEventListener('DOMContentLoaded', function () {
    // Renderização inicial de todos os 5 módulos
    renderizarLugares();
    renderizarExperiencias();
    renderizarCultura();
    renderizarRoteiro();
    renderizarMapa();
    atualizarPainelSalvos();

    // Busca Global
    const searchInput = document.getElementById('globalSearchInput');
    const clearBtn = document.getElementById('clearSearchBtn');

    searchInput.addEventListener('input', function () {
        estado.busca = this.value;
        clearBtn.classList.toggle('d-none', !this.value);
        renderizarLugares();
        renderizarExperiencias();
    });

    clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        estado.busca = '';
        clearBtn.classList.add('d-none');
        renderizarLugares();
        renderizarExperiencias();
    });

    // Filtros Módulo 01 - Lugares
    document.querySelectorAll('#placesFilterGroup .filter-pill').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('#placesFilterGroup .filter-pill').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            estado.filtroLugar = this.dataset.filter;
            renderizarLugares();
        });
    });

    // Filtros Módulo 02 - Experiências
    document.querySelectorAll('#expFilterGroup .filter-pill').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('#expFilterGroup .filter-pill').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            estado.filtroExp = this.dataset.expFilter;
            renderizarExperiencias();
        });
    });

    // Abas Módulo 03 - Cultura & Gastronomia
    document.querySelectorAll('#cultureTabs .filter-pill').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('#cultureTabs .filter-pill').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            estado.abaCultura = this.dataset.cultureTab;
            renderizarCultura();
        });
    });

    // Controles Módulo 04 - Roteiros (Duração e Perfil)
    document.querySelectorAll('.duration-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.duration-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            estado.roteiroDias = Number(this.dataset.days);
            renderizarRoteiro();
        });
    });

    document.querySelectorAll('.profile-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.profile-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            estado.roteiroPerfil = this.dataset.profile;
            renderizarRoteiro();
        });
    });

    // Filtros Módulo 05 - Mapa
    document.querySelectorAll('#mapFilterGroup .filter-pill').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('#mapFilterGroup .filter-pill').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            estado.filtroMapa = this.dataset.mapCat;
            renderizarMapa();
        });
    });

    // Ações do Offcanvas Meu Roteiro
    document.getElementById('clearSavedListBtn').addEventListener('click', function () {
        estado.salvos = [];
        persistirSalvos();
    });

    document.getElementById('copySavedListBtn').addEventListener('click', function () {
        if (estado.salvos.length === 0) return;
        const texto = 'Meu Roteiro em Maceió:\n' + estado.salvos.map((s, i) => `${i + 1}. ${s.titulo} (${s.categoria})`).join('\n');
        navigator.clipboard.writeText(texto);
        this.innerHTML = '<i class="fa-solid fa-check"></i> Copiado!';
        setTimeout(() => {
            this.innerHTML = '<i class="fa-regular fa-copy"></i> Copiar Roteiro';
        }, 2000);
    });

    // Voltar ao topo e ano no rodapé
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function () {
        backToTop.classList.toggle('show', window.scrollY > 400);
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('currentYear').textContent = new Date().getFullYear();
});

