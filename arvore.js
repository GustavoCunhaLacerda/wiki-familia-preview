const grafico = document.querySelector("#graph");
const linhas = document.querySelector("#generations");
const canvas = grafico.querySelector("canvas");
const cartoes = new Map();
const geracoes = new Map();
for (const pessoa of pessoas) {
  const grupo = geracoes.get(pessoa.geracao) ?? [];
  grupo.push(pessoa);
  geracoes.set(pessoa.geracao, grupo);
}
const viewport = document.querySelector(".viewport");
const busca = document.querySelector("#person-search");
const statusBusca = document.querySelector("#status");
let zoom = 1;
document.querySelector("#summary").textContent =
  pessoas.filter(pessoa => pessoa.categoria !== "pet").length +
  " pessoas · " + geracoes.size + " gerações";

grafico.style.setProperty("--graph-width", Math.max(...[...geracoes.values()].map(grupo => grupo.length)) * 91 + 168 + "px");

for (const [geracao, grupo] of [...geracoes].sort(([a], [b]) => a - b)) {
  const linha = elemento("section", "", "generation");
  linha.append(elemento("h2", ["Avós", "Pais", "Netos", "Geração seguinte"][geracao] ?? ("Geração " + (geracao + 1))));
  const lista = elemento("div", "", "generation-people");
  for (const pessoa of grupo) {
    const cartao = linkPara(pessoa.nome, paginaPessoa(pessoa.id), "person-card");
    const iniciais = pessoa.nome.split(" ").slice(0, 2).map(parte => parte[0]).join("");
    const avatar = elemento("span", iniciais, "avatar");
    avatar.setAttribute("aria-hidden", "true");
    cartao.prepend(avatar);
    document.querySelector("#people").append(new Option(pessoa.nome));
    if (pessoa.categoria === "pet") {
      cartao.classList.add("pet-card");
      avatar.textContent = "🐾";
      cartao.append(elemento("small", pessoa.subtitulo ?? "Pet", "pet-label"));
    } else if (pessoa.subtitulo) {
      cartao.append(elemento("small", pessoa.subtitulo));
    }
    cartoes.set(pessoa.id, cartao);
    lista.append(cartao);
  }
  linha.append(lista);
  linhas.append(linha);
}

function desenhar() {
  const limite = grafico.getBoundingClientRect();
  const escala = window.devicePixelRatio || 1;
  canvas.width = Math.round(limite.width * escala);
  canvas.height = Math.round(limite.height * escala);
  const ctx = canvas.getContext("2d");
  ctx.scale(escala * zoom, escala * zoom);

  const ponto = (id, borda) => {
    const caixa = cartoes.get(id).getBoundingClientRect();
    return [(caixa.left + caixa.width / 2 - limite.left) / zoom, (caixa[borda] - limite.top) / zoom];
  };
  ctx.strokeStyle = "#80a9a5";
  for (const [indice, { pais, filhos }] of gruposDeFiliacao.entries()) {
    const origens = pais.map(id => ponto(id, "bottom"));
    const destinos = filhos.map(id => ponto(id, "top"));
    const meio = (origens[0][1] + destinos[0][1]) / 2 + ((indice % 4) - 1.5) * 7;
    const pontos = [...origens, ...destinos];
    const coordenadas = pontos.map(([x]) => x);
    ctx.beginPath();
    ctx.moveTo(Math.min(...coordenadas), meio);
    ctx.lineTo(Math.max(...coordenadas), meio);
    for (const [x, y] of pontos) {
      ctx.moveTo(x, y);
      ctx.lineTo(x, meio);
    }
    ctx.stroke();
  }
  ctx.strokeStyle = "#a8c0ff";
  ctx.setLineDash([2, 4]);
  for (const cuidado of cuidados) {
    const [x1, y1] = ponto(cuidado.de, "bottom");
    const [x2, y2] = ponto(cuidado.para, "top");
    const meio = (y1 + y2) / 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1, meio);
    ctx.lineTo(x2, meio);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  for (const vinculo of relacionamentos) {
    if (vinculo.estado !== "atual") continue;
    const origem = cartoes.get(vinculo.de).getBoundingClientRect();
    const destino = cartoes.get(vinculo.para).getBoundingClientRect();
    const [esquerda, direita] = [origem, destino].sort((a, b) => a.left - b.left);
    ctx.strokeStyle = "#f9c88c";
    ctx.lineWidth = 1.25;
    ctx.setLineDash([6, 4]);
    const y = (esquerda.top + esquerda.height / 2 - limite.top) / zoom;
    ctx.beginPath();
    ctx.moveTo((esquerda.right - limite.left) / zoom, y);
    ctx.lineTo((direita.left - limite.left) / zoom, y);
    ctx.stroke();
  }
}
new ResizeObserver(desenhar).observe(grafico);


