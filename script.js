// banco de palavras
// para adicionar uma palavra nova, escreva ela (só letras, sem espaço e sem hífen) na lista da categoria
// o nível vem do tamanho: até 6 letras = fácil, 7 e 8 = médio, 9 ou mais = difícil
const bancoDePalavras = {
  "Tecnologia": [
    "robô", "nuvem", "chip", "drone", "pixel", "laser", "sinal", "wifi",
    "internet", "celular", "satélite", "bateria", "teclado", "monitor", "servidor", "roteador",
    "tecnologia", "computador", "impressora", "smartphone", "bluetooth", "automação", "criptografia", "processador"
  ],
  "Programação": [
    "código", "laço", "array", "loop", "classe", "string", "erro", "objeto",
    "variável", "compilar", "depurar", "condição", "booleano", "recursão", "herança", "iterador",
    "algoritmo", "framework", "interface", "parâmetro", "biblioteca", "javascript", "repositório", "polimorfismo"
  ],
  "Informática": [
    "mouse", "pasta", "byte", "disco", "senha", "menu", "ícone", "vírus", "rede",
    "arquivo", "memória", "software", "planilha", "download", "pendrive", "formatar", "usuário",
    "navegador", "antivírus", "protocolo", "aplicativo", "hospedagem", "armazenamento", "configuração", "atualização"
  ],
  "Jogos": [
    "xadrez", "dama", "dado", "ludo", "poker", "sorte", "carta", "fase",
    "console", "jogador", "controle", "partida", "vitória", "derrota", "trapaça", "tesouro",
    "videogame", "tabuleiro", "fliperama", "personagem", "multijogador", "campeonato", "estratégia", "minecraft"
  ],
  "Conhecimentos gerais": [
    "mundo", "tempo", "lua", "sol", "fogo", "terra", "vento", "livro",
    "história", "planeta", "floresta", "universo", "cultura", "natureza", "economia", "energia",
    "geografia", "filosofia", "sociedade", "matemática", "astronomia", "arqueologia", "democracia", "civilização"
  ],
  "Animais": [
    "gato", "cavalo", "tigre", "zebra", "cobra", "urso", "pato", "rato", "lobo",
    "leopardo", "golfinho", "elefante", "papagaio", "cachorro", "morcego", "pinguim", "formiga",
    "tartaruga", "crocodilo", "hipopótamo", "rinoceronte", "borboleta", "orangotango", "chimpanzé", "escorpião"
  ],
  "Frutas": [
    "uva", "maçã", "pera", "limão", "manga", "caju", "kiwi", "figo", "coco", "melão",
    "laranja", "abacate", "morango", "abacaxi", "melancia", "pitanga", "graviola", "cupuaçu",
    "tangerina", "framboesa", "jabuticaba", "carambola", "tamarindo", "bergamota", "clementina", "cranberry"
  ],
  "Países": [
    "brasil", "peru", "chile", "cuba", "japão", "china", "índia", "itália", "egito", "iraque",
    "portugal", "uruguai", "paraguai", "colômbia", "alemanha", "espanha", "holanda", "noruega",
    "argentina", "venezuela", "inglaterra", "austrália", "moçambique", "dinamarca", "finlândia", "indonésia"
  ],
  "Profissões": [
    "juiz", "chef", "médico", "pintor", "atriz", "ator", "piloto", "gari", "cantor",
    "dentista", "padeiro", "pedreiro", "bombeiro", "policial", "vendedor", "carteiro", "mecânico",
    "professor", "motorista", "cozinheiro", "jornalista", "eletricista", "engenheiro", "arquiteto", "programador"
  ]
};

const niveis = {
  facil: { nome: "Fácil", tentativas: 10, multiplicador: 1, minimo: 1, maximo: 6 },
  medio: { nome: "Médio", tentativas: 8, multiplicador: 2, minimo: 7, maximo: 8 },
  dificil: { nome: "Difícil", tentativas: 6, multiplicador: 3, minimo: 9, maximo: 99 }
};

