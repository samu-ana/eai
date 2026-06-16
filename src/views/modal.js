window.setModal = (content, data = {}) => {
    const container = document.createDocumentFragment();
    let background = document.querySelector('.background-modal');

    if (background) background.remove(); 
    if (content === null) {
        background.remove();
        return;
    }

    background = createElement('div', { class: 'background-modal' });  

    const modalContent = createElement('div', { class: 'modal-content' });
    const form = createElement('form');

    if (content === 'bankAcess' && data.bank) {
        const label = createElement('label', { id: 'labelBankPassword', htmlFor: 'bankPassword', innerHTML: `Insira a senha do banco: <br> <span>${data.bank}</span>` });
        const password = createElement('input', { type: 'password', id: 'bankPassword', placeholder: '••••••', maxLength: 6 });

        const submitBtn = createElement('button', { type: 'submit', class: 'btn-01', textContent: 'Confirmar' });

        form.append(label, password, submitBtn);
    } else if (content === 'bankProcess' && data.items) {
        const options = createElement('div', { class: 'all-options' },
            data.items.map(i => {
                return createElement('button', { class: 'opt btn-03' }, i);
            })
        )

        setTimeout(() => {
            const handleOutsideClick = (event) => {
                if (!options.contains(event.target)) {
                    setModal(null)
                    document.removeEventListener('pointerdown', handleOutsideClick);
                }
            };
            document.addEventListener('pointerdown', handleOutsideClick);
        }, 0);

        form.appendChild(options);
    }

    modalContent.appendChild(form);
    background.appendChild(modalContent);
    container.appendChild(background);
    
    document.body.appendChild(container);
};