window.setApps = () => {
    const container = document.createDocumentFragment();

    const tabs = createElement('div', { class: 'tabs' }, 
        createElement('button', { id: 'shop_tab', class: 'btn-01' + (activeAppTab === 'shop_tab' ? ' active' : '') }, 'Loja de Aplicativos'),
        createElement('button', { id: 'download_tab', class: 'btn-01' + (activeAppTab === 'download_tab' ? ' active' : '') }, 'Baixados'),
    );
    container.appendChild(tabs);
    if (activeAppTab === 'shop_tab') {
        const subtitle = createElement('h2', { class: 'subtitle' }, 'Aplicativos EAI');

        const eaiApps = createElement('section', { class: 'app-section' }, 
            apps.filter(a => a.group === 'EAI').map(a => {
                return createElement('div', { class: 'container-app', id: a.code ? a.code : '' }, 
                    createElement('div', { class: 'app-head' },
                        createElement('div', { class: 'app-icon' }, 
                            a.img ? createElement('img', { src: `img/${a.img}`, alt: a.name }) : null
                        ),
                        createElement('div', { class: 'app-title'}, 
                            createElement('h3', { class: 'app-name' }, a.name),
                            createElement('span', { class: 'app-category' }, a.category),
                        ),
                        createElement('button', { class: 'btn-04 app-download' }, a.status === 'inactive' ? 'Baixar' : 'Remover')
                    ),
                    createElement('div', { class: 'app-body'}, 
                        createElement('h2', {}, 'Avaliação'),
                        createElement('span', { class: 'assessment'}, '★★★★ 4.8'),
                        createElement('h2', {}, 'Descrição'),
                        createElement('p', { innerHTML: a.desc})
                    ),
                )
            })
        );

        const subtitle2 = createElement('h2', { class: 'subtitle' }, 'Aplicativos');

        const appSection = createElement('section', { class: 'app-section' },
            apps.filter(a => a.group !== 'EAI').map(a => {
                return createElement('div', { class: 'container-app', id: a.code ? a.code : '' }, 
                    createElement('div', { class: 'app-head' },
                        createElement('div', { class: 'app-icon' }, 
                            a.img ? createElement('img', { src: `img/${a.img}`, alt: a.name }) : null
                        ),
                        createElement('div', { class: 'app-title'}, 
                            createElement('h3', { class: 'app-name' }, a.name),
                            createElement('span', { class: 'app-category' }, a.category),
                        ),
                        createElement('button', { class: 'btn-04 app-download' }, a.status === 'inactive' ? 'Baixar' : 'Remover')
                    ),
                    createElement('div', { class: 'app-body'}, 
                        createElement('p', { innerHTML: a.desc})
                    ),
                )
            })
        );

        container.append(subtitle, eaiApps, subtitle2, appSection);
    } else {
        const subtitle = createElement('h2', { class: 'subtitle' }, 'Seus aplicativos');

        const appSection = createElement('section', { class: 'app-section active' },
            apps.filter(a => a.status === 'active').map(a => {
                return createElement('div', { class: 'container-app active', id: a.code ? a.code : '' },
                    createElement('div', { class: 'app-content' }, 
                        createElement('span', { className: 'msr remove-app' }, 'remove'),
                        a.img ? createElement('img', { src: `img/${a.img}`, alt: a.name }) : null,
                        createElement('h3', { class: 'app-name' }, a.name)
                    ),
                )
            })
        );

        container.append(subtitle, appSection);
    }
    
    return container;
}