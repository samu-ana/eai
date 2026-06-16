function save(items = []) {
    items.forEach(i => {
        localStorage.setItem(i.key, i.value);
    });
}

function load(item) {
    const value = localStorage.getItem(item.key);
    
    if (value === null) return null;
    
    try {
        return JSON.parse(value);
    } catch (e) {
        return value;
    }
}

function generateUniqueCode(config = {}) {
    const length = config.length || 12;
    const numbersOnly = config.numbersOnly || false;

    const numbers = '0123456789';
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const availableCharacters = numbersOnly ? numbers : (numbers + letters);

    let result = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableCharacters.length);
        result += availableCharacters.charAt(randomIndex);
    }

    return result;
}

function generateAndSaveCode(config = {}) {
    const STORAGE_KEY = 'generated_codes';
    const existingCodes = load({ key: STORAGE_KEY }) || [];
    
    let newCode;
    let attempts = 0;
    const maxAttempts = 20000;

    do {
        newCode = generateUniqueCode(config);
        attempts++;
        
        if (attempts > maxAttempts) {
            throw new Error("Could not generate a unique code. Try increasing the length.");
        }
    } while (existingCodes.includes(newCode));

    existingCodes.push(newCode);
    save([
        { key: STORAGE_KEY, value: JSON.stringify(existingCodes) }
    ]);

    const historico = load({ key: 'generated_codes' });
    console.log("Histórico completo de códigos salvos:", historico);

    return newCode;
}
