window.defLogin = () => {
    const container = document.createDocumentFragment();

    const userGroup = createElement('div', { class: 'form-group' }, 
        createElement('label', { htmlFor: 'userInput', textContent: 'Usuário:', className: 'text-with-lightning' }),
        createElement('div', { class: 'input-container' }, 
            createElement('input', { type: 'text', id: 'userInput', placeholder: '000.000.000-00' })
        )
    );

    const passGroup = createElement('div', { class: 'form-group' }, 
        createElement('label', { htmlFor: 'passwordInput', textContent: 'Senha de Acesso:', className: 'text-with-lightning' }),
        createElement('div', { class: 'input-container' },
            createElement('input', { type: 'password', id: 'passwordInput', placeholder: 'Sua senha' })
        )
    );
    
    const loginButton = createElement('button', { textContent: 'Cadastrar-se', id: 'loginButton', class: 'btn-01' });

    container.append(userGroup, passGroup, loginButton);

    function validarCampos() {
        const userInput = userGroup.querySelector('#userInput');
        const passwordInput = passGroup.querySelector('#passwordInput');

        const foundUser = userInfo.acess.find(a => a.user === userInput.value.trim());
        const foundPassword = userInfo.acess.find(a => a.password === passwordInput.value.trim());

        if (foundUser && foundPassword) {
            loginButton.textContent = 'Entrar';
            loginButton.className = 'btn-01';
        } else {
            loginButton.textContent = 'Cadastrar-se';
            loginButton.className = 'btn-02';
        }
    }

    // Gerencia a máscara do CPF (Usuário)
    userGroup.querySelector('#userInput').addEventListener('input', e => {
        /*
        let value = e.target.value;

        value = value.replace(/\D/g, "");
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        value = value.replace(/(\d{3})(\d)/, "$1.$2");
        value = value.replace(/(\d{3})(\d)/, "$1.$2");
        value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

        e.target.value = value;*/
        validarCampos();
    });

    passGroup.querySelector('#passwordInput').addEventListener('input', validarCampos);

    return container;
}