
/*
00000000000000000000000000000000 User Informations 00000000000000000000000000000000
*/

const userInfo = {
    name: 'Samuel Henrique Mendes da Silva',
    socialName: '@samu.u.el',
    location: {
        address: 'Rua Pedro Tursi',
        number: 220,
        apartmentNumber: 'Apto 93',
        neighborhood: 'Jardim Satélite',
        city: 'São José dos Campos',
        state: 'São Paulo',
        country: 'Brasil',
        cep: 12230075
    },
    acess: [
        { user: '47336972870', password: 'Sh@135790' },
        { bankPassword: 4569 }
    ],
    recent: {
        transport: 'Uber',
        message: 'Whatsapp',
        time: 'Previsão'
    },
    banks: {
        237: 2340
    },
    needs: {
        transportation: {
            public: 256,
            private: -20
        }
    }
};

const parts = userInfo.name.split(' ');
const firstName = `${parts[0]} ${parts[1]}`;

const banks = [
    { code: "001", name: "Banco do Brasil S.A." },
    { code: "104", name: "Caixa Econômica Federal" },
    { code: "341", name: "Itaú Unibanco S.A." },
    { code: "237", name: "Banco Bradesco S.A." },
    { code: "033", name: "Banco Santander (Brasil) S.A." },
    { code: "260", name: "Nu Pagamentos S.A. (Nubank)" },
    { code: "077", name: "Banco Inter S.A." },
    { code: "336", name: "Banco C6 S.A. (C6 Bank)" },
    { code: "380", name: "PicPay Instituição de Pagamento S.A." },
    { code: "290", name: "PagBank PagSeguro Instituição de Pagamento S.A." },
    { code: "323", name: "Mercado Pago Instituição de Pagamento Ltda." },
    { code: "756", name: "Banco Cooperativo Sicoob S.A." },
    { code: "748", name: "Banco Cooperativo Sicredi S.A." },
    { code: "041", name: "Banco do Estado do Rio Grande do Sul S.A. (Banrisul)" },
    { code: "070", name: "Banco de Brasília S.A. (BRB)" },
    { code: "422", name: "Banco Safra S.A." },
    { code: "655", name: "Banco Votorantim S.A. (BV)" },
    { code: "212", name: "Banco Original S.A." },
    { code: "021", name: "Banco Banestes S.A." },
    { code: "037", name: "Banco do Estado do Pará S.A. (Banpará)" },
    { code: "047", name: "Banco do Estado de Sergipe S.A. (Banese)" },
    { code: "623", name: "Banco Pan S.A." },
    { code: "633", name: "Banco Rendimento S.A." },
    { code: "739", name: "Banco Cetelem S.A." },
    { code: "074", name: "Banco J. Safra S.A." },
    { code: "243", name: "Banco Máxima S.A." },
    { code: "096", name: "Banco B3 S.A." },
    { code: "318", name: "Banco BMG S.A." },
    { code: "752", name: "Banco BNP Paribas Brasil S.A." },
    { code: "107", name: "Banco BBM S.A." },
    { code: "611", name: "Banco Paulista S.A." },
    { code: "012", name: "Banco Inbursa S.A." },
    { code: "604", name: "Banco Industrial do Brasil S.A." },
    { code: "653", name: "Banco Indusval S.A." },
    { code: "085", name: "Cooperativa Central de Crédito Ailos" },
    { code: "099", name: "UNIPRIME CENTRAL - Central National de Cooperativas de Crédito" },
    { code: "136", name: "Unicred do Brasil" },
    { code: "536", name: "Neon Pagamentos S.A." },
    { code: "197", name: "Stone Co. (Stone Pagamentos)" },
    { code: "208", name: "Banco BTG Pactual S.A." }
];

const postDatas = [
    {
        user: userInfo.socialName, 
        title: 'Camudongo', 
        description: 'Veja agora um grande animal!',
        file: 'url_da_imagem.jpg', 
        tags: 'animal fofo camudongo myy cute', 
        code: generateAndSaveCode({ length: 8, numbersOnly: false }),
        type: 'img',
        date: '20/04/2026 14:50'
    },
    {
        user: userInfo.socialName, 
        title: 'Segundo Post', 
        description: 'Outra descrição aqui.',
        file: 'outra_imagem.jpg', 
        tags: 'tag1 tag2', 
        code: generateAndSaveCode({ length: 8, numbersOnly: false }),
        type: 'img',
        date: '13/03/2026 15:03'
    },
    {
        user: userInfo.socialName, 
        title: 'Video de Mentirinha', 
        description: 'Descrição do vídeo.',
        file: 'outra_imagem.jpg', 
        tags: 'tag1 tag2', 
        code: generateAndSaveCode({ length: 8, numbersOnly: false }),
        type: 'video',
        date: '14/04/2026 12:13'
    },
];

