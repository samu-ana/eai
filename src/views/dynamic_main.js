function removeHidden(elements = []) {
    elements.forEach(el => el.classList.remove('hidden'));
}

function aplicarPadraoDeFundo(tamanhoEspaco = 40, corLinha = '#e0e0e0') {
    const canvas = document.createElement('canvas');
    canvas.width = tamanhoEspaco;
    canvas.height = tamanhoEspaco;
    
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = corLinha;
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, tamanhoEspaco);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(tamanhoEspaco, 0);
    ctx.stroke();

    const dataURL = canvas.toDataURL();

    document.body.style.setProperty('--malha-canvas', `url(${dataURL})`);
}

function render(screen) {
    const loadFn = window.load || load;
    const saveFn = window.save || save;
    const createElemFn = window.createElement || createElement;
    const createHeaderFn = window.createHeader || createHeader;

    while (document.body.firstChild) {
        document.body.removeChild(document.body.firstChild);
    }

    const currentLink = links[screen];
    const screenContent = typeof currentLink === 'function' ? currentLink() : (currentLink || document.createDocumentFragment()); 

    const fragment = document.createDocumentFragment();
    const main = createElemFn('main', { className: screen === 'home' ? 'home' : '' }, screenContent);

    if (screen === 'login') {
        fragment.append(main);
    } else {
        const header = createHeaderFn(screen);
        
        fragment.append(header, main);
    }

    if (screen === 'home') {
        document.body.classList.add('home');
        aplicarPadraoDeFundo(30, 'rgba(0, 0, 0, 0.07)'); // Linhas levemente suaves
    } else {
        document.body.classList.remove('home');
        document.body.style.removeProperty('--malha-canvas'); // Remove apenas a malha
    }

    saveFn([
        { key: 'savedScreen', value: screen }, 
        { key: 'sElements', value: showElements }
    ]);

    document.body.appendChild(fragment);
}