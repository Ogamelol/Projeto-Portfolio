const CONFIG = {
  largura: 640,
  altura: 480,
  mapaInicial: "inicial",
  corFundo: "#9ccf8a",       
  margemEntrada: 30,         
  margemInteracao: 8,        
  duracaoFade: 500,    
  musica: "assets/File_Select.m4a",  
  volumeMusica: 0.5,
  paginainicial: "index.html", 
};

const musica = new Audio(CONFIG.musica);
musica.loop = true;
musica.volume = CONFIG.volumeMusica;

function tocarMusica() {
  if (musica.paused) musica.play().catch(() => {});
}
document.addEventListener("pointerdown", tocarMusica);
document.addEventListener("keydown", tocarMusica);

const JOGADOR = {
  x: 100,                    
  y: 240,
  velocidade: 3,             
  largura: 40,
  altura: 40,
  olhaPara: "esquerda",     
};

const ANIMACOES = {
  parado:  { frames: ["assets/R1.png", "assets/R2.png"], fps: 2 },
  andando: { frames: ["assets/R3.png", "assets/R2.png",
                      "assets/R3.png", "assets/R1.png"], fps: 8 },
};


const MAPAS = {
  inicial: {
    fundo: "assets/inicial.png",
    saidas: { direita: "floresta1" },
  },

  floresta1: {
    fundo: "assets/mapa2.png",
    saidas: { esquerda: "inicial", direita: "floresta2", cima: "subida1" },
  },
  
  subida1: {
    fundo: "assets/subida.png",
    saidas: { baixo: "floresta1", cima: "entrada1" },
  },
  
  entrada1: {
    fundo: "assets/entrada.png",
    saidas: { baixo: "subida1" },
    objetos: [ 
    { imagem: "assets/buraco.png", x: 320, y: 240, largura: 40, altura: 40, rotulo: "Entrar", irPara: "toca1" },
    ],
  },
  
  floresta2: {
    fundo: "assets/mapa2.png",
    saidas: { esquerda: "floresta1", direita: "floresta3", cima: "subida2" },
  },
  
  subida2: {
    fundo: "assets/subida.png",
    saidas: { baixo: "floresta2", cima: "entrada2" },
  },
  
  entrada2: {
    fundo: "assets/entrada.png",
    saidas: { baixo: "subida2" },
    objetos: [ { imagem: "assets/buraco.png", x: 320, y: 240, largura: 40, altura: 40, rotulo: "Entrar", irPara: "toca2"},
    ],
  },
  
    floresta3: {
    fundo: "assets/mapa2.png",
    saidas: { esquerda: "floresta2", direita: "floresta4", cima: "subida3" },
  },
  
  subida3: {
    fundo: "assets/subida.png",
    saidas: { baixo: "floresta3", cima: "entrada3" },
  },
  
  entrada3: {
    fundo: "assets/entrada.png",
    saidas: { baixo: "subida3" },
    objetos: [ { imagem: "assets/buraco.png", x: 320, y: 240, largura: 40, altura: 40, rotulo: "Entrar", irPara: "toca3"},
    ],
  },
  
  floresta4: {
    fundo: "assets/mapa2.png",
    saidas: { esquerda: "floresta3", direita: "floresta5", cima: "subida4" },
  },
  
  subida4: {
    fundo: "assets/subida.png",
    saidas: { baixo: "floresta4", cima: "entrada4" },
  },
  
  entrada4: {
    fundo: "assets/entrada.png",
    saidas: { baixo: "subida4" },
    objetos: [ { imagem: "assets/buraco.png", x: 320, y: 240, largura: 40, altura: 40, rotulo: "Entrar", irPara: "toca4"},
    ],
  },
  
  floresta5: {
    fundo: "assets/mapa3.png",
    saidas: { esquerda: "floresta4", cima: "subida5" },
  },
  
  subida5: {
    fundo: "assets/subida.png",
    saidas: { baixo: "floresta5", cima: "entrada5" },
  },
  
  entrada5: {
    fundo: "assets/entrada.png",
    saidas: { baixo: "subida5" },
    objetos: [ 
    { imagem: "assets/buraco.png", x: 320, y: 240, largura: 40, altura: 40, rotulo: "Entrar", irPara: "toca5"},
    ],
  },

  toca1: {
    fundo: "assets/toca.png",
    entrada: { x: 320, y: 340 },
    objetos: [
      { imagem: "assets/saida.jpg",   x: 320, y: 440, largura: 40, altura: 40, rotulo: "Sair", voltar: true },
      { imagem: "assets/caderno.png", x: 320, y: 80, largura: 40, altura: 40, rotulo: "Ler",  livro: "livro1" },
    ],
  },
  
  toca2: {
    fundo: "assets/toca.png",
    entrada: { x: 320, y: 340 },
    objetos: [
      { imagem: "assets/saida.jpg",   x: 320, y: 440, largura: 40, altura: 40, rotulo: "Sair", voltar: true },
      { imagem: "assets/caderno.png", x: 320, y: 80, largura: 40, altura: 40, rotulo: "Ler",  livro: "livro2" },
    ],
  },
  
  toca3: {
    fundo: "assets/toca.png",
    entrada: { x: 320, y: 340 },
    objetos: [
      { imagem: "assets/saida.jpg",   x: 320, y: 440, largura: 40, altura: 40, rotulo: "Sair", voltar: true },
      { imagem: "assets/caderno.png", x: 320, y: 80, largura: 40, altura: 40, rotulo: "Ler",  livro: "livro3" },
    ],
  },
  
  toca4: {
    fundo: "assets/toca.png",
    entrada: { x: 320, y: 340 },
    objetos: [
      { imagem: "assets/saida.jpg",   x: 320, y: 440, largura: 40, altura: 40, rotulo: "Sair", voltar: true },
      { imagem: "assets/caderno.png", x: 320, y: 80, largura: 40, altura: 40, rotulo: "Ler",  livro: "livro4" },
    ],
  },
  
  toca5: {
    fundo: "assets/toca.png",
    entrada: { x: 320, y: 340 },
    objetos: [
      { imagem: "assets/saida.jpg",   x: 320, y: 440, largura: 40, altura: 40, rotulo: "Sair", voltar: true },
      { imagem: "assets/caderno.png", x: 320, y: 80, largura: 40, altura: 40, rotulo: "Ler",  livro: "livro5" },
    ],
  },
  
};





                                     
const LIVROS = {
  livro1: [
    { titulo: "Projeto 1" },
    { texto: "Nome: Projeto Contador" },
    { texto: "Aluno: André Miguel" },
    { texto: "Objetivo: Criar um Contador para o dia 09/10 e inventar um evento para esse mesmo dia para um projeto da escola" },
    { texto: "Tecnologias: HTML, CSS, JS" },
    { texto: "O que aprendeu: Aprendi mais sobre como funciona a programação tanto do HTML quanto do CSS, além de ter treinado mais e descoberto novas funcionalidades das duas programações, também aprendi um pouco mais como usar o Github." },
    { texto: "Dificuldades: As dificuldades foram em grande parte fora do projeto, dado a problemas que não estavam no meu controle e atrasaram a conclusão, com esses erros aprendi mais sobre dar importância para alguns projetos e administração de tempo, apesar de ser algo que ainda tenha que trabalhar. Outra dificuldade foi para descobrir como resolver alguns erros e bugs no código que me mantiveram parado por algum tempo" },
    { texto: "Como resolveu: Com a ajuda e orientação de colegas e apoio de família, pude resolver os problemas que eu não era capaz de resolver sozinho, auxiliaram dando dicas, fornecendo recursos e até mesmo me tirando de tarefas para que o projeto fosse concluído. Quanto ao outro problema, resolvi ele analisando mais profundamente o código e testando várias vezes outros métodos para chegar ao resultado que eu queria, sempre checando vídeos e sites." },
    { imagem: "assets/A1.jpg" },
    { imagem: "assets/A2.jpg" }
  
  
  ],
  livro2: [
    { titulo: "Projeto 2" },
    { texto: "Nome: Projeto Contador" },
    { texto: "Aluno: Guilherme Carvalho" },
    { texto: "Objetivo: Eu queria fazer um contador usando a estética do jogo Undertale, tanto na fonte quanto nos botões" },
    { texto: "Tecnogias: HTMl, CSs" },
    { texto: "O que aprendeu: Eu aprendi a colocar contadores e fontes em sites" },
    { texto: "Dificuldades: A única dificuldade como eu já disse foi colocar a fonte pq ela não é nativa do Vscode" },
    { texto: "Como resolveu: eu precisei mudar o tipo de arquivo que ela era para ela ser reconhecida pelo vscode" },
    { imagem: "assets/GC1.jpg" },
    { imagem: "assets/GC2.jpg" },
  ],
  livro3: [
    { titulo: "Projeto 3" },
    { texto: "Nome: Teste do polígrafo" },
    { texto: "Aluno: Kauan França" },
    { texto: "Objetivo: Criar um site com perguntas de investigação policial que apresenta um resultado de acordo com as respostas do usuário." },
    { texto: "Tecnologias: HTMl, CSS, JS" },
    { texto: "O que aprendi: Aprendi a utilizar HTML, CSS e JavaScript para criar um site interativo. (nota do Gustavo: ele nao tá brincando, ele de fato só aprendeu aqui)" },
    { texto: "Dificuldades: Tive mais dificuldade com o CSS, principalmente na aparência e organização do site." },
    { texto: "Como resolveu: Fui testando alterações e buscando ajuda até conseguir melhorar o visual do projeto." },
    { imagem: "assets/CF1.jpg" },
    { imagem: "assets/CF2.jpg" },
  ],
  livro4: [
    { titulo: "Projeto 4" },
    { texto: "Nome: The Great Deduction" },
    { texto: "Aluno: Gustavo Félix" },
    { texto: "Tecnologias: HTML, CSS, JS" },
    { texto: "O que aprendeu: Bom, foram tecnicamente 6 dias trabalhando apenas, mas o tanto que eu desenvolvi nesse tempo foi fabuloso. Foi minha primeira tentativa criando todos os assets que eu usaria, também foi minha primeira tentativa fazendo um jogo em geral, além do fato de como ele foi feito. Toda a lógica do motor, funcionamento, customização, efeitos, liberdade de escrita na hora de programar, tudinho eu extrai desse projeto, e agora estou novamente desenvolvendo nesse do Scooter." },
    { texto: "Objetivo: Eu quis tentar inventar na hora de desenvolver o projeto do poligrafo, e o conceito que mais se conectou na época foram as visual novels, que mexiam justamente com a mudança de curso dependendo das suas respostas." },
    { texto: "Dificuldades: Um projeto desse porte logicamente teve muitas, eu até cheguei a anotar no relatório. O que mais me dificultou foi na hora de criar os assets, nada me deixava satisfeito e demorou muito até eu chegar em um resultado que me agradasse. Lógico, também teve o fato de que aquilo era um sistema completamente novo que eu nunca tinha visto, era impossivel eu conseguir administrar aquilo sem perder muito tempo." },
    { texto: "Como resolveu: Nada que várias noites e dias parando de programar apenas para comer ou dormir quando não aguentasse mais. Acho que devo ter acumulado umas boas 40 horas ou mais trabalhando no código, e umas 4/5 nos desenhos. Com excesso de pesquisa e muito, muito redesenho, deu certo." },
    { imagem: "assets/GF1.png" },
    { imagem: "assets/GF2.png" },
  ],
  livro5: [
    { titulo: "Projeto 5" },
    { texto: "Nome: Scooter Adventure" },
    { texto: "Alunos: O grupo inteiro!" },
    { texto: "Tecnologias: HTML, CSS, JS" },
    { texto: "Objetivo: Esse era o protótipo antes do trabalho mudar de objetivo. Pode-se dizer que era a versão beta do projeto. Como sabe, era destinado a ser um site voltado ao dia da consciência negra, e a ideia foi simplesmente fazer algo diferente pra não ser só mais um site. O objetivo do jogo era ir atrás de 6 pontos que te contariam a história do feriado. Pois é, que jogo chato! Mas para um trabalho que não se teve tanto entendimento, era o que tinha." },
    { texto: "O que aprendeu: Era nossa primeira tentativa em fazer um jogo topdown, e como eu era o único que já tinha feito um jogo no HTMl ali, já imagina, né? Foi um trampo mas deu para desvendar bastante coisa, acho eu. Pena que não ficou um resultado agradavel hehe" },
    { texto: "Dificuldades: Eu até poderia ter criado um jogo... Mas era uma visual novel! Um topdown e uma visual novel são universos completamente diferentes, não fazia ideia da metade das possibilidades que tinha ali. Nem precisou explicar o que saiu disso, né? Bom, pelo menos fiz o movimento funcionar, e até serviu de base para essa versão final do projeto!" },
    { texto: "Como resolveu: Dificil dizer se resolveu, simplesmente foi muito estudo pra lançar o que só pode ser visto como o minimo. Projeto quase fajuto, oras! Os problemas foram todos! Eu não sabia coloar ele nem pra andar! O Kauan teve o cérebro fritado! A gente mal conseguiu relacionar o HTML! A pixel art... Olha, nem digo nada, foi miseravel. Pode-se dizer que nós só resolvemos agora nessa versão final, onde todo mundo meio que melhorou." },
    { imagem: "assets/Scooter1.png" },
    { imagem: "assets/Scooter2.png" },
  ],
};

