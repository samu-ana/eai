document.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;

    let deltaX = currentX - startX;

    if (Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
            console.log("Disparou: arrastou para a direita!");
        } else {
            console.log("Disparou: arrastou para a esquerda!");
        }
    }

    startX = 0;
    currentX = 0;
});