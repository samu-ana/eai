const paths = [
    'views/dynamic_main', 'views/modal', 'context', 'data_base', 'constructor', 'events/pointerdown', 
    'events/scroll', 'components/login', 'components/home', 'components/bus',
    'components/header', 'components/taskbar', 'components/wallet',
    'components/needs', 'components/recent', 'components/profile', 
    'components/chat', 'components/apps', 'apps/app4',
    'components/transportation', 'components/canvas',
];

// localStorage.clear();
// localStorage.removeItem('generated_codes');

let links = {}; 
let loadedCount = 0;
let showElements = false;
let activeAppTab = 'apps';
let profileType = 'customer';

for (let p = 0; p < paths.length; p++) {
    const script = document.createElement('script');
    script.src = `src/${paths[p]}.js`;
    script.async = false;
    
    script.onload = () => {
        loadedCount++;
        if (loadedCount === paths.length) {
            init();
        }
    };

    script.onerror = () => {
        console.error(`[ERRO CRÍTICO]: Falha ao baixar o script src/${paths[p]}.js`);
    };
    
    document.head.appendChild(script);
}

function init() {
    links = {
        login: () => (typeof defLogin === 'function' ? defLogin() : (window.defLogin ? window.defLogin() : null)),
        home: () => {
            return window.setHome ? window.setHome() : null;
        },
        wallet: () => window.setWallet ? window.setWallet() : null,
        account: () => window.setProfile ? window.setProfile() : null,
        chat: () => window.setChat ? window.setChat() : null,
        apps: () => window.setApps ? window.setApps() : null,
        transportation: () => window.setTransportation ? window.setTransportation() : null,
    };

    const loadFn = window.load || load;
    let ss = typeof loadFn === 'function' ? loadFn({ key: 'savedScreen' }) : null;

    if (!ss || ss === 'undefined' || ss === 'null') {
        ss = 'login';
    }
    
    render(ss);
}
