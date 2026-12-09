// Banco de imagens dos 8 projetos da galeria principal (organizado por dispositivo)
const imagePacks = [
    [
        { caminho: "maquetes_pro/1_summit_tower/1_u4cq1n", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/1_summit_tower/2_ybybxw", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/1_summit_tower/3_rw4iwo", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/1_summit_tower/4_hteg1b", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/1_summit_tower/5_ullhlm", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/1_summit_tower/6_wmwzum", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/1_summit_tower/7_u5idpc", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/1_summit_tower/8_hh9g9n", larguras: [480, 900, 1440], largura: 1440, altura: 2165 }
    ],
    [
        { caminho: "maquetes_pro/2_horto_residence/1_lnvlmj", larguras: [480, 900, 1440], largura: 1440, altura: 2166 },
        { caminho: "maquetes_pro/2_horto_residence/2_xa9xfk", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/2_horto_residence/3_yhocbd", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/2_horto_residence/4_upwgqi", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/2_horto_residence/5_iiqd2p", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/2_horto_residence/6_h2uctn", larguras: [480, 900, 1440], largura: 1440, altura: 958 }
    ],
    [
        { caminho: "maquetes_pro/3_ferraz_junqueira/1_wr15cl", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/3_ferraz_junqueira/2_yamcsz", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/3_ferraz_junqueira/3_p0zpaz", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/3_ferraz_junqueira/4_iumtb4", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/3_ferraz_junqueira/5_god0tk", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/3_ferraz_junqueira/6_mynidi", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/3_ferraz_junqueira/7_flztp7", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/3_ferraz_junqueira/8_uoftka", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/3_ferraz_junqueira/9_acnkfx", larguras: [480, 900, 1440], largura: 1440, altura: 2165 }
    ],
    [
        { caminho: "maquetes_pro/4_soul_ipanema/1_w0gyhm", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/4_soul_ipanema/2_ijnfu9", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/4_soul_ipanema/3_wwtood", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/4_soul_ipanema/4_uhnrha", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/4_soul_ipanema/5_qjyold", larguras: [480, 900, 1440], largura: 1440, altura: 2165 }
    ],
    [
        { caminho: "maquetes_pro/5_privillege/1_ennokx", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/5_privillege/2_jxrvvq", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/5_privillege/3_bxpqc7", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/5_privillege/4_scdafg", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/5_privillege/5_hmdnnj", larguras: [480, 900, 1440], largura: 1440, altura: 958 }
    ],
    [
        { caminho: "maquetes_pro/6_serena_tucuruvi/1_jpyqym", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/6_serena_tucuruvi/2_ct6uvc", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/6_serena_tucuruvi/3_nqi0sc", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
        { caminho: "maquetes_pro/6_serena_tucuruvi/4_gfphv4", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/6_serena_tucuruvi/5_zanrt6", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/6_serena_tucuruvi/6_krftwk", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/6_serena_tucuruvi/7_epuaec", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
        { caminho: "maquetes_pro/6_serena_tucuruvi/8_trhbip", larguras: [480, 900, 1440], largura: 1440, altura: 2165 }
    ],
    // Centro Alimentício Maricá e Studio Alfa foram movidos para os pacotes de Maquetes Profissionais.
    [
        { caminho: "maquetes_pro/9_museu_da_justica/1_dsc0141", larguras: [480, 900, 1440], largura: 1440, altura: 957 },
        { caminho: "maquetes_pro/9_museu_da_justica/2_dsc0108", larguras: [480, 900, 1440], largura: 1440, altura: 957 },
        { caminho: "maquetes_pro/9_museu_da_justica/3_dsc0132", larguras: [480, 900, 1440], largura: 1440, altura: 957 },
        { caminho: "maquetes_pro/9_museu_da_justica/4_dsc0106", larguras: [480, 900, 1440], largura: 1440, altura: 957 },
        { caminho: "maquetes_pro/9_museu_da_justica/5_dsc0122", larguras: [480, 900, 1440], largura: 1440, altura: 2166 },
        { caminho: "maquetes_pro/9_museu_da_justica/6_dsc0128", larguras: [480, 900, 1440], largura: 1440, altura: 957 },
        { caminho: "maquetes_pro/9_museu_da_justica/7_dsc0112", larguras: [480, 900, 1440], largura: 1440, altura: 957 },
        { caminho: "maquetes_pro/9_museu_da_justica/8_dsc0115", larguras: [480, 900, 1440], largura: 1440, altura: 957 }
    ],
    [
        { caminho: "maquetes_pro/10_life_440/1_dsc0030", larguras: [480, 900, 1440], largura: 1440, altura: 2166 },
        { caminho: "maquetes_pro/10_life_440/2_dsc0005", larguras: [480, 900, 1440], largura: 1440, altura: 957 },
        { caminho: "maquetes_pro/10_life_440/3_dsc0039", larguras: [480, 900, 1440], largura: 1440, altura: 2166 },
        { caminho: "maquetes_pro/10_life_440/4_dsc0009", larguras: [480, 900, 1440], largura: 1440, altura: 957 },
        { caminho: "maquetes_pro/10_life_440/5_dsc0035", larguras: [480, 900, 1440], largura: 1440, altura: 957 }
    ]
];

let pacoteAtual = [];
let indiceAtual = 0;
let pacoteMiniaturasAtual = null;

const modal = document.getElementById('galleryModal');
const modalPacotesPro = document.getElementById('modalPacotesPro');
const conteudoPacotesPro = document.getElementById('conteudoPacotesPro');
const gradePacotesPro = document.getElementById('gradePacotesPro');
const contadorPacotesPro = document.getElementById('contadorPacotesPro');
const areaImagemModal = document.getElementById('areaImagemModal');
const quadroImagemModal = document.getElementById('quadroImagemModal');
const imagemPrincipalModal = document.getElementById('mainModalImage');
const fonteAvifModal = document.getElementById('fonteAvifModal');
const fonteWebpModal = document.getElementById('fonteWebpModal');
const contadorModal = document.getElementById('modalCounter');
const containerMiniaturas = document.getElementById('thumbnailContainer');

let ignorarProximoCliqueModal = false;
let retornarParaPacotesPro = false;
let indicePacoteProAtivo = null;
let tituloPacoteAtual = '';
let pacotesProMontados = false;
let emTransicaoPacotePro = false;

/**
 * Monta os srcsets AVIF/WebP e caminhos de miniatura com base nas resoluções reais do arquivo.
 */
function montarFontesResponsivas(item) {
    if (typeof item === 'string') {
        return {
            srcsetAvif: '',
            srcsetWebp: '',
            fallbackWebp: item,
            miniaturaAvif: '',
            miniaturaWebp: item,
            largura: null,
            altura: null
        };
    }

    const larguras = item.larguras || [480, 900, 1440];
    let pastas;
    if (larguras.length === 3) {
        pastas = ['mobile', 'tablet', 'desktop'];
    } else if (larguras.length === 2) {
        pastas = ['mobile', 'desktop'];
    } else {
        pastas = ['desktop'];
    }

    const gerarSrcset = (extensao) =>
        larguras
            .map((largura, i) => `img/${pastas[i]}/${item.caminho}.${extensao} ${largura}w`)
            .join(', ');

    return {
        srcsetAvif: gerarSrcset('avif'),
        srcsetWebp: gerarSrcset('webp'),
        fallbackWebp: `img/desktop/${item.caminho}.webp`,
        miniaturaAvif: `img/miniaturas/${item.caminho}.avif`,
        miniaturaWebp: `img/miniaturas/${item.caminho}.webp`,
        largura: item.largura || null,
        altura: item.altura || null
    };
}

/**
 * Abre o modal de galeria com qualquer pacote de fotos fornecido.
 */
function abrirModalComPacote(pacote, opcoes = {}) {
    pacoteAtual = pacote;
    indiceAtual = 0;
    retornarParaPacotesPro = Boolean(opcoes.retornarParaPacotesPro);
    indicePacoteProAtivo = opcoes.indicePacotePro ?? null;
    tituloPacoteAtual = opcoes.tituloPacote || '';

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    history.pushState({ modalOpen: true }, '');
    atualizarConteudoModal();
}

function openModal(packIndex) {
    abrirModalComPacote(imagePacks[packIndex]);
}

function esconderElementosModal() {
    restaurarPosicaoQuadroModal(false);
    modal.classList.add('hidden');
    modal.classList.remove('flex');

    if (retornarParaPacotesPro && modalPacotesPro) {
        const indiceRetorno = indicePacoteProAtivo;
        retornarParaPacotesPro = false;
        tituloPacoteAtual = '';
        modalPacotesPro.classList.remove('hidden');
        modalPacotesPro.classList.add('flex');
        document.body.style.overflow = 'hidden';
        animarReagrupamentoPacotePro(indiceRetorno);
        return;
    }

    tituloPacoteAtual = '';
    indicePacoteProAtivo = null;
    document.body.style.overflow = '';
}

function closeModal() {
    if (history.state && history.state.modalOpen) {
        history.back();
    } else {
        esconderElementosModal();
    }
}

window.addEventListener('popstate', () => {
    if (!modal.classList.contains('hidden')) {
        esconderElementosModal();
    } else if (modalPacotesPro && !modalPacotesPro.classList.contains('hidden')) {
        esconderModalPacotesPro();
    }
});

document.addEventListener('keydown', (evento) => {
    if (!modal.classList.contains('hidden')) {
        if (evento.key === 'Escape') {
            closeModal();
        } else if (evento.key === 'ArrowRight') {
            nextImage();
        } else if (evento.key === 'ArrowLeft') {
            prevImage();
        }
        return;
    }

    if (modalPacotesPro && !modalPacotesPro.classList.contains('hidden') && evento.key === 'Escape') {
        fecharModalPacotesPro();
    }
});

modal.addEventListener('click', (evento) => {
    if (ignorarProximoCliqueModal) {
        ignorarProximoCliqueModal = false;
        return;
    }

    if (
        evento.target === modal ||
        evento.target.classList.contains('flex-1') ||
        evento.target.classList.contains('justify-between')
    ) {
        closeModal();
    }
});

/**
 * Verifica se o dispositivo prefere animações reduzidas.
 */
function prefereMovimentoReduzido() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Restaura a posição e a opacidade do quadro da foto principal do modal.
 */
function restaurarPosicaoQuadroModal(animar = true) {
    if (!quadroImagemModal) return;

    quadroImagemModal.style.transition = animar && !prefereMovimentoReduzido()
        ? 'transform 200ms ease-out, opacity 200ms ease-out'
        : 'none';
    quadroImagemModal.style.transform = '';
    quadroImagemModal.style.opacity = '';
}

/**
 * Anima a entrada lateral da nova foto após uma troca por deslize ou arraste.
 */
function animarEntradaFotoModal(deslocamentoInicial) {
    if (!quadroImagemModal || prefereMovimentoReduzido()) return;

    quadroImagemModal.style.transition = 'none';
    quadroImagemModal.style.transform = `translate3d(${deslocamentoInicial}px, 0, 0)`;
    quadroImagemModal.style.opacity = '0.35';
    void quadroImagemModal.offsetWidth;

    quadroImagemModal.style.transition = 'transform 220ms ease-out, opacity 220ms ease-out';
    quadroImagemModal.style.transform = 'translate3d(0, 0, 0)';
    quadroImagemModal.style.opacity = '1';
}

/**
 * Configura gestos horizontais por toque ou arraste de ponteiro na área da foto do modal.
 */
function configurarGestosModal() {
    if (!areaImagemModal || !quadroImagemModal) return;

    let ponteiroAtivoId = null;
    let inicioArrasteX = 0;
    let inicioArrasteY = 0;
    let inicioArrasteTempo = 0;
    let direcaoArraste = null;
    let deslocamentoArrasteX = 0;
    let temporizadorCliqueModal = null;

    const finalizarArrasteModal = (evento, cancelado) => {
        if (evento.pointerId !== ponteiroAtivoId) return;

        try {
            if (areaImagemModal.hasPointerCapture(evento.pointerId)) {
                areaImagemModal.releasePointerCapture(evento.pointerId);
            }
        } catch (_) {
            // Ignora caso o navegador já tenha liberado a captura do ponteiro
        }

        ponteiroAtivoId = null;

        if (direcaoArraste === 'horizontal') {
            ignorarProximoCliqueModal = true;
            if (temporizadorCliqueModal) {
                clearTimeout(temporizadorCliqueModal);
            }
            temporizadorCliqueModal = setTimeout(() => {
                ignorarProximoCliqueModal = false;
                temporizadorCliqueModal = null;
            }, 300);

            const limiarTroca = Math.min(80, Math.max(40, areaImagemModal.clientWidth * 0.14));
            const tempoDecorrido = performance.now() - inicioArrasteTempo;
            const atingiuTroca = !cancelado && (
                Math.abs(deslocamentoArrasteX) >= limiarTroca ||
                (Math.abs(deslocamentoArrasteX) >= 24 && tempoDecorrido < 220)
            );

            if (atingiuTroca) {
                if (deslocamentoArrasteX < 0) {
                    nextImage();
                    if (!modal.classList.contains('hidden')) {
                        animarEntradaFotoModal(36);
                    }
                } else {
                    prevImage();
                    if (!modal.classList.contains('hidden')) {
                        animarEntradaFotoModal(-36);
                    }
                }
            } else {
                restaurarPosicaoQuadroModal(true);
            }
        }

        direcaoArraste = null;
        deslocamentoArrasteX = 0;
    };

    areaImagemModal.addEventListener('pointerdown', (evento) => {
        if (
            modal.classList.contains('hidden') ||
            pacoteAtual.length <= 1 ||
            !evento.isPrimary ||
            evento.target.closest('button') ||
            (evento.pointerType === 'mouse' && evento.button !== 0)
        ) {
            return;
        }

        ponteiroAtivoId = evento.pointerId;
        inicioArrasteX = evento.clientX;
        inicioArrasteY = evento.clientY;
        inicioArrasteTempo = performance.now();
        direcaoArraste = null;
        deslocamentoArrasteX = 0;
    });

    areaImagemModal.addEventListener('pointermove', (evento) => {
        if (evento.pointerId !== ponteiroAtivoId) return;

        const deltaX = evento.clientX - inicioArrasteX;
        const deltaY = evento.clientY - inicioArrasteY;

        if (!direcaoArraste) {
            if (Math.abs(deltaX) < 8 && Math.abs(deltaY) < 8) return;

            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                direcaoArraste = 'horizontal';
                try {
                    areaImagemModal.setPointerCapture(evento.pointerId);
                } catch (_) {
                    // Ignora caso o ponteiro já não esteja ativo
                }
                quadroImagemModal.style.transition = 'none';
            } else {
                direcaoArraste = 'vertical';
                return;
            }
        }

        if (direcaoArraste === 'horizontal') {
            deslocamentoArrasteX = deltaX;
            if (!prefereMovimentoReduzido()) {
                quadroImagemModal.style.transform = `translate3d(${deltaX}px, 0, 0)`;
                quadroImagemModal.style.opacity = String(Math.max(0.45, 1 - Math.abs(deltaX) / 500));
            }
        }
    });

    areaImagemModal.addEventListener('pointerup', (evento) => finalizarArrasteModal(evento, false));
    areaImagemModal.addEventListener('pointercancel', (evento) => finalizarArrasteModal(evento, true));
    areaImagemModal.addEventListener('dragstart', (evento) => evento.preventDefault());
}

configurarGestosModal();

/**
 * Atualiza a imagem principal em destaque, contador e destaque da miniatura ativa.
 */
function atualizarConteudoModal() {
    const itemAtual = pacoteAtual[indiceAtual];
    const fontes = montarFontesResponsivas(itemAtual);

    if (fonteAvifModal) {
        fonteAvifModal.srcset = fontes.srcsetAvif;
    }
    if (fonteWebpModal) {
        fonteWebpModal.srcset = fontes.srcsetWebp;
    }
    imagemPrincipalModal.src = fontes.fallbackWebp;
    if (fontes.largura && fontes.altura) {
        imagemPrincipalModal.width = fontes.largura;
        imagemPrincipalModal.height = fontes.altura;
    } else {
        imagemPrincipalModal.removeAttribute('width');
        imagemPrincipalModal.removeAttribute('height');
    }

    contadorModal.innerText = tituloPacoteAtual
        ? `${tituloPacoteAtual} • ${indiceAtual + 1} de ${pacoteAtual.length}`
        : `${indiceAtual + 1} de ${pacoteAtual.length}`;

    if (pacoteMiniaturasAtual !== pacoteAtual) {
        construirMiniaturas();
    } else {
        atualizarMiniaturaAtiva();
    }
}

function nextImage() {
    if (retornarParaPacotesPro && indiceAtual >= pacoteAtual.length - 1) {
        closeModal();
        return;
    }

    indiceAtual = (indiceAtual + 1) % pacoteAtual.length;
    atualizarConteudoModal();
}

function prevImage() {
    indiceAtual = (indiceAtual - 1 + pacoteAtual.length) % pacoteAtual.length;
    atualizarConteudoModal();
}

function setMainImage(index) {
    indiceAtual = index;
    atualizarConteudoModal();
}

/**
 * Constrói a barra de miniaturas apenas uma vez por pacote usando arquivos leves de img/miniaturas/.
 */
function construirMiniaturas() {
    containerMiniaturas.innerHTML = '';
    pacoteMiniaturasAtual = pacoteAtual;

    pacoteAtual.forEach((item, indice) => {
        const fontes = montarFontesResponsivas(item);
        const quadro = document.createElement('picture');
        quadro.className = 'shrink-0 block';

        if (fontes.miniaturaAvif) {
            const fonteAvif = document.createElement('source');
            fonteAvif.type = 'image/avif';
            fonteAvif.srcset = fontes.miniaturaAvif;
            quadro.appendChild(fonteAvif);
        }

        const img = document.createElement('img');
        img.src = fontes.miniaturaWebp;
        img.alt = `Miniatura ${indice + 1}`;
        img.width = 96;
        img.height = 80;
        img.loading = indice < 8 ? 'eager' : 'lazy';
        img.decoding = 'async';
        img.onclick = () => setMainImage(indice);

        quadro.appendChild(img);
        containerMiniaturas.appendChild(quadro);
    });

    atualizarMiniaturaAtiva();
}

/**
 * Destaca a miniatura selecionada sem recriar os elementos DOM.
 */
function atualizarMiniaturaAtiva() {
    const quadros = containerMiniaturas.children;
    for (let i = 0; i < quadros.length; i++) {
        const img = quadros[i].querySelector('img');
        if (!img) continue;
        const ativo = i === indiceAtual;
        img.className = `h-14 w-20 sm:h-20 sm:w-24 object-cover cursor-pointer transition-all duration-200 ${
            ativo ? 'border-2 border-white opacity-100 scale-105 shadow-lg' : 'opacity-50 hover:opacity-100'
        }`;
    }

    if (quadros[indiceAtual]) {
        quadros[indiceAtual].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
}

window.openModal = openModal;
window.closeModal = closeModal;
window.nextImage = nextImage;
window.prevImage = prevImage;
window.setMainImage = setMainImage;

// ===== MODAL MAQUETES PROFISSIONAIS (ORGANIZADO POR PACOTES EMPILHADOS) =====
const fotosCentroAlimenticioMarica = [
    { caminho: "maquetes_pro/7_centro_alimenticio_marica/1_xbyjuw", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
    { caminho: "maquetes_pro/7_centro_alimenticio_marica/2_dv8miz", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
    { caminho: "maquetes_pro/7_centro_alimenticio_marica/3_nojxih", larguras: [480, 900, 1440], largura: 1440, altura: 1038 },
    { caminho: "maquetes_pro/7_centro_alimenticio_marica/4_ksqbin", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
    { caminho: "maquetes_pro/7_centro_alimenticio_marica/5_q2ien7", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
    { caminho: "maquetes_pro/7_centro_alimenticio_marica/6_plgxvb", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
    { caminho: "maquetes_pro/7_centro_alimenticio_marica/7_xvamxc", larguras: [480, 900, 1440], largura: 1440, altura: 958 }
];

const fotosStudioAlfa = [
    { caminho: "maquetes_pro/8_studio_alfa/1_cyhyaa", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
    { caminho: "maquetes_pro/8_studio_alfa/2_pl1ngo", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
    { caminho: "maquetes_pro/8_studio_alfa/3_jznqeo", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
    { caminho: "maquetes_pro/8_studio_alfa/4_pucpkc", larguras: [480, 900, 1440], largura: 1440, altura: 1725 },
    { caminho: "maquetes_pro/8_studio_alfa/5_smpwzo", larguras: [480, 900, 1440], largura: 1440, altura: 958 },
    { caminho: "maquetes_pro/8_studio_alfa/6_nqgsjj", larguras: [480, 900, 1440], largura: 1440, altura: 2165 },
    { caminho: "maquetes_pro/8_studio_alfa/7_nkc19l", larguras: [480, 900, 1440], largura: 1440, altura: 1920 },
    { caminho: "maquetes_pro/8_studio_alfa/8_suttle", larguras: [480, 900, 1440], largura: 1440, altura: 958 }
];

const fotosColegioPensi = [
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro30", larguras: [480, 900, 1280], largura: 1280, altura: 1024 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro28", larguras: [480, 900, 960], largura: 960, altura: 1280 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro29", larguras: [480, 900, 960], largura: 960, altura: 1280 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro31", larguras: [480, 900, 960], largura: 960, altura: 1280 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro32", larguras: [480, 900, 960], largura: 960, altura: 1280 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro33", larguras: [480, 900, 960], largura: 960, altura: 1280 }
];

const fotosNutrimax = [
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro49", larguras: [480, 900, 1280], largura: 1280, altura: 851 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro50", larguras: [480, 900, 1280], largura: 1280, altura: 851 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro51", larguras: [480, 851], largura: 851, altura: 1280 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro52", larguras: [480, 851], largura: 851, altura: 1280 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro53", larguras: [480, 851], largura: 851, altura: 1280 },
    { caminho: "imagens_header/maquetes_profissionais/maquete_pro54", larguras: [480, 851], largura: 851, altura: 1280 }
];

const pacotesMaquetesProfissionais = [
    { titulo: "Museu da Justiça", fotos: imagePacks[6] },
    { titulo: "Life 440", fotos: imagePacks[7] },
    { titulo: "Centro Alimentício Maricá", fotos: fotosCentroAlimenticioMarica },
    { titulo: "Studio Alfa", fotos: fotosStudioAlfa },
    { titulo: "Summit Towers", fotos: imagePacks[0] },
    { titulo: "Horto Residence", fotos: imagePacks[1] },
    { titulo: "Ferraz Junqueira", fotos: imagePacks[2] },
    { titulo: "Soul Ipanema", fotos: imagePacks[3] },
    { titulo: "Privilége", fotos: imagePacks[4] },
    { titulo: "Serena Tucuruvi", fotos: imagePacks[5] },
    { titulo: "Colégio Pensi", fotos: fotosColegioPensi },
    { titulo: "Nutrimax", fotos: fotosNutrimax }
];

/**
 * Monta um elemento de imagem leve (480w AVIF/WebP) para compor cada camada da pilha.
 */
function criarCamadaFotoPilha(itemFoto, classeCamada, textoAlternativo, contagemFotos) {
    const quadro = document.createElement('div');
    quadro.className = `camada-foto ${classeCamada}`;

    const figura = document.createElement('picture');
    figura.className = 'block w-full h-full';

    const fonteAvif = document.createElement('source');
    fonteAvif.type = 'image/avif';
    fonteAvif.srcset = `img/mobile/${itemFoto.caminho}.avif 480w`;
    fonteAvif.sizes = '(max-width: 639px) 44vw, (max-width: 1023px) 28vw, 240px';

    const fonteWebp = document.createElement('source');
    fonteWebp.type = 'image/webp';
    fonteWebp.srcset = `img/mobile/${itemFoto.caminho}.webp 480w`;
    fonteWebp.sizes = '(max-width: 639px) 44vw, (max-width: 1023px) 28vw, 240px';

    const imagem = document.createElement('img');
    imagem.src = `img/mobile/${itemFoto.caminho}.webp`;
    imagem.alt = textoAlternativo;
    imagem.width = 480;
    imagem.height = 480;
    imagem.loading = 'lazy';
    imagem.decoding = 'async';
    imagem.draggable = false;
    imagem.className = 'w-full h-full object-cover select-none';

    figura.appendChild(fonteAvif);
    figura.appendChild(fonteWebp);
    figura.appendChild(imagem);
    quadro.appendChild(figura);

    if (typeof contagemFotos === 'number') {
        const selo = document.createElement('span');
        selo.className = 'absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-sm text-[11px] font-medium text-white/95 pointer-events-none';
        selo.textContent = `${contagemFotos} fotos`;
        quadro.appendChild(selo);
    }

    return quadro;
}

/**
 * Constrói uma única vez a grade de pilhas de fotos de Maquetes Profissionais.
 */
function montarGradePacotesPro() {
    if (!gradePacotesPro || pacotesProMontados) return;

    pacotesProMontados = true;
    gradePacotesPro.innerHTML = '';

    if (contadorPacotesPro) {
        contadorPacotesPro.textContent = `${pacotesMaquetesProfissionais.length} projetos`;
    }

    pacotesMaquetesProfissionais.forEach((pacote, indicePacote) => {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.dataset.indicePacotePro = String(indicePacote);
        botao.className = 'pacote-pilha-cartao group flex flex-col items-start text-left w-full focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-xl';
        botao.onclick = () => abrirPacoteProfissional(indicePacote, botao);

        const pilha = document.createElement('div');
        pilha.className = 'pilha-fotos';

        const fotoTras1 = pacote.fotos[2] || pacote.fotos[1] || pacote.fotos[0];
        const fotoTras2 = pacote.fotos[1] || pacote.fotos[0];
        const fotoFrente = pacote.fotos[0];

        pilha.appendChild(criarCamadaFotoPilha(fotoTras1, 'camada-tras-1', ''));
        pilha.appendChild(criarCamadaFotoPilha(fotoTras2, 'camada-tras-2', ''));
        pilha.appendChild(criarCamadaFotoPilha(fotoFrente, 'camada-frente', `Maquete ${pacote.titulo}`, pacote.fotos.length));

        const titulo = document.createElement('p');
        titulo.className = 'mt-3 text-white text-sm sm:text-base font-bold leading-snug tracking-tight px-0.5';
        titulo.textContent = pacote.titulo;

        botao.appendChild(pilha);
        botao.appendChild(titulo);
        gradePacotesPro.appendChild(botao);
    });
}

/**
 * Executa a animação de reagrupamento da pilha ao voltar do modal de fotos.
 */
function animarReagrupamentoPacotePro(indicePacote) {
    if (indicePacote === null || indicePacote === undefined || !gradePacotesPro || prefereMovimentoReduzido()) return;

    const cartao = gradePacotesPro.querySelector(`[data-indice-pacote-pro="${indicePacote}"]`);
    const pilha = cartao ? cartao.querySelector('.pilha-fotos') : null;
    if (!pilha) return;

    pilha.classList.remove('espalhando', 'reagrupando');
    void pilha.offsetWidth;
    pilha.classList.add('reagrupando');
    setTimeout(() => pilha.classList.remove('reagrupando'), 320);
}

/**
 * Dispara a animação de espalhamento da pilha clicada e abre o modal padrão com o pacote.
 */
function abrirPacoteProfissional(indicePacote, elementoCartao) {
    if (emTransicaoPacotePro) return;
    const pacote = pacotesMaquetesProfissionais[indicePacote];
    if (!pacote) return;

    const abrirGaleria = () => {
        emTransicaoPacotePro = false;
        if (modalPacotesPro) {
            modalPacotesPro.classList.add('hidden');
            modalPacotesPro.classList.remove('flex');
        }
        abrirModalComPacote(pacote.fotos, {
            retornarParaPacotesPro: true,
            indicePacotePro: indicePacote,
            tituloPacote: pacote.titulo
        });
    };

    const pilha = elementoCartao ? elementoCartao.querySelector('.pilha-fotos') : null;
    if (!pilha || prefereMovimentoReduzido()) {
        abrirGaleria();
        return;
    }

    emTransicaoPacotePro = true;
    pilha.classList.remove('reagrupando');
    pilha.classList.add('espalhando');

    setTimeout(() => {
        pilha.classList.remove('espalhando');
        abrirGaleria();
    }, 230);
}

function esconderModalPacotesPro() {
    if (!modalPacotesPro) return;
    modalPacotesPro.classList.add('hidden');
    modalPacotesPro.classList.remove('flex');
    document.body.style.overflow = '';
}

function abrirModalPacotesPro() {
    if (!modalPacotesPro) return;
    montarGradePacotesPro();
    modalPacotesPro.classList.remove('hidden');
    modalPacotesPro.classList.add('flex');
    document.body.style.overflow = 'hidden';
    history.pushState({ modalPacotesPro: true }, '');
}

function fecharModalPacotesPro() {
    if (history.state && history.state.modalPacotesPro) {
        history.back();
    } else {
        esconderModalPacotesPro();
    }
}

if (modalPacotesPro) {
    modalPacotesPro.addEventListener('click', (evento) => {
        if (evento.target === modalPacotesPro || evento.target === conteudoPacotesPro) {
            fecharModalPacotesPro();
        }
    });
}

function openPro2Modal() {
    abrirModalPacotesPro();
}
window.openPro2Modal = openPro2Modal;
window.fecharModalPacotesPro = fecharModalPacotesPro;

// ===== MODAL MAQUETES ACADÊMICAS =====
const imageAcademica = [
    { caminho: "imagens_header/maquetes_academicas/maquete_academica10", larguras: [480, 900, 1280], largura: 1280, altura: 1565 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica11", larguras: [480, 720], largura: 720, altura: 1280 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica12", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica13", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica14", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica15", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica16", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica17", larguras: [480, 900, 960], largura: 960, altura: 1280 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica18", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica19", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica20", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica21", larguras: [480, 900, 1280], largura: 1280, altura: 1810 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica22", larguras: [480, 900, 1280], largura: 1280, altura: 1707 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica23", larguras: [480, 900, 1280], largura: 1280, altura: 2275 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica24", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_academicas/maquete_academica25", larguras: [480, 900, 1280], largura: 1280, altura: 720 }
];

function openAcademicaModal() {
    abrirModalComPacote(imageAcademica);
}
window.openAcademicaModal = openAcademicaModal;

// ===== MODAL MAQUETES CENOGRÁFICAS =====
const imageCenografica = [
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica10", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica11", larguras: [480, 900, 1280], largura: 1280, altura: 1280 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica12", larguras: [480, 900, 1280], largura: 1280, altura: 2276 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica13", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica14", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica15", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica16", larguras: [480, 851], largura: 851, altura: 1280 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica17", larguras: [480, 900, 1238], largura: 1238, altura: 976 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica18", larguras: [480, 900, 1063], largura: 1063, altura: 1600 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica19", larguras: [480, 900, 1063], largura: 1063, altura: 1600 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica20", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica21", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica22", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica23", larguras: [480, 900, 1280], largura: 1280, altura: 960 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica24", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica25", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica26", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica27", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica28", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica29", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica30", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica31", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica32", larguras: [480, 900, 1280], largura: 1280, altura: 960 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica33", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica34", larguras: [480, 900, 1280], largura: 1280, altura: 960 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica35", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica36", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica37", larguras: [480, 900, 1280], largura: 1280, altura: 1280 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica38", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica39", larguras: [480, 900, 1280], largura: 1280, altura: 960 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica40", larguras: [480, 900, 1280], largura: 1280, altura: 720 },
    { caminho: "imagens_header/maquetes_cenograficas/maquete_cenografica41", larguras: [480, 900, 1280], largura: 1280, altura: 720 }
];

function openCenograficaModal() {
    abrirModalComPacote(imageCenografica);
}
window.openCenograficaModal = openCenograficaModal;

// ===== MODAL MAQUETES ESCOLARES =====
const imageEscolar = [
    { caminho: "imagens_header/maquetes_escolares/6616a1a0_6807_4cf8_9b2b_a35e811e937e", larguras: [480, 900, 1280], largura: 1280, altura: 1280 },
    { caminho: "imagens_header/maquetes_escolares/img_2768", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_escolares/img_8413", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_escolares/img_9675", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_escolares/whatsapp_image_2025_12_02_at_22_30_21", larguras: [480, 900, 960], largura: 960, altura: 1280 },
    { caminho: "imagens_header/maquetes_escolares/whatsapp_image_2025_12_02_at_22_31_26", larguras: [480, 720], largura: 720, altura: 1280 },
    { caminho: "imagens_header/maquetes_escolares/whatsapp_image_2025_12_02_at_22_40_17_13", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_escolares/whatsapp_image_2025_12_02_at_22_40_17_14", larguras: [480, 900, 1280], largura: 1280, altura: 2275 },
    { caminho: "imagens_header/maquetes_escolares/whatsapp_image_2025_12_02_at_22_40_17_19", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/maquetes_escolares/whatsapp_image_2025_12_02_at_22_40_17_20", larguras: [480, 900, 1280], largura: 1280, altura: 960 },
    { caminho: "imagens_header/maquetes_escolares/whatsapp_image_2025_12_02_at_22_40_17_7", larguras: [480, 900, 1280], largura: 1280, altura: 2275 }
];

function openEscolarModal() {
    abrirModalComPacote(imageEscolar);
}
window.openEscolarModal = openEscolarModal;

// ===== MODAL PROJETOS DIVERSOS =====
const imageDiversos = [
    { caminho: "imagens_header/projetos_diversos/maquete_diversos10", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/projetos_diversos/maquete_diversos11", larguras: [480, 900, 1280], largura: 1280, altura: 1280 },
    { caminho: "imagens_header/projetos_diversos/maquete_diversos12", larguras: [480, 828], largura: 828, altura: 1458 },
    { caminho: "imagens_header/projetos_diversos/maquete_diversos13", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/projetos_diversos/maquete_diversos14", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/projetos_diversos/maquete_diversos15", larguras: [480, 900, 1280], largura: 1280, altura: 1706 },
    { caminho: "imagens_header/projetos_diversos/maquete_diversos16", larguras: [480, 900, 1280], largura: 1280, altura: 1706 }
];

function openDiversosModal() {
    abrirModalComPacote(imageDiversos);
}
window.openDiversosModal = openDiversosModal;

// ===== CARROSSEL DA GALERIA (MOBILE E TABLET < 1024px) =====
const galeriaCarousel = document.getElementById('galeriaCarousel');
const galeariaDots = document.getElementById('galeariaDots');
const consultaTelaMovel = window.matchMedia('(max-width: 1023px)');
let carrosselMontado = false;

const galeriaCards = [
    {
        caminho: "maquetes_pro/1_summit_tower/1_u4cq1n",
        larguras: [480, 900, 1440],
        largura: 1440,
        altura: 2165,
        alt: "Maquete Summit Towers",
        titulo: "Summit Towers",
        construtora: "WE Construtora",
        localidade: "Ipatinga, MG",
        escala: "1:100",
        indiceModal: 0
    },
    {
        caminho: "maquetes_pro/2_horto_residence/1_lnvlmj",
        larguras: [480, 900, 1440],
        largura: 1440,
        altura: 2166,
        alt: "Maquete Horto Residence",
        titulo: "Horto Residence",
        construtora: "Construtora LIMAC",
        localidade: "Ipatinga, MG",
        escala: "1:50",
        indiceModal: 1
    },
    {
        caminho: "maquetes_pro/3_ferraz_junqueira/1_wr15cl",
        larguras: [480, 900, 1440],
        largura: 1440,
        altura: 2165,
        alt: "Maquete Ferraz Junqueira",
        titulo: "Ferraz Junqueira",
        construtora: "Construtora Vilela Campos",
        localidade: "São Lourenço, MG",
        escala: "1:50",
        indiceModal: 2
    },
    {
        caminho: "maquetes_pro/4_soul_ipanema/1_w0gyhm",
        larguras: [480, 900, 1440],
        largura: 1440,
        altura: 2165,
        alt: "Maquete Soul Ipanema",
        titulo: "Soul Ipanema",
        construtora: "On Construtora",
        localidade: "Ipatinga, MG",
        escala: "1:50",
        indiceModal: 3
    },
    {
        caminho: "maquetes_pro/5_privillege/1_ennokx",
        larguras: [480, 900, 1440],
        largura: 1440,
        altura: 2165,
        alt: "Maquete Privilége",
        titulo: "Privilége",
        construtora: "On Construtora",
        localidade: "Ituiutaba, MG",
        escala: "1:50",
        indiceModal: 4
    },
    {
        caminho: "maquetes_pro/6_serena_tucuruvi/1_jpyqym",
        larguras: [480, 900, 1440],
        largura: 1440,
        altura: 958,
        alt: "Maquete Serena Tucuruvi",
        titulo: "Serena Tucuruvi",
        construtora: "Construtora LIMAC",
        localidade: "São Paulo, SP",
        escala: "1:75",
        indiceModal: 5
    },
    // Centro Alimentício Maricá e Studio Alfa foram movidos para Maquetes Profissionais;
    // os cards abaixo exibem os dois projetos atuais na galeria principal.
    {
        caminho: "maquetes_pro/9_museu_da_justica/1_dsc0141",
        larguras: [480, 900, 1440],
        largura: 1440,
        altura: 957,
        alt: "Maquete do Museu da Justiça",
        titulo: "Museu da Justiça",
        localidade: "Rio de Janeiro, RJ",
        escala: "1:50",
        indiceModal: 6
    },
    {
        caminho: "maquetes_pro/10_life_440/1_dsc0030",
        larguras: [480, 900, 1440],
        largura: 1440,
        altura: 2166,
        alt: "Maquete do Life 440",
        titulo: "Life 440",
        construtora: "INC Empreendimentos",
        localidade: "Juiz de Fora, MG",
        escala: "1:75",
        indiceModal: 7
    }
];

/**
 * Monta o carrossel de fotos apenas em dispositivos móveis/tablets (< 1024px)
 * para evitar requisições duplicadas quando a grade desktop está ativa.
 */
function inicializarCarrosselGaleria() {
    if (!galeriaCarousel || carrosselMontado || !consultaTelaMovel.matches) return;

    carrosselMontado = true;
    galeriaCarousel.innerHTML = '';

    galeriaCards.forEach((cartao, indice) => {
        const fontes = montarFontesResponsivas(cartao);
        const elementoCartao = document.createElement('div');
        elementoCartao.className = 'carousel-item cursor-pointer relative w-full h-[400px] md:h-[500px] overflow-hidden group bg-black flex-shrink-0';
        elementoCartao.onclick = () => openModal(cartao.indiceModal);

        // Primeiro slide tem prioridade alta; slides seguintes fora da tela carregam sob demanda
        const atributosPrioridade = indice === 0
            ? 'fetchpriority="high" decoding="async"'
            : 'loading="lazy" fetchpriority="low" decoding="async"';

        elementoCartao.innerHTML = `
            <picture>
                <source type="image/avif" srcset="${fontes.srcsetAvif}" sizes="(max-width: 1023px) 100vw, 1px" />
                <source type="image/webp" srcset="${fontes.srcsetWebp}" sizes="(max-width: 1023px) 100vw, 1px" />
                <img src="${fontes.fallbackWebp}" alt="${cartao.alt}" width="${cartao.largura}" height="${cartao.altura}" ${atributosPrioridade}
                    class="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-60" />
            </picture>
            <div class="absolute inset-0 bg-gradient-to-t from-[#1b1b1b] via-[#1b1b1b]/40 to-transparent z-10 opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>

            <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center">
                <svg class="w-12 h-12 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" aria-hidden="true" focusable="false">
                    <use href="#icone-lupa" />
                </svg>
            </div>

            <div class="absolute bottom-0 left-0 w-full p-5 z-30 flex flex-col gap-2 transition-transform duration-300 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <div>
                    <h3 class="text-white text-lg font-bold leading-tight">${cartao.titulo}</h3>
                    ${cartao.construtora ? `<p class="text-gray-300 text-xs font-light mt-1">${cartao.construtora}</p>` : ''}
                    ${cartao.localidade ? `<p class="text-gray-400 text-xs font-light${cartao.construtora ? '' : ' mt-1'}">${cartao.localidade}</p>` : ''}
                </div>
                ${cartao.escala ? `<div class="flex items-center gap-1.5 mt-2">
                    <svg class="w-3.5 h-3.5 text-white/80" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                        <use href="#icone-escala" />
                    </svg>
                    <span class="text-white/80 text-xs font-medium">${cartao.escala}</span>
                </div>` : ''}
            </div>
        `;

        galeriaCarousel.appendChild(elementoCartao);
    });

    inicializarPontosGaleria();
}

function inicializarPontosGaleria() {
    if (!galeariaDots) return;

    galeariaDots.innerHTML = '';

    galeriaCards.forEach((_, indice) => {
        const ponto = document.createElement('div');
        ponto.className = `dot ${indice === 0 ? 'active' : ''}`;
        ponto.onclick = () => rolarParaItemGaleria(indice);
        galeariaDots.appendChild(ponto);
    });
}

function atualizarPontosGaleria() {
    if (!galeriaCarousel) return;

    const deslocamento = galeriaCarousel.scrollLeft;
    const larguraItem = galeriaCarousel.clientWidth;
    if (!larguraItem) return;

    document.querySelectorAll('#galeariaDots .dot').forEach((ponto, indice) => {
        if (Math.abs(deslocamento - indice * larguraItem) < larguraItem / 2) {
            ponto.classList.add('active');
        } else {
            ponto.classList.remove('active');
        }
    });
}

function scrollGaleria(direction) {
    if (!galeriaCarousel) return;

    const larguraItem = galeriaCarousel.clientWidth;
    galeriaCarousel.scrollLeft += larguraItem * direction;
}

function rolarParaItemGaleria(indice) {
    if (!galeriaCarousel) return;

    const larguraItem = galeriaCarousel.clientWidth;
    galeriaCarousel.scrollLeft = larguraItem * indice;
}

window.scrollGaleria = scrollGaleria;

if (galeriaCarousel) {
    galeriaCarousel.addEventListener('scroll', atualizarPontosGaleria);
}

document.addEventListener('DOMContentLoaded', inicializarCarrosselGaleria);
consultaTelaMovel.addEventListener('change', inicializarCarrosselGaleria);