const contacts = [
    {
        number: '11999991111',
        name: 'Amor',
        messages: [
            {
                date: '02/06/2026 09:30',
                content: 'Enviei as novas cores do tema escuro no Figma. Consegue aplicar na folha de estilos?',
                type: 'msg',
                status: 'check'
            },
            {
                date: '10/06/2026 20:45',
                content: 'Oi amor!',
                type: 'msg',
                status: 'check'
            },
        ]
    },
    {
        number: '21988882222',
        name: 'Carlos Eduardo (Tech Lead)',
        messages: [
            {
                date: '02/06/2026 11:15',
                content: 'Samuel, precisamos revisar aquele bug de vazamento de memória no carregamento dos scripts.',
                type: 'msg',
                status: 'check'
            }
        ]
    },
    {
        number: '19977773333',
        name: 'Mariana Costa',
        messages: [
            {
                date: '02/06/2026 14:02',
                content: 'Tudo certo para a nossa reunião de alinhamento às 16h?',
                type: 'msg',
                status: 'timer'
            }
        ]
    },
    {
        number: '31966664444',
        name: 'Grupo de Estudos Dev',
        messages: [
            {
                date: '02/06/2026 17:45',
                content: 'Alguém já usou DocumentFragment para gerenciar estados complexos de rotas nativas?',
                type: 'msg',
                status: 'pending'
            }
        ]
    },
    {
        number: '12955555555',
        name: 'Suporte DevBank',
        messages: [
            {
                date: '02/06/2026 21:10',
                content: 'Sua solicitação de integração com a API de carteira digital (Wallet) foi aprovada.',
                type: 'msg',
                status: 'check'
            }
        ]
    }
];

const busDatabase = {
    sjc: {
        cityName: "São José dos Campos",
        categories: {
            circular: [
                { line: "123", route: "Minas Gerais / Jd. Augusta", operator: "Consórcio 123", type: "Urbano / Circular" },
                { line: "124", route: "Buquirinha II / Av. Dr. João Guilhermino", operator: "Consórcio 123", type: "Urbano / Circular" },
                { line: "128", route: "Urbanova-Colinas / Terminal Central", operator: "Consórcio 123", type: "Urbano / Circular" },
                { line: "240", route: "Novo Horizonte / Campo dos Alemães", operator: "Consórcio 123", type: "Linha Troncal / Alta Demanda" },
                { line: "304", route: "Colonial / Praça Afonso Pena", operator: "Consórcio 123", type: "Urbano / Circular" },
                { line: "307", route: "Jardim Morumbi / Terminal Central", operator: "Consórcio 123", type: "Urbano / Circular" },
                { line: "308", route: "Terminal Central / Bosque dos Eucaliptos", operator: "Consórcio 123", type: "Urbano / Circular" }
            ],
            greenLine: [
                { line: "LV01", route: "Estação Sul / Centro (Linha Verde)", operator: "Prefeitura SJC", type: "BRT / VLP 100% Elétrico" },
                { line: "LV02", route: "Estação Sul / Rodoviária (Linha Verde)", operator: "Prefeitura SJC", type: "BRT / VLP 100% Elétrico" }
            ],
            feeder: [
                { line: "ALT 10", route: "Alimentadora Jaguari / Vila Dirce", operator: "Consórcio 123", type: "Alimentador / Shuttle" },
                { line: "ALT 11", route: "Alimentadora Vargem Grande / Alto da Ponte", operator: "Consórcio 123", type: "Alimentador / Shuttle" }
            ],
            district: [
                { line: "130A", route: "São Francisco Xavier / Cachoeira do Roncador", operator: "Consórcio 123", type: "Distrital / Rural Longo Percurso" },
                { line: "130B", route: "Cachoeira do Roncador / Centro de São José dos Campos", operator: "Consórcio 123", type: "Distrital / Rural Longo Percurso" }
            ]
        }
    },
    jacarei: {
        cityName: "Jacareí",
        categories: {
            circular: [
                { line: "01", route: "Vila Branca / Santa Paula", operator: "JTU (Jacareí Transporte Urbano)", type: "Urbano / Circular" },
                { line: "02", route: "Campo Grande (via Jardim do Vale)", operator: "JTU", type: "Urbano / Circular" },
                { line: "03", route: "Parque Meia Lua / Centro", operator: "JTU", type: "Urbano / Circular" },
                { line: "05", route: "Cidade Salvador / Centro", operator: "JTU", type: "Urbano / Circular" },
                { line: "06", route: "Parque Califórnia / Centro", operator: "JTU", type: "Urbano / Circular" },
                { line: "15", route: "Bandeira Branca / Centro", operator: "JTU", type: "Urbano / Circular" },
                { line: "23", route: "Jardim Luíza / Nova Jacareí", operator: "JTU", type: "Urbano / Circular" }
            ],
            district: [
                { line: "81", route: "Bairro do Remédio / Terminal Central", operator: "JTU", type: "Rural / Alimentador Distrital" },
                { line: "82", route: "Parateí / Terminal Central", operator: "JTU", type: "Rural / Alimentador Distrital" },
                { line: "83", route: "Recanto dos Pássaros / Terminal Central", operator: "JTU", type: "Rural / Alimentador Distrital" }
            ]
        }
    },
    intermunicipal: {
        categoryName: "Linhas Intermunicipais (EMTU)",
        lines: [
            { line: "5114", route: "Jacareí (Rodoviária) / SJC (Terminal Rodoviário Frederico Ozanam)", operator: "Pássaro Marron / EMTU", type: "Comum Intermunicipal" },
            { line: "5116", route: "Jacareí (Centro) / SJC (Terminal Rodoviário Frederico Ozanam)", operator: "Pássaro Marron / EMTU", type: "Comum Intermunicipal" },
            { line: "5118", route: "Jacareí (Parque Meia Lua) / SJC (Terminal Rodoviário Frederico Ozanam)", operator: "Viação Jacareí / EMTU", type: "Comum Intermunicipal" }
        ]
    }
};

