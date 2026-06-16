const canvas = document.getElementById('logoCanvas');
const ctx = canvas.getContext('2d');

// Configurações do traço da logo
ctx.lineWidth = 24;          // Espessura da linha (estilo moderno/bold)
ctx.lineCap = 'round';       // Pontas arredondadas nos encaixes
ctx.lineJoin = 'round';

// Ponto central do Canvas
const cx = 250;
const cy = 160;

// --- LAÇO ESQUERDO (Cor 1: Azul Escuro) ---
ctx.beginPath();
ctx.strokeStyle = '#1e3c72'; // Azul sólido
ctx.moveTo(cx, cy);          // Começa exatamente no centro
// Curva que faz a volta superior esquerda, contorna e volta por baixo até o centro
ctx.bezierCurveTo(cx - 150, cy - 120, cx - 150, cy + 120, cx, cy);
ctx.stroke();

// --- LAÇO DIREITO (Cor 2: Roxo Elétrico) ---
ctx.beginPath();
ctx.strokeStyle = '#7f00ff'; // Roxo sólido
ctx.moveTo(cx, cy);          // Começa no centro para cruzar perfeitamente
// Curva que faz a volta superior direita, contorna e volta por baixo até o centro
ctx.bezierCurveTo(cx + 150, cy - 120, cx + 150, cy + 120, cx, cy);
ctx.stroke();

// --- TEXTO DA MARCA "TudoAqui" ---
ctx.fillStyle = '#111111';   // Cor do texto quase preto moderno
ctx.font = 'bold 36px sans-serif'; // Fonte clean e minimalista
ctx.textAlign = 'center';
ctx.fillText('TudoAqui', cx, cy + 130);
