/* ================================================
   SCRIPT.JS — completo e refinado
================================================ */

// ── Seletores globais ──────────────────────────
const html     = document.documentElement;
const links    = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('.tab-section');
const btnTheme = document.getElementById('btn-theme');
const btnLang  = document.getElementById('btn-lang');
const heroName = document.querySelector('.hero__name');

// ── Typewriter ────────────────────────────────
function typewriter(el, speed = 52) {
    const lang = html.dataset.lang || 'pt';
    const fullText = (el.dataset[lang] || el.textContent).trim();
    el.textContent = '';
    el.classList.add('typewriter');

    let i = 0;
    const cursor = document.createElement('span');
    cursor.classList.add('tw-cursor');
    cursor.textContent = '|';
    el.appendChild(cursor);

    const interval = setInterval(() => {
        if (i < fullText.length) {
            el.insertBefore(document.createTextNode(fullText[i]), cursor);
            i++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                cursor.classList.add('tw-cursor--hide');
                setTimeout(() => cursor.remove(), 600);
            }, 2500);
            revealHeroInfo();
        }
    }, speed);
}

// ── Revelar info do hero em sequência ─────────
function revealHeroInfo() {
    const items = [
        document.querySelector('.hero__bio'),
        document.querySelector('.hero__location'),
    ];
    items.forEach((el, i) => {
        if (!el) return;
        setTimeout(() => {
            el.classList.add('hero-item--visible');
        }, i * 120);
    });
}

// ── Navegação com transição ────────────────────
links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target      = link.dataset.target;
        const nextSection = document.getElementById(target);
        const current     = document.querySelector('.tab-section--active');

        if (current === nextSection) return;

        links.forEach(l => l.classList.remove('nav__link--active'));
        link.classList.add('nav__link--active');

        moveNavIndicator(link);

        if (current) {
            current.style.transition  = 'opacity 0.15s ease, transform 0.15s ease';
            current.style.opacity     = '0';
            current.style.transform   = 'translateY(-4px)';

            setTimeout(() => {
                current.classList.remove('tab-section--active');
                current.style.cssText = '';

                nextSection.style.opacity   = '0';
                nextSection.style.transform = 'translateY(6px)';
                nextSection.classList.add('tab-section--active');

                nextSection.offsetHeight;

                nextSection.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
                nextSection.style.opacity    = '1';
                nextSection.style.transform  = 'translateY(0)';

                staggerCards(nextSection);

                setTimeout(() => { nextSection.style.cssText = ''; }, 220);
            }, 150);
        } else {
            nextSection.classList.add('tab-section--active');
            staggerCards(nextSection);
        }
    });
});

// ── Stagger de entrada dos cards ──────────────
function staggerCards(section) {
    const cards = section.querySelectorAll('.card, .card--horizontal');
    cards.forEach((card, i) => {
        card.style.opacity   = '0';
        card.style.transform = 'translateY(10px)';
        card.style.transition = 'none';

        setTimeout(() => {
            card.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
            card.style.opacity    = '1';
            card.style.transform  = 'translateY(0)';

            setTimeout(() => { card.style.cssText = ''; }, 280);
        }, i * 60);
    });
}

// ── Indicador deslizante na nav ────────────────
let navIndicator = null;

function createNavIndicator() {
    navIndicator = document.createElement('span');
    navIndicator.classList.add('nav__indicator');
    document.querySelector('.nav__list').appendChild(navIndicator);
    const active = document.querySelector('.nav__link--active');
    if (active) moveNavIndicator(active, true);
}

function moveNavIndicator(link, instant = false) {
    if (!navIndicator) return;
    const li   = link.parentElement;
    const list = li.parentElement;
    const listRect = list.getBoundingClientRect();
    const liRect   = li.getBoundingClientRect();

    const left  = liRect.left - listRect.left;
    const width = liRect.width;

    if (instant) {
        navIndicator.style.transition = 'none';
    } else {
        navIndicator.style.transition = 'left 0.28s cubic-bezier(0.4,0,0.2,1), width 0.28s cubic-bezier(0.4,0,0.2,1)';
    }
    navIndicator.style.left  = left + 'px';
    navIndicator.style.width = width + 'px';
}

// ── Tooltip no badge online ────────────────────
function createOnlineTooltip() {
    const wrap = document.querySelector('.hero__photo-wrap');
    if (!wrap) return;

    const tip = document.createElement('span');
    tip.classList.add('online-tooltip');
    tip.textContent = 'Disponível para oportunidades';
    wrap.appendChild(tip);
}

// ── Tema ──────────────────────────────────────
btnTheme.addEventListener('click', () => {
    html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
    const active = document.querySelector('.nav__link--active');
    if (active) moveNavIndicator(active, true);
});

// ── Língua ────────────────────────────────────
function applyLang(lang) {
    html.dataset.lang = lang;
    btnLang.textContent = lang === 'pt' ? 'EN' : 'PT';

    document.querySelectorAll('[data-pt]').forEach(el => {
        el.textContent = el.dataset[lang];
    });

    // Reposiciona o indicador após os textos da nav mudarem de tamanho
    const active = document.querySelector('.nav__link--active');
    if (active) moveNavIndicator(active, true);
}

btnLang.addEventListener('click', () => {
    const next = html.dataset.lang === 'pt' ? 'en' : 'pt';
    applyLang(next);
});

// ── Init ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const bio      = document.querySelector('.hero__bio');
    const location = document.querySelector('.hero__location');
    if (bio)      bio.classList.add('hero-item--hidden');
    if (location) location.classList.add('hero-item--hidden');

    const firstSection = document.querySelector('.tab-section--active');
    if (firstSection) staggerCards(firstSection);

    setTimeout(() => {
        if (heroName) typewriter(heroName, 48);
    }, 300);

    createNavIndicator();
    createOnlineTooltip();
});