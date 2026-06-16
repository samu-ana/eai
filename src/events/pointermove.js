document.addEventListener("pointermove", e => {
    if (!isDragging) return;

    currentX = e.clientX;
    let deltaX = currentX - startX;

    if (Math.abs(deltaX) > 10) {
        if (deltaX > 0) {
            console.log("arrastando para a direita");
        } else {
            console.log("arrastando para a esquerda");
        }
    }
});