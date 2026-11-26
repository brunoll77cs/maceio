const praias = {
    'ponta-verde': {
        nome: 'Ponta Verde',
        categoria: 'PRAIA URBANA · MACEIÓ, ALAGOAS',
        resumo: 'Uma orla marcante da capital, com coqueiros, calçadão e mar que muda de cor conforme a luz e a maré.',
        imagem: 'assets/praias/ponta-verde.jpg',
        alt: 'Faixa de areia e mar da Praia de Ponta Verde, em Maceió',
        vizinhanca: 'Bairro de Ponta Verde',
        destaque: 'Orla urbana e coqueiral',
        perfil: 'Passeio à beira-mar',
        historia: 'Ponta Verde é um dos trechos mais conhecidos da orla de Maceió. A paisagem formada pelo mar, pelos coqueiros e pelo farol tornou-se parte da imagem cotidiana e turística da cidade.',
        contexto: 'A praia está integrada a uma área urbana com calçadão, ciclovia e serviços. As condições para banho e a faixa de areia variam com a maré; consulte as orientações locais no dia da visita.',
        dica: 'Aproveite a orla no começo da manhã ou no fim da tarde e verifique a tábua de marés se pretende caminhar por trechos de recife.',
        mapa: 'Praia de Ponta Verde, Maceió, Alagoas',
        credito: 'Daniel Alves — domínio público',
        fonteImagem: 'https://commons.wikimedia.org/wiki/File:Praia_de_Ponta_Verde,_Macei%C3%B3,_Brazil_(51379676131).jpg'
    },
    pajucara: {
        nome: 'Pajuçara',
        categoria: 'JANGADAS E PISCINAS NATURAIS · MACEIÓ, ALAGOAS',
        resumo: 'Conheça uma das praias mais tradicionais de Maceió e a paisagem dos passeios de jangada até as piscinas naturais.',
        imagem: 'assets/praias/pajucara.jpg',
        alt: 'Orla de Pajuçara com coqueiros, calçadão e mar ao fundo',
        vizinhanca: 'Bairro de Pajuçara',
        destaque: 'Jangadas e piscinas naturais',
        perfil: 'Passeios e orla urbana',
        historia: 'A relação de Pajuçara com o mar aparece tanto no cotidiano da orla quanto nos passeios tradicionais de jangada. As embarcações levam visitantes até áreas de recifes quando as condições da maré permitem.',
        contexto: 'Os passeios às piscinas naturais dependem da tábua de marés, do tempo e das regras de operação locais. Confirme horários, valores e condições diretamente com operadores autorizados antes de embarcar.',
        dica: 'Confira a tábua de marés antes de programar o passeio e respeite os recifes: não pise nem retire organismos marinhos.',
        mapa: 'Praia de Pajuçara, Maceió, Alagoas',
        credito: 'Marinelson Almeida — CC BY 2.0',
        fonteImagem: 'https://commons.wikimedia.org/wiki/File:Paju%C3%A7ara_em_Macei%C3%B3._(5700883183).jpg'
    },
    ipioca: {
        nome: 'Ipioca',
        categoria: 'LITORAL NORTE · MACEIÓ, ALAGOAS',
        resumo: 'Um cenário de mar aberto, areia extensa e coqueirais no litoral norte de Maceió.',
        imagem: 'assets/praias/ipioca.jpg',
        alt: 'Praia de Ipioca com coqueirais ao longo da faixa de areia',
        vizinhanca: 'Litoral norte de Maceió',
        destaque: 'Coqueirais e faixa de areia',
        perfil: 'Natureza e descanso',
        historia: 'Ipioca integra a faixa costeira ao norte da área urbana central de Maceió. A paisagem de coqueirais e mar aberto é uma das marcas reconhecíveis deste trecho do litoral.',
        contexto: 'A praia reúne áreas com diferentes estruturas de apoio e trechos mais tranquilos. Como as condições do mar podem variar ao longo da costa, observe a sinalização e procure informações locais antes de entrar na água.',
        dica: 'Planeje o deslocamento com antecedência e confirme os serviços disponíveis no trecho da praia que pretende visitar.',
        mapa: 'Praia de Ipioca, Maceió, Alagoas',
        credito: 'MTur Destinos — domínio público',
        fonteImagem: 'https://commons.wikimedia.org/wiki/File:Marco_Ankosqui_Praia_Ipioca_Maceio-AL_(41609477621).jpg'
    },
    'cruz-das-almas': {
        nome: 'Cruz das Almas',
        categoria: 'ORLA NORTE · MACEIÓ, ALAGOAS',
        resumo: 'Uma praia de mar aberto e visual amplo, junto a uma das áreas urbanas da orla norte da capital.',
        imagem: 'assets/praias/cruz-das-almas.jpg',
        alt: 'Orla de Cruz das Almas com coqueiros, calçadão e mar aberto',
        vizinhanca: 'Bairro de Cruz das Almas',
        destaque: 'Mar aberto e orla extensa',
        perfil: 'Paisagem costeira urbana',
        historia: 'A praia e o bairro compartilham o nome Cruz das Almas. A região faz parte da expansão da orla urbana de Maceió. Como a origem histórica do nome não está documentada de forma consistente nas fontes consultadas, o portal não apresenta versões ou lendas como fatos.',
        contexto: 'O mar pode apresentar ondas e correntes mais fortes do que em enseadas protegidas. Observe a sinalização, procure áreas com orientação de salva-vidas e siga as recomendações locais.',
        dica: 'Antes de entrar no mar, verifique as condições e a sinalização da praia; prefira os trechos indicados para banho.',
        mapa: 'Praia de Cruz das Almas, Maceió, Alagoas',
        credito: 'Daniel Alves — domínio público',
        fonteImagem: 'https://commons.wikimedia.org/wiki/File:Praia_de_Cruz_das_Almas,_Macei%C3%B3_(51386956519).jpg'
    }
};

