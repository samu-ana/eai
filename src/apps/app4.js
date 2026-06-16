function loadApp229038(parent) {
    const elementToKeep = parent.querySelector('.app-content');
    const container = document.createDocumentFragment();

    if (elementToKeep) {
        container.appendChild(elementToKeep);
    }

    const header = createElement('div', { class: 'oa-header' }, 
        createElement('h1', { id: 'greatings', innerHTML: `Seja bem vindo ao <span>Seu Jeito</span>, ${firstName}` }),
        createElement('span', { class: 'profile-type' }, `Perfil: ${profileType === 'supplier' ? 'Fornecedor' : 'Cliente'}`),
        createElement('div', { id: 'search-area' }, 
            createElement('div', { class: 'input-container' },
                createElement('input', { type: 'text', id: 'searchInput', placeholder: 'Buscar no aplicativo...' })
            ),
            createElement('span', { className: 'msr', textContent: 'search', id: 'searchIcon' })
        )
    );

    const shortcut = createElement('section', { class: 'shortcut' }, 
        ...Object.entries(buttons).map(([key, value]) => {
            return createElement('button', { class: `btn-01 ${
                key === 'hire' && profileType === 'customer' ? 'active' : 
                key === 'provide' && profileType === 'supplier' ? 'active' : ''
            }`, id: key, textContent: value }, 
            createElement('span', { className: 'msr' }, 'info')
            );
        })
    );

    container.append(header, shortcut);

    parent.innerHTML = '';

    return container;
}