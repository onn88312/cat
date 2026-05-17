const foodElement = document.querySelector('[data-js-dnd]');

let shiftX = 0;
let shiftY = 0;

foodElement.addEventListener('mousedown', (event) => {
    const rect = foodElement.getBoundingClientRect();
    shiftX = event.clientX - rect.left;
    shiftY = event.clientY - rect.top;

    foodElement.classList.add('is-draging');
});

document.addEventListener('mousemove', (event) => {
    if (foodElement.classList.contains('is-draging')) {
        foodElement.style.left = `${event.pageX - shiftX}px`;
        foodElement.style.top = `${event.pageY - shiftY}px`;
    }
});

foodElement.addEventListener('mouseup', () => {
    foodElement.classList.remove('is-draging');
});