const canvas = document.getElementById("tela");
const ctx = canvas.getContext("2d");
canvas.width = CONFIG.largura;
canvas.height = CONFIG.altura;
ctx.imageSmoothingEnabled = false;

const fadeEl = document.getElementById("fade");
const interagirEl = document.getElementById("interagir");
const livroEl = document.getElementById("livro");
const janelaEl = document.getElementById("livro-janela");
const conteudoEl = document.getElementById("livro-conteudo");
const infoEl = document.getElementById("pg-info");
const antEl = document.getElementById("pg-ant");
const proxEl = document.getElementById("pg-prox");


const cacheImg = {};
function imagem(src) {
  if (!cacheImg[src]) {
    const img = new Image();
    img.src = src;
    cacheImg[src] = img;
  }
  return cacheImg[src];
}

function pronta(img) {
  return img && img.complete && img.naturalWidth > 0;
}

for (const anim of Object.values(ANIMACOES)) anim.imgs = anim.frames.map(imagem);
for (const m of Object.values(MAPAS)) {
  imagem(m.fundo);
  (m.objetos || []).forEach(o => o.imagem && imagem(o.imagem));
}


const teclas = new Set();
let mapaId = CONFIG.mapaInicial;
let alvo = null;              
let bloqueado = true;         
let livroAberto = false;
let retorno = null;           
let objetoProximo = null;
let viradoEsquerda = false;
let estadoAnim = "parado";
let tempoAnim = 0;

