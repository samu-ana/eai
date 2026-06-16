window.setNeeds = () => {
    return createElement('section', { id: 'needs' }, 
        createElement('h2', { textContent: 'Necessidades' }),
        createElement('ul', {}, 
            createElement('li', { id: 'transportation' }, 
                createElement('span', { className: 'msr', textContent: 'directions_bus' }),
                'Transporte'
            ),
            createElement('li', { id: 'food' }, 
                createElement('span', { className: 'msr', textContent: 'restaurant' }),
                'Alimentação'
            ),
            createElement('li', { id: 'weatherForecast' }, 
                createElement('span', { className: 'msr', textContent: 'thermostat' }),
                'Tempo'
            ),
            createElement('li', { id: 'security' }, 
                createElement('span', { className: 'msr', textContent: 'shield' }),
                'Segurança'
            ),
            createElement('li', { id: 'emergency' }, 
                createElement('span', { className: 'msr', textContent: 'e911_emergency' }),
                'Emergência'
            ),
            createElement('li', { id: 'leisure' }, 
                createElement('span', { className: 'msr', textContent: 'sports_esports' }),
                'Lazer'
            ),
        )
    )
}