function definirTexto(id, texto) {
    const elemento = document.getElementById(id);
    if (!elemento) {
        throw new Error(`Elemento obrigatório não encontrado: #${id}`);
    }
    elemento.textContent = texto;
}

function criarLinkGoogleMaps(texto, tipo) {
    const parametros = new URLSearchParams({
        api: '1',
        query: [tipo, texto].filter(Boolean).join(' ')
    });
    return `https://www.google.com/maps/search/?${parametros.toString()}`;
}

function renderizarPraia(praia, slug) {
    document.title = `${praia.nome} | Praias de Maceió`;
    definirTexto('beach-category', praia.categoria);
    definirTexto('beach-title', praia.nome);
    definirTexto('beach-summary', praia.resumo);
    definirTexto('beach-neighborhood', praia.vizinhanca);
    definirTexto('beach-highlight', praia.destaque);
    definirTexto('beach-profile', praia.perfil);
    definirTexto('story-title', `A identidade de ${praia.nome}`);
    definirTexto('beach-story', praia.historia);
    definirTexto('beach-context', praia.contexto);
    definirTexto('visit-tip', praia.dica);

    const imagem = document.getElementById('beach-image');
    imagem.src = praia.imagem;
    imagem.alt = praia.alt;

    const mapaUrl = criarLinkGoogleMaps(praia.mapa, '');
    const mapas = document.getElementById('maps-link');
    mapas.href = mapaUrl;
    mapas.setAttribute('aria-label', `Ver localização de ${praia.nome} no Google Maps`);

    const avaliacoes = document.getElementById('reviews-link');
    avaliacoes.href = criarLinkGoogleMaps(praia.mapa, 'avaliações');
    avaliacoes.setAttribute('aria-label', `Ver avaliações de visitantes sobre ${praia.nome} no Google Maps`);

    const credito = document.getElementById('photo-credit');
    credito.href = praia.fonteImagem;
    credito.textContent = `Foto: ${praia.credito} · Wikimedia Commons`;

    renderizarPraiasRelacionadas(slug);
}

function renderizarPraiasRelacionadas(slugAtual) {
    const lista = document.getElementById('related-beaches');
    const praiasRelacionadas = Object.entries(praias).filter(([slug]) => slug !== slugAtual);

    praiasRelacionadas.forEach(([slug, praia]) => {
        const link = document.createElement('a');
        link.className = 'beach-related-card';
        link.href = `praia.html?lugar=${encodeURIComponent(slug)}`;
        link.style.backgroundImage = `url("${praia.imagem}")`;
        link.setAttribute('aria-label', `Conheça a Praia de ${praia.nome}`);

        const nome = document.createElement('span');
        nome.textContent = praia.nome;
        link.append(nome);
        lista.append(link);
    });
}

function mostrarPraiaNaoEncontrada() {
    document.title = 'Praia não encontrada | Portal Turístico de Maceió';
    const conteudo = document.getElementById('conteudo');
    conteudo.replaceChildren();

    const mensagem = document.createElement('section');
    mensagem.className = 'beach-not-found';

    const titulo = document.createElement('h1');
    titulo.textContent = 'Praia não encontrada';

    const descricao = document.createElement('p');
    descricao.textContent = 'O destino solicitado não está disponível. Volte ao portal para escolher uma das praias de Maceió.';

    const link = document.createElement('a');
    link.href = 'index.html#praias';
    link.textContent = 'Ver praias disponíveis';

    mensagem.append(titulo, descricao, link);
    conteudo.append(mensagem);
}

const lugarSelecionado = new URLSearchParams(window.location.search).get('lugar');
const praiaSelecionada = lugarSelecionado ? praias[lugarSelecionado] : null;

if (praiaSelecionada) {
    renderizarPraia(praiaSelecionada, lugarSelecionado);
} else {
    mostrarPraiaNaoEncontrada();
}
