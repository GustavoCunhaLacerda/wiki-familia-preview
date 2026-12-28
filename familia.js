// IDs estáveis ligam pessoas, vínculos e eventos.
// Fichas aceitam anoNascimento, anoFalecimento e memorias opcionais.
// Cada memória pode ter titulo, texto, foto (caminho local) e descricaoFoto.
const pessoas = [
  { id: "dirce-maria", nome: "Dirce Maria", geracao: 0 },
  { id: "mineirao", nome: "Mineirão", geracao: 0, historia: "Conhecido na família pelo apelido Mineirão. Nome ainda não registrado." },
  { id: "joaquim-avo", nome: "Joaquim", geracao: 0, historia: "Avô materno de Gustavo e Lívia." },
  { id: "terezinha", nome: "Terezinha", geracao: 0, historia: "Avó materna de Gustavo e Lívia." },
  { id: "tia-mais-velha", nome: "Sandra", geracao: 1, historia: "Filha mais velha de Dirce Maria e Mineirão." },
  { id: "antonio", nome: "Antônio", geracao: 1 },
  { id: "dircelene", nome: "Dircelene", geracao: 1, historia: "Segunda filha de Dirce Maria e Mineirão." },
  { id: "asaias", nome: "Asaías", geracao: 1 },
  { id: "erica", nome: "Érica", geracao: 1, historia: "Terceira filha de Dirce Maria e Mineirão." },
  { id: "junior", nome: "Júnior", geracao: 1 },
  { id: "denise", nome: "Denise", geracao: 1, historia: "Filha caçula de Dirce Maria e Mineirão." },
  { id: "jonatas", nome: "Jonatas", geracao: 1 },
  { id: "rejane", nome: "Rejane Alves Cunha", nomeAnterior: "Rejane Alves Cunha Lacerda", geracao: 1 },
  { id: "marcos", nome: "Marcos Adriano Soares Lacerda", geracao: 1 },
  { id: "joaquim-uteni", nome: "Joaquim Uteni", geracao: 1, historia: "Tio materno de Gustavo e Lívia." },
  { id: "maria-de-lourdes", nome: "Maria de Lourdes", geracao: 1, historia: "Tia materna de Gustavo e Lívia." },
  { id: "felipe", nome: "Felipe", geracao: 2, historia: "Filho mais velho de Sandra." },
  { id: "william", nome: "William", geracao: 2, historia: "Segundo filho de Sandra." },
  { id: "maicon", nome: "Maikon", geracao: 2, historia: "Terceiro filho de Sandra." },
  { id: "ariel", nome: "Ariel", geracao: 2, historia: "Quarto filho de Sandra." },
  { id: "danny", nome: "Danny", geracao: 2, historia: "Filha mais velha de Dircelene e Asaías." },
  { id: "gabriel", nome: "Gabriel", geracao: 2 },
  { id: "alec", nome: "Alec", geracao: 2, historia: "Filho do meio de Dircelene e Asaías." },
  { id: "darla", nome: "Darla", geracao: 2, historia: "Filha caçula de [[dircelene]] e [[asaias]]. É noiva de [[voce|Gustavo]]." },
  {
    id: "voce",
    nome: "Gustavo Cunha Lacerda",
    geracao: 2,
    nascimento: "7 de outubro de 2000",
    naturalidade: "Manaus, Amazonas",
    nacionalidade: "Brasileiro",
    historia: "Gustavo é noivo de [[darla]].",
    retrato: "fotos/gustavo.jpg",
    formacao: [
      { titulo: "Cantinho Prasonhado" },
      { titulo: "EPS (Coeps)" },
      { titulo: "Colégio Expressão", detalhe: "Ensino médio" },
      { titulo: "Instituto Federal de Brasília (IFB)", detalhe: "Ciência da Computação · 2019–2023" }
    ],
    carreira: [
      { titulo: "Tribunal de Contas da União (TCU)", detalhe: "Estágio durante a graduação" },
      { titulo: "Dataprev", detalhe: "Desenvolvimento de software full stack", fonte: "https://github.com/GustavoCunhaLacerda" }
    ],
    links: [
      { titulo: "LinkedIn", url: "https://br.linkedin.com/in/gustavocunhalacerda" },
      { titulo: "GitHub", url: "https://github.com/GustavoCunhaLacerda" }
    ]
  },
  { id: "julia", nome: "Júlia", geracao: 2, historia: "Filha mais velha de Érica e Júnior." },
  { id: "milena", nome: "Milena", geracao: 2, historia: "Filha do meio de Érica e Júnior." },
  { id: "eric", nome: "Eric", geracao: 2, historia: "Filho caçula de Érica e Júnior." },
  { id: "miguel", nome: "Miguel", geracao: 2, historia: "Filho único de Denise e Jonatas." },
  { id: "livia", nome: "Lívia Cunha Lacerda", geracao: 2 },
  { id: "beni", nome: "Beni", geracao: 3, historia: "Filho de Danny e Gabriel." },
  { id: "aurora", nome: "Aurora", categoria: "pet", subtitulo: "Gata", geracao: 3, historia: "Gata da Darla e do Gustavo." }
];

