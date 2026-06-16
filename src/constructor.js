window.createElement = function(tag, attributes = {}, ...children) {
    const element = document.createElement(tag);

    for (const [key, value] of Object.entries(attributes)) {
        if (key.startsWith('on') && typeof value === 'function') {
            const event = key.toLowerCase().substring(2);
            element.addEventListener(event, value);
        } else if (key === 'style' && typeof value === 'object') {
            Object.assign(element.style, value);
        } else if (key in element) {
            let finalValue = value;
            if ((key === 'className' || key === 'class') && typeof value === 'string') {
                finalValue = value.replace(/\bmsr\b/g, 'material-symbols-rounded');
            }
            element[key] = finalValue;
        } else {
            element.setAttribute(key, value);
        }
    }

    children.flat(Infinity).forEach(child => { 
        if (child instanceof Node) {
            element.appendChild(child);
        } else if (child !== null && child !== undefined) {
            element.appendChild(document.createTextNode(child));
        }
    });

    return element;
};

window.my = function(type, attr = {}) {
    if (!type) return;

    let element;

    if (type === 'select' && Array.isArray(attr.array)) {
        const liElements = attr.array.map(item => {
            return createElement('li', { class: 'bank-opt', textContent: `${item.code} - ${item.name}` });
        });

        element = createElement('div', { id: attr.id || '', class: attr.class || 'selects' }, 
            createElement('h2', { class: 'select-title' }, `${attr.title}`),
            createElement('div', { class: 'select-trigger' }, 
                createElement('span', { class: 'selected-value', textContent: 'Selecione o seu banco...' }),
                createElement('span', { className: 'msr', textContent: 'expand_more' })
            ),
            createElement('ul', { class: 'select-options-list' }, liElements)
        );
    } else if (type === 'contextMenu' && Array.isArray(attr.array)) {
        const oldMenu = document.querySelector('.contextMenu');
        if (oldMenu) oldMenu.remove();

        const liElements = attr.array.map(item => {
            if (item === 'hr') return createElement('hr', { class: 'menu-divider' });
            return createElement('li', { class: 'more-opt', textContent: item });
        });

        element = createElement('div', { id: attr.id || '', class: attr.class || 'contextMenu' },
            createElement('ul', { class: 'select-options-list' }, liElements)
        );

        element.style.position = 'fixed';
        element.style.visibility = 'hidden';
        
        document.body.appendChild(element);

        const menuWidth = element.offsetWidth;
        const menuHeight = element.offsetHeight;
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        let posX = parseFloat(window.my.left);
        let posY = parseFloat(window.my.top);

        if (posX + menuWidth > windowWidth) {
            posX = windowWidth - menuWidth - 10;
        }

        if (posY + menuHeight > windowHeight) {
            posY = windowHeight - menuHeight - 10;
        }

        element.style.left = `${Math.max(0, posX)}px`;
        element.style.top = `${Math.max(0, posY)}px`;
        element.style.zIndex = '9999';
        element.style.visibility = 'visible';

        element.addEventListener('click', e => {
            if (e.target.classList.contains('more-opt')) {
                const opcaoSelecionada = e.target.textContent;
                console.log(`Opção clicada: ${opcaoSelecionada}`);

                element.remove();
            }
        })
        setTimeout(() => {
            const handleOutsideClick = (event) => {
                if (!element.contains(event.target)) {
                    element.remove();
                    document.removeEventListener('pointerdown', handleOutsideClick);
                }
            };
            document.addEventListener('pointerdown', handleOutsideClick);
        }, 0);
    }

    return element;
};