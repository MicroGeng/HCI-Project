const starContainer = document.querySelectorAll('.star');

starContainer.forEach(e => {
    for(let i= 0; i < 5; i++){
        const starImg = document.createElement('img');
        starImg.src = '../assets/home content/star.png';
        starImg.setAttribute('class', 'star-img');
        e.appendChild(starImg);
    }
})

const slider = document.querySelector('.top-items');

let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('pointerdown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('pointerleave', () => {
    isDown = false;
    slider.classList.remove('active');
});

slider.addEventListener('pointerup', () => {
    isDown = false;
    slider.classList.remove('active');
});

slider.addEventListener('pointermove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    slider.scrollLeft = scrollLeft - walk;
});

//untuk mobile
slider.addEventListener('touchstart', (e) => {
    isDown = true;
    startX = e.touches[0].pageX;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('touchend', () => {
    isDown = false;
});

slider.addEventListener('touchmove', (e) => {
    if (!isDown) return;
    const x = e.touches[0].pageX;
    const walk = (x - startX) * 1.5;
    slider.scrollLeft = scrollLeft - walk;
});

slider.addEventListener('touchmove', (e) => {
    if (!isDown) return;
    e.preventDefault(); 
    const x = e.touches[0].pageX;
    const walk = (x - startX) * 1.5;
    slider.scrollLeft = scrollLeft - walk;
}, { passive: false }); 


const topItems = document.querySelector('.top-items');
const leftBtn = document.querySelector('.scroll-btn.left');
const rightBtn = document.querySelector('.scroll-btn.right');

leftBtn.addEventListener('click', () => {
    topItems.scrollBy({
        left: -200,
        behavior: 'smooth'
    });
});

rightBtn.addEventListener('click', () => {
    topItems.scrollBy({
        left: 200,
        behavior: 'smooth'
    });
});