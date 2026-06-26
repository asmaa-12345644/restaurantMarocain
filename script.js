const navToggler = document.getElementById('navToggler');
const navCollapse = document.getElementById('navCollapse');
if (navToggler) {
    navToggler.addEventListener('click', () => navCollapse.classList.toggle('open'));
}


document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        navCollapse.classList.remove('open');
    });
});

const menuTabs = document.querySelectorAll('.menu-tab');
menuTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        e.preventDefault();
        const target = tab.dataset.tab;
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    });
});

const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.carousel-indicators button');

function showSlide(i) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[i].classList.add('active');
    dots[i].classList.add('active');
}

dots.forEach(d => {
    d.addEventListener('click', () => {
        showSlide(parseInt(d.dataset.slide));
    });
});


showSlide(0);



const modal = document.getElementById('videoModal');
const btnPlay = document.getElementById('btnPlay');
const modalClose = document.getElementById('modalClose');
const videoFrame = document.getElementById('videoFrame');
if (btnPlay) {
    btnPlay.addEventListener('click', () => {
        videoFrame.src = 'https://www.youtube.com/example';
        modal.classList.add('open');
    });
}
if (modalClose) {
    modalClose.addEventListener('click', () => {
        videoFrame.src = '';
        modal.classList.remove('open');
    });
}
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) { videoFrame.src = ''; modal.classList.remove('open'); }
    });
}