const gruposDeFiliacao = [
  { pais: ["dirce-maria", "mineirao"], filhos: ["tia-mais-velha", "dircelene", "erica", "denise"] },
  { pais: ["tia-mais-velha"], filhos: ["felipe", "william", "maicon", "ariel"] },
  { pais: ["dircelene", "asaias"], filhos: ["danny", "alec", "darla"] },
  { pais: ["erica", "junior"], filhos: ["julia", "milena", "eric"] },
  { pais: ["denise", "jonatas"], filhos: ["miguel"] },
  { pais: ["joaquim-avo", "terezinha"], filhos: ["rejane", "joaquim-uteni", "maria-de-lourdes"] },
  { pais: ["rejane", "marcos"], filhos: ["voce", "livia"] },
  { pais: ["danny", "gabriel"], filhos: ["beni"] }
];

const relacionamentos = [
  { tipo: "relacionamento", de: "tia-mais-velha", para: "antonio", estado: "encerrado", descricao: "Casamento encerrado" },
  { tipo: "relacionamento", de: "rejane", para: "marcos", estado: "encerrado", motivoFim: "Separação", descricao: "Separação" },
  { tipo: "relacionamento", de: "dircelene", para: "asaias", estado: "encerrado", motivoFim: "Divórcio", descricao: "Casamento encerrado por divórcio" },
  { tipo: "relacionamento", de: "erica", para: "junior", estado: "atual", descricao: "Casamento" },
  { tipo: "relacionamento", de: "denise", para: "jonatas", estado: "atual", descricao: "Casamento" },
  {
    tipo: "relacionamento", de: "voce", para: "darla", estado: "atual", descricao: "Noivado",
    marcos: [
      { quando: "2019", texto: "Se conheceram." },
      { quando: "29 de outubro de 2022", texto: "[[voce|Gustavo]] pediu [[darla|Darla]] em namoro." },
      { quando: "2025", texto: "[[darla|Darla]] pediu [[voce|Gustavo]] em noivado." }
    ],
    aniversario: "29 de outubro"
  },
  { tipo: "relacionamento", de: "danny", para: "gabriel", estado: "atual", descricao: "Casamento" }
];

const cuidados = [
  { tipo: "cuidado", de: "darla", para: "aurora" },
  { tipo: "cuidado", de: "voce", para: "aurora" }
];

const vinculos = [
  ...gruposDeFiliacao.flatMap(({ pais, filhos }) =>
    pais.flatMap(de => filhos.map(para => ({ tipo: "filiacao", de, para })))
  ),
  ...cuidados,
  ...relacionamentos
];

// Eventos têm id, titulo, tipo, data, descricao e participantes (IDs).
// Uma viagem usa tipo "viagem" e pode ter destino.
// Amigo secreto usa tipo "amigo-secreto". O resultado de edições concluídas
// pode usar sorteio: [{ de: "id-de-quem-tirou", para: "id-de-quem-foi-tirado" }].
const eventos = [];

// Fotos podem ter pessoa ou evento para ligar a galeria às fichas.
const fotos = [
  { titulo: "Gustavo Cunha Lacerda", arquivo: "fotos/gustavo.jpg", descricao: "Retrato de Gustavo", pessoa: "voce" }
];

const porId = new Map(pessoas.map(pessoa => [pessoa.id, pessoa]));
const paginaPessoa = id => "pessoa.html?id=" + encodeURIComponent(id);
const paginaEvento = evento => "eventos.html?id=" + encodeURIComponent(evento.id) + "&tipo=" + encodeURIComponent(evento.tipo);
function elemento(tag, texto, classe = "") {
  const no = document.createElement(tag);
  no.textContent = texto;
  no.className = classe;
  return no;
}
function linkPara(texto, destino, classe = "") {
  const link = elemento("a", texto, classe);
  link.href = destino;
  return link;
}