const buttons229038 = [
    { 
        id: 'hire',
        content: 'Contratar',
        desc: 'Encontre profissionais qualificados para sua casa.'
    }, 
    { 
        id: 'provide',
        content: 'Fornecer',
        desc: 'Ofereça seus serviços e aumente sua renda.' 
    }, 
    { 
        id: 'calculator',
        content: 'Calculadora',
        desc: 'Simule o valor estimado do serviço na hora.' 
    }, 
    { 
        id: 'insurance',
        content: 'Seguro',
        desc: 'Proteção e garantia para você e sua casa.' 
    }, 
    { 
        id: 'emergency',
        content: 'Emergência',
        desc: 'Chame um profissional para atendimento imediato.' 
    }, 
    { 
        id: 'routine',
        content: 'Rotina',
        desc: 'Agende serviços recorrentes automaticamente.' 
    } 
];

const apps = [
    {  
        group: 'EAI',
        name: 'Coma Bem!',
        category: 'Comida',
        status: 'active',
        img: 'icone-coma-bem.png',
        desc: 'Sua fome não pode esperar. O seu prato favorito, onde você estiver.O Coma Bem é o aplicativo de delivery que conecta você aos melhores restaurantes, lanchonetes, mercados e padarias da sua região de forma simples, rápida e inteligente. Seja para aquele almoço corrido no trabalho, o jantar especial em família ou aquele lanche da madrugada, nós entregamos felicidade em forma de sabor.<ol><li><strong>Variedade Infinita:</strong> Encontre desde a marmita caseira do dia a dia até culinária japonesa, hambúrgueres artesanais, pizzas, opções saudáveis, veganas e muito mais.<li><strong>Cupom e Economia Todo Dia:</strong> Aproveite promoções exclusivas, entrega grátis em diversos estabelecimentos e cupons de desconto diários que cabem no seu bolso.<li><strong>Mercado na Sua Mão:</strong> Acabou o ingrediente da receita ou faltou a bebida para o churrasco? Faça compras de mercado diretamente pelo app e receba em minutos.<li><strong>Acompanhamento em Tempo Real:</strong> Fique por dentro de cada etapa do seu pedido. Siba exatamente quando a comida está sendo preparada e acompanhe o mapa do entregador até a sua porta.<li><strong>Pagamento Simples e Seguro:</strong> Pague direto pelo app com Pix, cartões de crédito/débito, vale-refeição ou opte por pagar na entrega. Você escolhe.</ol>',
        code: generateAndSaveCode({ length: 6, numbersOnly: true })
    },
    {  
        group: 'EAI',
        name: 'Serviços Agilizados',
        category: 'Organização',
        status: 'inactive',
        img: 'icone-servicos-agilizados.png',
        code: generateAndSaveCode({ length: 6, numbersOnly: true })
    },
    {  
        group: 'EAI',
        name: 'Alufer',
        category: 'Venda',
        status: 'inactive',
        img: 'icone-af.png',
        code: generateAndSaveCode({ length: 6, numbersOnly: true })
    },
    {  
        group: 'EAI',
        name: 'Seu Jeito',
        category: 'Venda',
        status: 'inactive',
        img: 'icone-seu-jeito.png',
        code: generateAndSaveCode({ length: 6, numbersOnly: true })
    },
    {  
        group: '',
        name: 'Spotify',
        category: 'Música',
        code: generateAndSaveCode({ length: 6, numbersOnly: true })
    },
];

const savedAppsStatus = window.load ? window.load({ key: 'installedApps' }) : null;

if (savedAppsStatus && Array.isArray(savedAppsStatus)) {
    apps.forEach(app => {
        const savedData = savedAppsStatus.find(s => s.name === app.name);
        if (savedData) {
            app.status = savedData.status;
        }
    });
}

window.userInfo = userInfo;
window.parts = parts;
window.firstName = firstName;
window.banks = banks;
window.postDatas = postDatas;
window.contacts = contacts;
