let box = document.querySelector('.box');

box.addEventListener('mousemove', (e) => {
    let x = e.clientX;
    let y = e.clientY;
    box.style.setProperty('--x', x + 'px');
    box.style.setProperty('--y', y + 'px');
});