const mapaAtual = () => MAPAS[mapaId];
const esperar = (ms) => new Promise(r => setTimeout(r, ms));

function limparEntrada() {
  teclas.clear();
  alvo = null;
}


const MAPA_TECLAS = {
  w: "cima", arrowup: "cima", s: "baixo", arrowdown: "baixo",
  a: "esq", arrowleft: "esq", d: "dir", arrowright: "dir",
};

document.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();

  if (livroAberto) {
    if (k === "escape") fecharLivro();
    else if (k === "arrowright" || k === "d") mudarPagina(1);
    else if (k === "arrowleft" || k === "a") mudarPagina(-1);
    return;
  }
  if (bloqueado) return;

  const noBotao = e.target.closest && e.target.closest("button");
  if (k === "e" || ((k === "enter" || k === " ") && !noBotao)) {
    e.preventDefault();
    interagir();
    return;
  }

  const direcao = MAPA_TECLAS[k];
  if (direcao) {
    e.preventDefault();
    teclas.add(direcao);
    alvo = null;
  }
});

document.addEventListener("keyup", (e) => {
  const direcao = MAPA_TECLAS[e.key.toLowerCase()];
  if (direcao) teclas.delete(direcao);
});

window.addEventListener("blur", () => teclas.clear());

canvas.addEventListener("pointerdown", (e) => {
  if (bloqueado) return;
  const r = canvas.getBoundingClientRect();
  const mw = JOGADOR.largura / 2;
  const mh = JOGADOR.altura / 2;
  const x = (e.clientX - r.left) * (canvas.width / r.width);
  const y = (e.clientY - r.top) * (canvas.height / r.height);
  
  alvo = {
    x: Math.max(mw, Math.min(CONFIG.largura - mw, x)),
    y: Math.max(mh, Math.min(CONFIG.altura - mh, y)),
  };
});

