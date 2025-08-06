// Configurações otimizadas
const bolhas = [];
const config = {
  quantidade: 40, // Número reduzido de bolhas
  cores: [
    [0, 200, 255, 120], // Ciano
    [100, 220, 255, 100] // Ciano claro
  ],
  tamanho: {
    min: 3,
    max: 8
  },
  velocidade: {
    min: 0.8,
    max: 2
  }
};

function setup() {
  const canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0, 0);
  canvas.style('z-index', '-1');
  
  // Cria bolhas otimizadas
  for (let i = 0; i < config.quantidade; i++) {
    bolhas.push({
      x: random(width),
      y: random(height, height + 100),
      r: random(config.tamanho.min, config.tamanho.max),
      vel: random(config.velocidade.min, config.velocidade.max),
      cor: random(config.cores),
      oscilacao: random(0.5, 1.5)
    });
  }
}

function draw() {
  clear(); // Mais performático que background()
  
  // Desenha bolhas
  noStroke();
  for (let i = 0; i < bolhas.length; i++) {
    const b = bolhas[i];
    
    // Atualiza posição
    b.y -= b.vel;
    b.x += sin(frameCount * 0.05 + i) * b.oscilacao;
    
    // Reinicia bolha se sair da tela
    if (b.y < -b.r * 2) {
      b.y = height + b.r;
      b.x = random(width);
    }
    
    // Desenha bolha
    fill(...b.cor);
    circle(b.x, b.y, b.r * 2);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}