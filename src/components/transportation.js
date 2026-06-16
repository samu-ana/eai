window.setTransportation = () => {
    const container = document.createDocumentFragment();

    const userCity = Object.values(busDatabase).find(c => c.cityName === userInfo.location.city);
    console.log(userCity);

    if (!userCity || !userCity.categories) {
        return createElement('section', {}, 'Cidade não encontrada ou sem ônibus cadastrados.');
    }

    const categoryTitles = {
        circular: "Ônibus Circulares",
        greenLine: "Linha Verde (VLP)",
        feeder: "Alimentadores / Shuttles",
        district: "Linhas Distritais / Rurais"
    };
    const categoriasDisponiveis = Object.entries(userCity.categories);

    container.append(
        createElement('section', {}, 
            createElement('h2', {}, 'Saldo Transporte Público'),
            createElement('span', { class: 'current-balance', textContent: userInfo.needs.transportation.public.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }) }),
            createElement('h2', {}, 'Saldo Transporte Privado'),
            createElement('span', { class: 'current-balance', textContent: userInfo.needs.transportation.private.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }) })
        ),
        createElement('section', { className: 'bus-schedule-container' }, 
            ...categoriasDisponiveis.map(([key, linesArray]) => {
                if (linesArray.length === 0) return null;
                return createElement('div', { id: `category-${key}`, className: 'bus-category-block' },
                    createElement('h2', { className: 'category-title' }, categoryTitles[key] || key),
            
                    ...linesArray.map(bus => {
                        return createElement('div', { id: `line-${bus.line}`, className: 'bus-card' }, 
                            `${bus.line} - ${bus.route.split(' / ')[0]}`
                        );
                    })
                );
            }).filter(el => el !== null)
        ), createElement('section', {}, 
            createElement('h2', {}, 'Veículos')
        )
    )

    return container
}