interagirEl.addEventListener("click", interagir);


async function trocarMapa(id, x, y) {
  bloqueado = true;
  limparEntrada();
  esconderInteracao();

  fadeEl.classList.add("ativo");
  await esperar(CONFIG.duracaoFade);

  mapaId = id;
  JOGADOR.x = x;
  JOGADOR.y = y;

  fadeEl.classList.remove("ativo");
  await esperar(CONFIG.duracaoFade);
  bloqueado = false;
}

function verificarBordas() {
  const saidas = mapaAtual().saidas;
  if (!saidas) return;

  const mw = JOGADOR.largura / 2;
  const mh = JOGADOR.altura / 2;
  const m = CONFIG.margemEntrada;
  let x = JOGADOR.x;
  let y = JOGADOR.y;
  let lado = null;

  if (saidas.direita && JOGADOR.x >= CONFIG.largura - mw - 1) { lado = "direita"; x = mw + m; }
  else if (saidas.esquerda && JOGADOR.x <= mw + 1)  { lado = "esquerda"; x = CONFIG.largura - mw - m; }
  else if (saidas.baixo && JOGADOR.y >= CONFIG.altura - mh - 1) { lado = "baixo"; y = mh + m; }
  else if (saidas.cima && JOGADOR.y <= mh + 1) { lado = "cima"; y = CONFIG.altura - mh - m; }

  if (lado) trocarMapa(saidas[lado], x, y);
}