const mensagensAcerto = ["Boa! Você acertou! 🎉", "Isso mesmo! 👏", "Mandou bem! 😎", "Continue assim! 🚀"];
const mensagensErro = ["Ops, essa letra não tem. 😕", "Não foi dessa vez. 🤔", "Errou, mas dá pra virar! 💪", "Pense com calma. 🧠"];
const mensagensPerigo = ["Cuidado, restam poucas tentativas! ⚠️", "Quase no fim, foque! 😰", "Perigo! Escolha bem! 🚨"];

let categoriaEscolhida = "Todas";
let nivelEscolhido = "facil";
let palavraSecreta = "";
let palavraBase = "";
let temaAtual = "";
let letrasUsadas = [];
let letrasErradas = [];
let erros = 0;
let tentativasMax = 10;
let jogoAtivo = false;
let palavrasSorteadas = [];
let dados = { pontos: 0, vitorias: 0, derrotas: 0, recorde: 0 };
let somLigado = true;
let audio = null;
let botoesTeclado = {};
let temporizadorFim = null;

const telaMenu = document.getElementById("telaMenu");
const telaJogo = document.getElementById("telaJogo");
const modalRegras = document.getElementById("modalRegras");
const modalFim = document.getElementById("modalFim");
const botaoSom = document.getElementById("botaoSom");

function tirarAcento(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
}

function carregarDados() {
  try {
    const salvo = JSON.parse(localStorage.getItem("forcaDados"));
    if (salvo) {
      dados.pontos = Number(salvo.pontos) || 0;
      dados.vitorias = Number(salvo.vitorias) || 0;
      dados.derrotas = Number(salvo.derrotas) || 0;
      dados.recorde = Number(salvo.recorde) || 0;
    }
    somLigado = localStorage.getItem("forcaSom") !== "desligado";
  } catch (erro) {
    console.log("Não foi possível ler o LocalStorage");
  }
}

function salvarDados() {
  try {
    localStorage.setItem("forcaDados", JSON.stringify(dados));
  } catch (erro) {
    console.log("Não foi possível salvar no LocalStorage");
  }
}

function salvarSom() {
  try {
    localStorage.setItem("forcaSom", somLigado ? "ligado" : "desligado");
  } catch (erro) {
    console.log("Não foi possível salvar o som");
  }
}

function atualizarPlacar() {
  const campos = ["pontos", "vitorias", "derrotas", "recorde"];
  for (let i = 0; i < campos.length; i++) {
    const elementos = document.querySelectorAll(".pl-" + campos[i]);
    for (let j = 0; j < elementos.length; j++) {
      elementos[j].textContent = dados[campos[i]];
    }
  }
}

function atualizarBotaoSom() {
  botaoSom.textContent = somLigado ? "🔊" : "🔇";
  botaoSom.classList.toggle("desligado", !somLigado);
}

function tocarNota(frequencia, inicio, duracao, tipo) {
  const oscilador = audio.createOscillator();
  const ganho = audio.createGain();
  const momento = audio.currentTime + inicio;
  oscilador.type = tipo;
  oscilador.frequency.value = frequencia;
  ganho.gain.setValueAtTime(0.15, momento);
  ganho.gain.exponentialRampToValueAtTime(0.001, momento + duracao);
  oscilador.connect(ganho);
  ganho.connect(audio.destination);
  oscilador.start(momento);
  oscilador.stop(momento + duracao);
}

function tocarSequencia(notas, duracao, tipo) {
  for (let i = 0; i < notas.length; i++) {
    tocarNota(notas[i], i * duracao, duracao + 0.1, tipo);
  }
}

