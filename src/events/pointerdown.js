document.addEventListener("pointerdown", e => {
    const t = (e, seletor) => e.target.closest(seletor);
    
    if (t(e, '#hire')) profileType = 'customer';
    if (t(e, '#provide')) profileType = 'supplier';

    const loginBtn = t(e, '#loginButton');
    if (loginBtn && loginBtn.classList.contains('btn-01')) { 
        e.preventDefault();
        showElements = false;
        render('home');
        return;
    }

    const needItem = t(e, '#transportation, #food, #weatherForecast, #security', '#emergency', '#leisure');
    if (needItem) { 
        render(needItem.id);
        return;
    }

    if (t(e, '.toHome')) { 
        render('home');
        return;
    }

    const selectContainer = t(e, '.selects');
    
    if (selectContainer) {
        const list = selectContainer.querySelector('ul');
        if (list) {
            list.style.display = list.style.display === 'block' ? 'none' : 'block';
        }
    }

    if (!t(e, '.selects')) {
        const openLists = document.querySelectorAll('.select-options-list');
        
        openLists.forEach(list => {
            list.style.display = 'none';
        });
    }

    const clickedLi = t(e, '.selects li');
    
    if (clickedLi) {
        const selectContainer = clickedLi.closest('.selects');
        const displaySpan = selectContainer.querySelector('.selected-value');

        displaySpan.textContent = clickedLi.textContent;

        const bankCode = clickedLi.textContent.split(' - ')[0];
        console.log(bankCode);
        save([{ key: 'selectedBankCode', value: bankCode }]);

        const list = selectContainer.querySelector('ul');
        if (list) list.style.display = 'none';

        render('wallet');

        window.setModal('bankAcess', { bank: clickedLi.textContent });
    }

    if (t(e, '.brazilian-bank')) {
        setModal('bankProcess', { items: ['Pix', 'Pagamento', 'Separação', 'Recarga', 'Antecipação', 'Microcrédito', 'Crediário', 'DIT', 'PPS', 'Notas', 'Insights', 'Cashback', 'Planos', 'Portabilidade', 'Rendimentos', 'Pontos']});
    }

    if (t(e, '.close-post')) {
        const dad = e.target.closest('.post') || e.target.closest('.video')
        dad.classList.remove('full');
        return;
    }

    if (t(e, '.msg-more')) {
        my.left = `${e.clientX}px`;
        my.top = `${e.clientY}px`;
        my('contextMenu', { array: ['Fixar Conversa', 'Agrupar', 'hr', 'Editar Contato', 'hr', 'Excluir Conversa'] });
    }

    const postElement = t(e, '.post') || t(e, '.video'); 
    if (postElement) {
        if (!document.startViewTransition) {
            postElement.classList.add('full');
            return;
        }

        document.startViewTransition(() => {
            postElement.classList.add('full');
        });
    }

    const containerApp = t(e, '.container-app');
    if (containerApp) {
        const downloadBtn = t(e, '.app-download, .remove-app');
        const code = containerApp.id;
        
        if (downloadBtn) {
            e.preventDefault();
            e.stopPropagation();
            const appName = containerApp.querySelector('.app-name').textContent;
            const found = apps.find(a => a.name === appName);
            if (found) {
                found.status = found.status === 'active' ? 'inactive' : 'active';
                const appsState = apps.map(a => ({ name: a.name, status: a.status }));
                const saveFn = window.save || save;
                saveFn([{ key: 'installedApps', value: JSON.stringify(appsState) }]);
                render('apps');
            }
            return;
        }

        if (containerApp.classList.contains('active')) {
            containerApp.classList.add('full');

            if (code) {
                const currentApp = apps.find(a => a.code === +code);
                if (!currentApp) return;

                const fnName = `loadApp${code}`;

                if (typeof window[fnName] === "function") {
                    const appContentFragment = window[fnName](containerApp);
                    if (appContentFragment) {
                        containerApp.appendChild(appContentFragment);
                    }
                }
            }
        } else {
            containerApp.classList.toggle('full');
            const btn = containerApp.querySelector('button')
            if (btn) {
                btn.classList.toggle('btn-01');
                btn.classList.toggle('btn-04');
            }
        }
        return;
    }

    if (t(e, '.tabs button')) {
        const button = e.target.closest('button');

        if (button) {
            activeAppTab = button.id;
            render(button.id);
            alert(`${activeAppTab}, ${button.id}`)
        }
    }

    if (t(e, '#changeProfile')) {
        const container = e.target.closest('#changeProfile');
        const icon = container.querySelector('#change');
        const text = container.querySelector('h3');

        text.textContent =
            text.textContent === 'Perfil Pessoal'
                ? 'Perfil Profissional'
                : 'Perfil Pessoal';

        icon.style.animation = 'girar .5s linear forwards';

        setTimeout(() => {
            icon.style.animation = '';
        }, 500);
    }
});