function pertoDe(o) {
  const folga = CONFIG.margemInteracao;
  return Math.abs(JOGADOR.x - o.x) < (JOGADOR.largura + o.largura) / 2 + folga &&
         Math.abs(JOGADOR.y - o.y) < (JOGADOR.altura + o.altura) / 2 + folga;
}

function esconderInteracao() {
  objetoProximo = null;
  interagirEl.hidden = true;
}

function atualizarInteracao() {
  const o = (mapaAtual().objetos || []).find(pertoDe) || null;
  if (o === objetoProximo) return;
  objetoProximo = o;
  interagirEl.hidden = !o;
  if (o) interagirEl.textContent = o.rotulo || "Interagir";
}

function interagir() {
  const o = objetoProximo;
  if (!o || bloqueado) return;

  if (o.livro) return abrirLivro(o.livro);

  if (o.voltar) {
    const r = retorno || { mapa: CONFIG.mapaInicial, x: CONFIG.largura / 2, y: CONFIG.altura / 2 };
    return trocarMapa(r.mapa, r.x, r.y);
  }

  if (o.irPara) {
    const destino = MAPAS[o.irPara];
    
    retorno = {
      mapa: mapaId,
      x: o.x,
      y: Math.min(o.y + o.altura / 2 + JOGADOR.altura / 2 + CONFIG.margemInteracao + 4,
                  CONFIG.altura - JOGADOR.altura / 2),
    };
    const e = destino.entrada || { x: CONFIG.largura / 2, y: CONFIG.altura / 2 };
    return trocarMapa(o.irPara, e.x, e.y);
  }
}