function tocarSom(tipo) {
  if (!somLigado) return;
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    if (tipo === "acerto") tocarSequencia([660, 880], 0.1, "sine");
    if (tipo === "erro") tocarSequencia([220, 160], 0.15, "sawtooth");
    if (tipo === "vitoria") tocarSequencia([523, 659, 784, 1047], 0.15, "triangle");
    if (tipo === "derrota") tocarSequencia([392, 330, 262, 196], 0.25, "triangle");
  } catch (erro) {
    console.log("Som indisponível");
  }
}

function mostrarTela(tela) {
  telaMenu.classList.remove("ativa");
  telaJogo.classList.remove("ativa");
  tela.classList.add("ativa");
}

function montarCategorias() {
  const select = document.getElementById("selectCategoria");
  select.innerHTML = "";
  const opcaoTodas = document.createElement("option");
  opcaoTodas.value = "Todas";
  opcaoTodas.textContent = "🎲 Todas";
  select.appendChild(opcaoTodas);
  for (const categoria in bancoDePalavras) {
    const opcao = document.createElement("option");
    opcao.value = categoria;
    opcao.textContent = categoria;
    select.appendChild(opcao);
  }
}

function montarTeclado() {
  const teclado = document.getElementById("teclado");
  const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  teclado.innerHTML = "";
  botoesTeclado = {};
  for (let i = 0; i < alfabeto.length; i++) {
    const letra = alfabeto[i];
    const botao = document.createElement("button");
    botao.className = "tecla";
    botao.textContent = letra;
    botao.addEventListener("click", function () {
      escolherLetra(letra);
    });
    teclado.appendChild(botao);
    botoesTeclado[letra] = botao;
  }
}

function pegarCandidatas() {
  const lista = [];
  const nivel = niveis[nivelEscolhido];
  for (const categoria in bancoDePalavras) {
    if (categoriaEscolhida !== "Todas" && categoriaEscolhida !== categoria) continue;
    const palavras = bancoDePalavras[categoria];
    for (let i = 0; i < palavras.length; i++) {
      const tamanho = palavras[i].length;
      if (tamanho >= nivel.minimo && tamanho <= nivel.maximo) {
        lista.push({ palavra: palavras[i], categoria: categoria });
      }
    }
  }
  return lista;
}

function jaFoiSorteada(palavra) {
  for (let i = 0; i < palavrasSorteadas.length; i++) {
    if (palavrasSorteadas[i] === palavra) return true;
  }
  return false;
}

function sortearPalavra() {
  const candidatas = pegarCandidatas();
  let disponiveis = [];
  for (let i = 0; i < candidatas.length; i++) {
    if (!jaFoiSorteada(candidatas[i].palavra)) disponiveis.push(candidatas[i]);
  }
  if (disponiveis.length === 0) {
    // acabaram as palavras, então a lista reinicia
    const restantes = [];
    for (let i = 0; i < palavrasSorteadas.length; i++) {
      let pertence = false;
      for (let j = 0; j < candidatas.length; j++) {
        if (candidatas[j].palavra === palavrasSorteadas[i]) pertence = true;
      }
      if (!pertence) restantes.push(palavrasSorteadas[i]);
    }
    palavrasSorteadas = restantes;
    disponiveis = candidatas;
  }
  const escolhida = disponiveis[Math.floor(Math.random() * disponiveis.length)];
  palavrasSorteadas.push(escolhida.palavra);
  return escolhida;
}