function aplicarZoom(valor) {
  const anterior = zoom;
  zoom = Math.round(Math.min(1.6, Math.max(0.65, valor)) * 100) / 100;
  const centroX = (viewport.scrollLeft + viewport.clientWidth / 2) / anterior;
  const centroY = (viewport.scrollTop + viewport.clientHeight / 2) / anterior;
  grafico.style.zoom = zoom;
  viewport.scrollTo(centroX * zoom - viewport.clientWidth / 2, centroY * zoom - viewport.clientHeight / 2);
  document.querySelector("#zoom-value").value = Math.round(zoom * 100) + "%";
  document.querySelector("#zoom-out").disabled = zoom <= 0.65;
  document.querySelector("#zoom-in").disabled = zoom >= 1.6;
  desenhar();
}

function ajustar() {
  aplicarZoom(Math.min(1, viewport.clientWidth / grafico.offsetWidth));
  viewport.scrollTo(0, 0);
}

document.querySelector("#zoom-out").addEventListener("click", () => aplicarZoom(zoom - 0.15));
document.querySelector("#zoom-in").addEventListener("click", () => aplicarZoom(zoom + 0.15));
document.querySelector("#fit").addEventListener("click", ajustar);

const normalizar = texto => texto.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();
document.querySelector("#search").addEventListener("submit", evento => {
  evento.preventDefault();
  const termo = normalizar(busca.value);
  const coincidencias = termo ? pessoas.filter(pessoa => normalizar(pessoa.nome).includes(termo)) : [];
  for (const pessoa of pessoas) cartoes.get(pessoa.id).classList.toggle("match", coincidencias.includes(pessoa));
  const exato = coincidencias.find(pessoa => normalizar(pessoa.nome) === termo);
  const primeiro = exato ?? coincidencias[0];
  if (!primeiro) {
    statusBusca.textContent = termo ? "Nenhum nome encontrado." : "Digite um nome para localizar na árvore.";
    return;
  }
  const cartao = cartoes.get(primeiro.id);
  const caixa = cartao.getBoundingClientRect();
  const area = viewport.getBoundingClientRect();
  viewport.scrollBy(
    caixa.left + caixa.width / 2 - area.left - viewport.clientWidth / 2,
    caixa.top + caixa.height / 2 - area.top - viewport.clientHeight / 2
  );
  cartao.focus({ preventScroll: true });
  statusBusca.textContent = coincidencias.length === 1 ? primeiro.nome + " localizado na árvore." : coincidencias.length + " nomes encontrados.";
});

let arraste;
viewport.addEventListener("pointerdown", evento => {
  if (evento.pointerType !== "mouse" || evento.button !== 0 || evento.target.closest("a")) return;
  arraste = { x: evento.clientX, y: evento.clientY, esquerda: viewport.scrollLeft, topo: viewport.scrollTop };
  viewport.setPointerCapture(evento.pointerId);
  viewport.classList.add("dragging");
});
viewport.addEventListener("pointermove", evento => {
  if (!arraste) return;
  viewport.scrollTo(arraste.esquerda + arraste.x - evento.clientX, arraste.topo + arraste.y - evento.clientY);
});
viewport.addEventListener("lostpointercapture", () => {
  arraste = null;
  viewport.classList.remove("dragging");
});
ajustar();



