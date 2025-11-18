const wrapper = document.querySelector(".top-items-wrapper");

document.querySelectorAll('.top-items1').forEach((slider) => {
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
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.5;
        slider.scrollLeft = scrollLeft - walk;
    });

    // untuk mobile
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
        e.preventDefault();
        const x = e.touches[0].pageX;
        const walk = (x - startX) * 1.5;
        slider.scrollLeft = scrollLeft - walk;
    }, { passive: false });
});

let isDown = false;
let startY;
let scrollTop;

wrapper.addEventListener('mousedown', (e) => {
    isDown = true;
    wrapper.classList.add('active');
    startY = e.pageY - wrapper.offsetTop;
    scrollTop = wrapper.scrollTop;
});

wrapper.addEventListener('mouseleave', () => {
    isDown = false;
    wrapper.classList.remove('active');
});

wrapper.addEventListener('mouseup', () => {
    isDown = false;
    wrapper.classList.remove('active');
});

wrapper.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const y = e.pageY - wrapper.offsetTop;
    const walk = (y - startY) * 2; 
    wrapper.scrollTop = scrollTop - walk;
});