function sortearMensagem(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

function mostrarPalavra(ultimaLetra, revelarTudo) {
  const caixa = document.getElementById("palavra");
  caixa.innerHTML = "";
  for (let i = 0; i < palavraBase.length; i++) {
    const span = document.createElement("span");
    span.className = "letra";
    if (letrasUsadas.indexOf(palavraBase[i]) !== -1) {
      span.textContent = palavraSecreta[i];
      if (palavraBase[i] === ultimaLetra) span.classList.add("nova");
    } else if (revelarTudo) {
      span.textContent = palavraSecreta[i];
      span.classList.add("perdida");
    }
    caixa.appendChild(span);
  }
}

function desenharForca() {
  const partes = document.querySelectorAll(".parte");
  const quantas = Math.round(erros * 10 / tentativasMax);
  for (let i = 0; i < partes.length; i++) {
    if (i < quantas) partes[i].classList.add("mostrar");
    else partes[i].classList.remove("mostrar");
  }
  // a carinha aparece junto com a cabeça
  document.getElementById("rosto").classList.toggle("visivel", quantas >= 5);
}

function atualizarInfo() {
  const restantes = tentativasMax - erros;
  const tentativas = document.getElementById("tentativas");
  tentativas.textContent = "❤️ Tentativas restantes: " + restantes;
  tentativas.classList.toggle("perigo", restantes <= 2 && restantes > 0);
  if (letrasErradas.length === 0) {
    document.getElementById("letrasErradas").textContent = "❌ Letras erradas: nenhuma";
  } else {
    document.getElementById("letrasErradas").textContent = "❌ Letras erradas: " + letrasErradas.join(", ");
  }
}

function mostrarMensagem(texto) {
  document.getElementById("mensagem").textContent = texto;
}

function iniciarPartida() {
  const sorteada = sortearPalavra();
  const nivel = niveis[nivelEscolhido];
  palavraSecreta = sorteada.palavra.toUpperCase();
  palavraBase = tirarAcento(sorteada.palavra);
  temaAtual = sorteada.categoria;
  letrasUsadas = [];
  letrasErradas = [];
  erros = 0;
  tentativasMax = nivel.tentativas;
  jogoAtivo = true;
  document.getElementById("forca").classList.remove("morto");

  document.getElementById("tema").textContent = "Tema: " + temaAtual.toUpperCase();
  document.getElementById("infoNivel").textContent = "Nível: " + nivel.nome + " (pontos x" + nivel.multiplicador + ")";
  mostrarMensagem("Escolha uma letra! 🍀");
  for (const letra in botoesTeclado) {
    botoesTeclado[letra].disabled = false;
    botoesTeclado[letra].className = "tecla";
  }
  mostrarPalavra("", false);
  desenharForca();
  atualizarInfo();
}

function escolherLetra(letra) {
  if (!jogoAtivo || letrasUsadas.indexOf(letra) !== -1) return;
  letrasUsadas.push(letra);
  const botao = botoesTeclado[letra];
  botao.disabled = true;

  if (palavraBase.indexOf(letra) !== -1) {
    botao.classList.add("certa");
    tocarSom("acerto");
    mostrarMensagem(sortearMensagem(mensagensAcerto));
  } else {
    botao.classList.add("errada");
    erros++;
    letrasErradas.push(letra);
    tocarSom("erro");
    desenharForca();
    animarErro();
    if (tentativasMax - erros <= 2) mostrarMensagem(sortearMensagem(mensagensPerigo));
    else mostrarMensagem(sortearMensagem(mensagensErro));
  }

  mostrarPalavra(letra, false);
  atualizarInfo();
  verificarFim();
}

function animarErro() {
  const cartao = document.querySelector(".coluna-forca");
  cartao.classList.remove("tremer");
  void cartao.offsetWidth;
  cartao.classList.add("tremer");
}

function palavraDescoberta() {
  for (let i = 0; i < palavraBase.length; i++) {
    if (letrasUsadas.indexOf(palavraBase[i]) === -1) return false;
  }
  return true;
}

function verificarFim() {
  if (palavraDescoberta()) {
    terminarPartida(true);
  } else if (erros >= tentativasMax) {
    terminarPartida(false);
  }
}

function terminarPartida(venceu) {
  jogoAtivo = false;
  let pontosGanhos = 0;
  if (venceu) {
    const restantes = tentativasMax - erros;
    pontosGanhos = (10 + restantes * 2) * niveis[nivelEscolhido].multiplicador;
    dados.pontos += pontosGanhos;
    dados.vitorias++;
    if (pontosGanhos > dados.recorde) dados.recorde = pontosGanhos;
    mostrarMensagem("Parabéns, você descobriu a palavra! 🏆");
    tocarSom("vitoria");
  } else {
    dados.derrotas++;
    document.getElementById("forca").classList.add("morto");
    mostrarPalavra("", true);
    mostrarMensagem("Fim das tentativas! 💀");
    tocarSom("derrota");
  }
  salvarDados();
  atualizarPlacar();
  // espera um pouco para o jogador ver o final antes da janela
  temporizadorFim = setTimeout(function () {
    abrirFim(venceu, pontosGanhos);
  }, 1000);
}

function abrirFim(venceu, pontosGanhos) {
  document.getElementById("tituloFim").textContent = venceu ? "🏆 Você venceu!" : "💀 Você perdeu!";
  document.getElementById("textoFim").textContent = venceu ? "Parabéns, você descobriu a palavra secreta!" : "As tentativas acabaram. A palavra certa era:";
  document.getElementById("palavraFim").textContent = palavraSecreta;
  document.getElementById("pontosFim").textContent = "⭐ Pontos ganhos: " + pontosGanhos;
  modalFim.classList.add("aberta");
}

function abrirRegras() {
  modalRegras.classList.add("aberta");
}

function fecharRegras() {
  modalRegras.classList.remove("aberta");
}

function voltarAoMenu() {
  clearTimeout(temporizadorFim);
  jogoAtivo = false;
  modalFim.classList.remove("aberta");
  mostrarTela(telaMenu);
}

function jogarNovamente() {
  modalFim.classList.remove("aberta");
  iniciarPartida();
}

function escolherNivel(botao) {
  const botoes = document.querySelectorAll(".nivel");
  for (let i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("selecionado");
  }
  botao.classList.add("selecionado");
  nivelEscolhido = botao.getAttribute("data-nivel");
}

function zerarPlacar() {
  if (confirm("Tem certeza que deseja zerar o placar salvo?")) {
    dados = { pontos: 0, vitorias: 0, derrotas: 0, recorde: 0 };
    salvarDados();
    atualizarPlacar();
  }
}

document.getElementById("selectCategoria").addEventListener("change", function (evento) {
  categoriaEscolhida = evento.target.value;
});

const botoesNivel = document.querySelectorAll(".nivel");
for (let i = 0; i < botoesNivel.length; i++) {
  botoesNivel[i].addEventListener("click", function () {
    escolherNivel(botoesNivel[i]);
  });
}

document.getElementById("botaoIniciar").addEventListener("click", function () {
  mostrarTela(telaJogo);
  iniciarPartida();
});
document.getElementById("botaoRegrasMenu").addEventListener("click", abrirRegras);
document.getElementById("botaoRegrasJogo").addEventListener("click", abrirRegras);
document.getElementById("botaoEntendi").addEventListener("click", fecharRegras);
document.getElementById("botaoZerar").addEventListener("click", zerarPlacar);
document.getElementById("botaoVoltar").addEventListener("click", voltarAoMenu);
document.getElementById("botaoNovamente").addEventListener("click", jogarNovamente);
document.getElementById("botaoMenuFim").addEventListener("click", voltarAoMenu);

modalRegras.addEventListener("click", function (evento) {
  if (evento.target === modalRegras) fecharRegras();
});

botaoSom.addEventListener("click", function () {
  somLigado = !somLigado;
  salvarSom();
  atualizarBotaoSom();
  tocarSom("acerto");
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    fecharRegras();
    return;
  }
  const regrasAbertas = modalRegras.classList.contains("aberta");
  const fimAberto = modalFim.classList.contains("aberta");
  if (!jogoAtivo || regrasAbertas || fimAberto) return;
  if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
  if (evento.key.length !== 1) return;
  const letra = tirarAcento(evento.key);
  if (letra.length === 1 && letra >= "A" && letra <= "Z") {
    escolherLetra(letra);
  }
});

carregarDados();
montarCategorias();
montarTeclado();
atualizarPlacar();
atualizarBotaoSom();
