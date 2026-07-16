const colorPairs = [
    { bg: "#F27438", avatar: "#F5A990" },
    { bg: "#F9968B", avatar: "#F0C070" },
    { bg: "#26474E", avatar: "#A8D870" },
    { bg: "#2CCED2", avatar: "#E0B840" },
];

function strNoAccent(str) {
    return str.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function memberSlug(name) {
    return strNoAccent(name.toLowerCase().replace(/ /g, '-'));
}

function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function pickColorIndex(lastIndex) {
    let idx;
    do {
        idx = Math.floor(Math.random() * colorPairs.length);
    } while (idx === lastIndex && colorPairs.length > 1);
    return idx;
}

function createMemberCard(member, colorIndex) {
    const { bg, avatar } = colorPairs[colorIndex];

    const wrap = document.createElement("div");
    wrap.classList.add("card-wrap");
    wrap.style.setProperty('--card-color', bg);
    wrap.style.setProperty('--card-color-alt', avatar);
    wrap.innerHTML = `
        <div class="card">
            <div class="avatar">
                <img src="assets/img/${memberSlug(member.name)}.png" alt="Photo de ${member.name}" loading="lazy">
            </div>
            <div class="card__info">
                <h3 class="card__name">${member.name}</h3>
                <div class="card__divider"></div>
                <p class="card__role">${member.role}</p>
            </div>
        </div>
        <div class="info">
            <div class="info-inner"></div>
        </div>
        <div class="description">
            <p>${member.description}</p>
        </div>
    `;

    const img = wrap.querySelector('.avatar img');
    img.addEventListener('error', () => {
        const initial = document.createElement('span');
        initial.className = 'avatar__initial';
        initial.textContent = member.name.charAt(0).toUpperCase();
        img.replaceWith(initial);
    });

    // Support tactile tablette/mobile
    wrap.addEventListener('click', () => {
        const isActive = wrap.classList.contains('active');
        document.querySelectorAll('.card-wrap.active').forEach(el => el.classList.remove('active'));
        if (!isActive) wrap.classList.add('active');
    });

    return wrap;
}

async function init() {
    const gallery = document.querySelector(".grid-team");
    try {
        const response = await fetch('assets/data/members.json');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const members = await response.json();
        let lastColorIndex = -1;
        shuffle(members).forEach(member => {
            const colorIndex = pickColorIndex(lastColorIndex);
            lastColorIndex = colorIndex;
            gallery.appendChild(createMemberCard(member, colorIndex));
        });
    } catch (err) {
        console.error("Impossible de charger members.json :", err);
    }
}

init();
