window.setWallet = () => {
    const container = document.createDocumentFragment();

    const savedBankCode = load({ key: 'selectedBankCode' }) || '';
    console.log(savedBankCode)

    const activeBank = banks.find(bank => bank.code === String(savedBankCode));
    console.log(activeBank)

    const bankSelector = my('select', { id: 'bankSelector', class: 'selects', array: banks, title: 'Selecione o Banco:' });

    const displaySpan = bankSelector.querySelector('.selected-value');
    if (displaySpan && activeBank) {
        displaySpan.textContent = `${activeBank.code} - ${activeBank.name}`;
        console.log(`${activeBank.code} - ${activeBank.name}`)
    }
    
    const rawBalance = userInfo.banks[savedBankCode] || 0;

    const formattedBalance = rawBalance.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    const balance = createElement('h2', {}, 'Saldo:');

    const currentBalance = createElement('span', { class: 'current-balance brazilian-bank', textContent: formattedBalance });

    const others = createElement('div', { class: 'actions' }, 
        createElement('button', { class: 'btn-02' }, 
            createElement('span', { className: 'msr' }, 'savings'),
            'Reserva'
        ),
        createElement('button', { class: 'btn-02' }, 
            createElement('span', { className: 'msr' }, 'trending_up'),
            'Investimentos'
        ),
        createElement('button', { class: 'btn-02' }, 
            createElement('span', { className: 'msr' }, 'receipt_long'),
            'Extratos'
        ),
        createElement('button', { class: 'btn-02' }, 
            createElement('span', { className: 'msr' }, 'work'),
            'Trabalhos'
        )
    )

    const coins = createElement('h2', {}, 'Moedas Estrangeiras');

    const foreignCurrencies = createElement('section', { class: 'foreign-currencies' },
        createElement('span', { class: 'current-balance', innerHTML: `€ 1.500,00 - <strong>EUR (Euro) / União Europeia</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `$ 200,00 - <strong>USD (Dólar americano) / Estados Unidos</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `£ 0,00 - <strong>GBP (Libra esterlina) / Reino Unido</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `¥ 0,00 - <strong>JPY (Iene) / Japão</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `CHF 0,00 - <strong>CHF (Franco suíço) / Suíça</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `C$ 0,00 - <strong>CAD (Dólar canadense) / Canadá</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `A$ 0,00 - <strong>AUD (Dólar australiano) / Austrália</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `¥ 0,00 - <strong>CNY (Iuan) / China</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `$ 0,00 - <strong>ARS (Peso argentino) / Argentina</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `$ 0,00 - <strong>CLP (Peso chileno) / Chile</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `$ 0,00 - <strong>COP (Peso colombiano) / Colômbia</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `$U 0,00 - <strong>UYU (Peso uruguaio) / Uruguai</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `₲ 0,00 - <strong>PYG (Guarani) / Paraguai</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `$ 0,00 - <strong>MXN (Peso mexicano) / México</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `₽ 0,00 - <strong>RUB (Rublo russo) / Rússia</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `₹ 0,00 - <strong>INR (Rúpia indiana) / Índia</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `R 0,00 - <strong>ZAR (Rand) / África do Sul</strong>` }),
        createElement('span', { class: 'current-balance', innerHTML: `₩ 0,00 - <strong>KRW (Won sul-coreano) / Coreia do Sul</strong>` })
    );

    container.append(bankSelector, balance, currentBalance, others, coins, foreignCurrencies);
    return container;
}