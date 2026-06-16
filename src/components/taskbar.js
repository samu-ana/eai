window.createTaskbar = (currentScreen) => {
    return createElement('div', { id: 'taskbar' },
        createElement('ul', {}, 
            createElement('li', { class: `taskbar-item ${currentScreen === 'apps' ? 'active' : ''}`, id: 'apps'}, 
                createElement('span', { className: 'msr', textContent: 'apps' }),
                'Apps'
            ),
            createElement('li', { class: `taskbar-item ${currentScreen === 'chat' ? 'active' : ''}`, id: 'chat'}, 
                createElement('span', { className: 'msr', textContent: 'chat' }),
                'Chat'
            ),
            createElement('li', { class: `taskbar-item ${currentScreen === 'add' ? 'active' : ''}`, id: 'add'}, 
                createElement('span', { className: 'msr', textContent: 'add_circle' }),
                'Criar'
            ),
            createElement('li', { class: `taskbar-item ${currentScreen === 'wallet' ? 'active' : ''}`, id: 'wallet'}, 
                createElement('span', { className: 'msr', textContent: 'wallet' }),
                'Conta'
            ),
            createElement('li', { class: `taskbar-item ${currentScreen === 'account' ? 'active' : ''}`, id: 'account' }, 
                createElement('span', { className: 'msr', textContent: 'account_circle' }),
                'Perfil'
            )
        )
    )
}