window.setRecents = () => {
    // Busca userInfo diretamente do escopo global de forma segura
    const info = window.userInfo || {};
    const recentData = info.recent ? Object.entries(info.recent) : [];

    return createElement('section', { id: 'recent' }, 
        createElement('h2', { textContent: 'Acessos Recentes' }),
        createElement('ul', {}, 
            ...recentData.map(([key, appName]) => {
                const names = {
                    transport: 'Transporte',
                    message: 'Mensagem',
                    time: 'Tempo'
                };

                return createElement('li', { className: 'recent-item' }, // Use className em vez de class
                    createElement('span', { textContent: names[key] || ' ' }),
                    createElement('span', { textContent: appName })
                );
            })
        )
    );
};