let paginaAtual = 0;
let totalPaginas = 1;

function esperarImagens(el) {
  return Promise.all([...el.querySelectorAll("img")].map(img =>
    img.complete ? null : new Promise(r => { img.onload = img.onerror = r; })
  ));
}

async function abrirLivro(id) {
  const livro = LIVROS[id];
  if (!livro) return console.warn(`Livro "${id}" não existe em LIVROS.`);

  bloqueado = true;
  livroAberto = true;
  limparEntrada();
  esconderInteracao();

  conteudoEl.innerHTML = "";
  for (const item of livro) {
    let el = null;
    if (item.titulo !== undefined) { el = document.createElement("h3"); el.textContent = item.titulo; }
    else if (item.texto !== undefined) { el = document.createElement("p"); el.textContent = item.texto; }
    else if (item.imagem) { el = document.createElement("img"); el.src = item.imagem; el.alt = item.alt || ""; }
    else if (item.quebra) { el = document.createElement("div"); el.className = "quebra"; }
    if (el) conteudoEl.appendChild(el);
  }

  paginaAtual = 0;
  livroEl.hidden = false;
  await esperarImagens(conteudoEl);
  paginar();
}

function paginar() {
  const w = janelaEl.clientWidth;
  const h = janelaEl.clientHeight;
  conteudoEl.style.height = h + "px";
  conteudoEl.style.width = w + "px";
  conteudoEl.style.columnWidth = w + "px";
  conteudoEl.querySelectorAll("img").forEach(img => { img.style.maxHeight = h + "px"; });

  totalPaginas = Math.max(1, Math.ceil((conteudoEl.scrollWidth - 1) / w));
  irParaPagina(Math.min(paginaAtual, totalPaginas - 1));
}

function irParaPagina(i) {
  paginaAtual = Math.max(0, Math.min(totalPaginas - 1, i));
  conteudoEl.style.transform = `translateX(${-paginaAtual * janelaEl.clientWidth}px)`;
  infoEl.textContent = `${paginaAtual + 1}/${totalPaginas}`;
  antEl.disabled = paginaAtual === 0;
  proxEl.disabled = paginaAtual === totalPaginas - 1;
}

function mudarPagina(d) {
  irParaPagina(paginaAtual + d);
}

function fecharLivro() {
  livroEl.hidden = true;
  livroAberto = false;
  bloqueado = false;
  limparEntrada();
}

antEl.addEventListener("click", () => mudarPagina(-1));
proxEl.addEventListener("click", () => mudarPagina(1));
document.getElementById("fechar-livro").addEventListener("click", fecharLivro);
window.addEventListener("resize", () => { if (livroAberto) paginar(); });


function atualizar(dt) {
  tempoAnim += dt;
  if (bloqueado) return;

  const passo = JOGADOR.velocidade * dt * 60;
  let dx = 0;
  let dy = 0;

  if (teclas.has("esq")) dx -= 1;
  if (teclas.has("dir")) dx += 1;
  if (teclas.has("cima")) dy -= 1;
  if (teclas.has("baixo")) dy += 1;

  if (!dx && !dy && alvo) {
    const vx = alvo.x - JOGADOR.x;
    const vy = alvo.y - JOGADOR.y;
    const dist = Math.hypot(vx, vy);
    if (dist <= passo) {
      JOGADOR.x = alvo.x;
      JOGADOR.y = alvo.y;
      alvo = null;
    } else {
      dx = vx / dist;
      dy = vy / dist;
    }
  }

  const tamanho = Math.hypot(dx, dy);
  const andando = tamanho > 0;

  if (andando) {
    JOGADOR.x += (dx / tamanho) * passo;
    JOGADOR.y += (dy / tamanho) * passo;
    if (dx < 0) viradoEsquerda = true;
    else if (dx > 0) viradoEsquerda = false;
  }

  JOGADOR.x = Math.max(JOGADOR.largura / 2, Math.min(CONFIG.largura - JOGADOR.largura / 2, JOGADOR.x));
  JOGADOR.y = Math.max(JOGADOR.altura / 2, Math.min(CONFIG.altura - JOGADOR.altura / 2, JOGADOR.y));

  const novoEstado = andando ? "andando" : "parado";
  if (novoEstado !== estadoAnim) {
    estadoAnim = novoEstado;
    tempoAnim = 0;
  }

  verificarBordas();
  if (!bloqueado) atualizarInteracao();
}


