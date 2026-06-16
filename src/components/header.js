window.createHeader = (currentScreen) => {
    const displayPart = window.parts ? window.parts[0] : 'Usuário';
    let size = 100;

    const createElemFn = window.createElement || createElement;

    const logoCanvas = createElemFn('canvas', { 
        id: 'logoCanvas', 
        width: size,
        height: size 
    });

    const ctx = logoCanvas.getContext('2d');
    if (ctx) {
        let offset = 0;

        function desenharCaminhoInfinito(cx, cy) {
            ctx.moveTo(cx, cy);
            ctx.bezierCurveTo(cx - cx, cy - cy, cx - cx, cy + cy, cx, cy);
            ctx.bezierCurveTo(cx + cx, cy - cy, cx + cx, cy + cy, cx, cy);
        }

        function animarPulsoRoxo() {
            if (!document.body.contains(logoCanvas)) {
                return; 
            }

            ctx.clearRect(0, 0, size, size);

            ctx.lineWidth = size / 10;          
            ctx.lineCap = 'round';       
            ctx.lineJoin = 'round';

            const cx = size / 2;
            const cy = size / 2;
            const gradiente = ctx.createLinearGradient(30, 0, 0, 45);
            gradiente.addColorStop(0, '#140e41');
            gradiente.addColorStop(1, '#3d5a94');

            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.strokeStyle = gradiente; 
            desenharCaminhoInfinito(cx, cy);
            ctx.stroke();

            ctx.setLineDash([size / 2.5, size * 2.5]); 
            ctx.lineDashOffset = -offset;
            
            ctx.beginPath();
            ctx.strokeStyle = '#a628b9'; 
            desenharCaminhoInfinito(cx, cy);
            ctx.stroke();

            offset += 0.6; 

            requestAnimationFrame(animarPulsoRoxo);
        }

        // Inicia a animação apenas se o navegador estiver pronto
        requestAnimationFrame(animarPulsoRoxo);
    }

    const tabs = [
        ['home', 'Início'],
        ['wallet', 'Conta'],
        ['chat', 'Chat'],
        ['profile', 'Perfil']
    ];

    return createElemFn('header', {}, 
        createElemFn(
            'div',
            { id: 'title' },
            logoCanvas,
            createElemFn('h1', { className: 'greeting' }, displayPart),
            createElemFn('button', { id: 'changeProfile', className: 'btn-04'}, 
                createElemFn('span', { className: 'msr', id: 'change' }, 'sync'),
                createElemFn('h3', {}, 'Perfil Pessoal')
            )
        ),
        createElemFn('div', { id: 'searchArea' }, 
            createElemFn('div', { className: 'input-container' },
                createElemFn('input', { type: 'text', id: 'searchInput', placeholder: 'Buscar...' })
            ),
            createElemFn('span', { className: 'msr', textContent: 'search', id: 'searchIcon' })
        ),
        
        createElemFn(
            'div',
            { className: 'tabs', id: 'tabsHome' },
            ...tabs.map(([id, label]) => {
                console.log(activeAppTab);
                console.log(id);
                console.log(activeAppTab === id);

                return createElemFn(
                    'button',
                    {
                        className: activeAppTab === id ? 'active' : '',
                        id
                    },
                    label
                );
            })
        )
    );
};