function desenharObjetos() {
  for (const o of mapaAtual().objetos || []) {
    const x = o.x - o.largura / 2;
    const y = o.y - o.altura / 2;
    const img = o.imagem && imagem(o.imagem);

    if (pronta(img)) {
      ctx.drawImage(img, x, y, o.largura, o.altura);
    } else { 
      ctx.fillStyle = o.livro ? "#e8d9a8" : "#3b2a1c";
      ctx.fillRect(x, y, o.largura, o.altura);
      ctx.strokeStyle = "#5a3622";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, o.largura, o.altura);
    }

    if (o === objetoProximo) { 
      ctx.strokeStyle = "#fff0d9";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 3, y - 3, o.largura + 6, o.altura + 6);
    }
  }
}

function desenharJogador() {
  const anim = ANIMACOES[estadoAnim];
  const indice = Math.floor(tempoAnim * anim.fps) % anim.imgs.length;
  const img = anim.imgs[indice];
  const w = JOGADOR.largura;
  const h = JOGADOR.altura;
  const inverter = JOGADOR.olhaPara === "direita" ? viradoEsquerda : !viradoEsquerda;

  ctx.save();
  ctx.translate(Math.round(JOGADOR.x), Math.round(JOGADOR.y));
  if (inverter) ctx.scale(-1, 1);
  if (pronta(img)) {
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
  } else {
    ctx.fillStyle = indice % 2 ? "#d9534f" : "#a94442";
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = "#fff";
    ctx.fillRect(4, -6, 6, 6);
  }
  ctx.restore();
}

function desenhar() {
  const fundo = imagem(mapaAtual().fundo);
  if (pronta(fundo)) {
    ctx.drawImage(fundo, 0, 0, CONFIG.largura, CONFIG.altura);
  } else {
    ctx.fillStyle = CONFIG.corFundo;
    ctx.fillRect(0, 0, CONFIG.largura, CONFIG.altura);
    ctx.fillStyle = "rgb(0 0 0 / 35%)"; 
    ctx.font = "bold 16px Georgia, serif";
    ctx.textBaseline = "top";
    ctx.fillText(`mapa: ${mapaId}`, 12, 10);
  }

  desenharObjetos();

  if (alvo) {
    ctx.strokeStyle = "rgb(255 255 255 / 70%)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(alvo.x, alvo.y, 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  desenharJogador();
}

let ultimo = performance.now();

function loop(agora) {
  const dt = Math.min((agora - ultimo) / 1000, 0.05);
  ultimo = agora;
  atualizar(dt);
  desenhar();
  requestAnimationFrame(loop);
}

function validarMapas() {
  if (!MAPAS[CONFIG.mapaInicial]) console.warn(`mapaInicial "${CONFIG.mapaInicial}" não existe.`);
  for (const [id, m] of Object.entries(MAPAS)) {
    for (const [lado, destino] of Object.entries(m.saidas || {})) {
      if (!MAPAS[destino]) console.warn(`${id}: a saída "${lado}" leva a "${destino}", que não existe.`);
    }
    for (const o of m.objetos || []) {
      if (o.irPara && !MAPAS[o.irPara]) console.warn(`${id}: objeto leva a "${o.irPara}", que não existe.`);
      if (o.livro && !LIVROS[o.livro]) console.warn(`${id}: objeto abre "${o.livro}", que não existe em LIVROS.`);
    }
  }
}

async function iniciar() {
  validarMapas();
  requestAnimationFrame(loop);
  await esperar(150);
  fadeEl.classList.remove("ativo");
  await esperar(CONFIG.duracaoFade);
  bloqueado = false;
}

iniciar();
