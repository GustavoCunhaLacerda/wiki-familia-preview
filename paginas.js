const id = new URLSearchParams(window.location.search).get("id");

function secao(conteudo, titulo, itens, vazio) {
  const bloco = elemento("section", "", "detail-section");
  bloco.append(elemento("h2", titulo));
  if (itens.length) {
    const lista = elemento("ul", "", "entries");
    for (const item of itens) {
      const linha = elemento("li", "");
      linha.append(item);
      lista.append(linha);
    }
    bloco.append(lista);
  } else {
    bloco.append(elemento("p", vazio));
  }
  conteudo.append(bloco);
}

const padraoWiki = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

function textoWiki(destino, texto, perfilId) {
  let cursor = 0;
  for (const trecho of texto.matchAll(padraoWiki)) {
    destino.append(texto.slice(cursor, trecho.index));
    const pessoa = porId.get(trecho[1]);
    const rotulo = trecho[2] ?? pessoa?.nome ?? trecho[1];
    destino.append(pessoa && pessoa.id !== perfilId ? linkPara(rotulo, paginaPessoa(pessoa.id)) : rotulo);
    cursor = trecho.index + trecho[0].length;
  }
  destino.append(texto.slice(cursor));
}

function linksDePessoas(ids, exceto) {
  return [...new Set(ids)].filter(id => id !== exceto && porId.has(id))
    .map(id => linkPara(porId.get(id).nome, paginaPessoa(id)));
}

function perfil(conteudo, pessoa) {
  conteudo.append(linkPara("← Voltar à árvore", "index.html", "back"));
  if (!pessoa) {
    conteudo.append(elemento("h1", "Pessoa não encontrada"));
    return;
  }
  document.title = pessoa.nome + " · Nossa família";
  const cabecalho = elemento("header", "", "profile-header");
  const iniciais = pessoa.nome.split(" ").slice(0, 2).map(parte => parte[0]).join("");
  const avatar = elemento("span", pessoa.categoria === "pet" ? "🐾" : iniciais, "profile-avatar");
  avatar.setAttribute("aria-hidden", "true");
  if (pessoa.retrato) {
    const imagem = elemento("img", "", "profile-portrait");
    imagem.src = pessoa.retrato;
    imagem.alt = "Foto de " + pessoa.nome;
    avatar.replaceChildren(imagem);
    avatar.removeAttribute("aria-hidden");
  }
  const nome = elemento("div", "", "profile-name");
  nome.append(elemento("h1", pessoa.nome));
  cabecalho.append(avatar, nome);
  conteudo.append(cabecalho);
  if (pessoa.categoria === "pet") {
    conteudo.classList.add("pet-profile");
    nome.append(elemento("p", pessoa.subtitulo ?? "Animal de estimação", "profile-kind"));
  }
  if (pessoa.nascimento || pessoa.naturalidade) {
    nome.append(elemento("p", [pessoa.nascimento, pessoa.naturalidade].filter(Boolean).join(" · "), "profile-period"));
  }
  if (pessoa.nacionalidade) nome.append(elemento("p", pessoa.nacionalidade));
  if (pessoa.anoFalecimento || (pessoa.anoNascimento && !pessoa.nascimento)) {
    const periodo = pessoa.anoNascimento && pessoa.anoFalecimento
      ? pessoa.anoNascimento + "–" + pessoa.anoFalecimento
      : pessoa.anoNascimento ? "Nascimento em " + pessoa.anoNascimento : "Falecimento em " + pessoa.anoFalecimento;
    nome.append(elemento("p", periodo, "profile-period"));
  }
  if (pessoa.nomeAnterior) nome.append(elemento("p", "Nome anterior · " + pessoa.nomeAnterior));
  if (pessoa.idadeInformada !== undefined && !pessoa.anoFalecimento) {
    nome.append(elemento("p", "Idade informada · " + pessoa.idadeInformada + " anos"));
  }
  if (pessoa.historia) {
    const sobre = elemento("section", "", "detail-section");
    const biografia = elemento("p", "");
    textoWiki(biografia, pessoa.historia, pessoa.id);
    sobre.append(elemento("h2", "Sobre"), biografia);
    conteudo.append(sobre);
  }
  for (const [titulo, registros] of [["Formação", pessoa.formacao], ["Trajetória profissional", pessoa.carreira]]) {
    if (!registros?.length) continue;
    const itens = registros.map(registro => {
      const item = elemento("div", "");
      item.append(registro.fonte ? linkPara(registro.titulo, registro.fonte) : elemento("strong", registro.titulo));
      if (registro.detalhe) item.append(elemento("span", registro.detalhe, "entry-meta"));
      return item;
    });
    secao(conteudo, titulo, itens);
  }
  if (pessoa.links?.length) {
    secao(conteudo, "Links", pessoa.links.map(link => linkPara(link.titulo, link.url)));
  }
  if (pessoa.memorias?.length) {
    const recordacoes = pessoa.memorias.map(memoria => {
      const registro = elemento("article", "", "memory");
      if (memoria.titulo) registro.append(elemento("h3", memoria.titulo));
      if (memoria.texto) registro.append(elemento("p", memoria.texto));
      if (memoria.foto) {
        const imagem = elemento("img", "");
        imagem.src = memoria.foto;
        imagem.alt = memoria.descricaoFoto ?? "";
        imagem.loading = "lazy";
        registro.append(imagem);
      }
      return registro;
    });
    secao(conteudo, "Memórias", recordacoes);
  }

  const relacionados = vinculos.filter(v => v.de === pessoa.id || v.para === pessoa.id);
  const outro = v => porId.get(v.de === pessoa.id ? v.para : v.de);
  const filiacoes = relacionados.filter(v => v.tipo === "filiacao");
  for (const [titulo, conexoes] of [
    ["Pais", filiacoes.filter(v => v.para === pessoa.id)],
    ["Filhos", filiacoes.filter(v => v.de === pessoa.id)]
  ]) {
    const links = conexoes.map(outro).filter(Boolean).map(p => linkPara(p.nome, paginaPessoa(p.id)));
    if (links.length) secao(conteudo, titulo, links);
  }
  const pais = filiacoes.filter(v => v.para === pessoa.id).map(v => v.de);
  const ancestrais = vinculos.filter(v => v.tipo === "filiacao" && pais.includes(v.para)).map(v => v.de);
  const irmaos = vinculos.filter(v => v.tipo === "filiacao" && pais.includes(v.de)).map(v => v.para);
  for (const [titulo, ids] of [["Irmãos", irmaos], ["Avós", ancestrais]]) {
    const links = linksDePessoas(ids, pessoa.id);
    if (links.length) secao(conteudo, titulo, links);
  }
  const animais = relacionados.filter(v => v.tipo === "cuidado" && v.de === pessoa.id);
  const tutores = relacionados.filter(v => v.tipo === "cuidado" && v.para === pessoa.id);
  for (const [titulo, conexoes] of [["Animais de estimação", animais], ["Tutores", tutores]]) {
    const links = conexoes.map(outro).filter(Boolean).map(p => linkPara(p.nome, paginaPessoa(p.id)));
    if (links.length) secao(conteudo, titulo, links);
  }
  const relacoes = relacionados.filter(v => v.tipo === "relacionamento" && outro(v));
  if (pessoa.categoria !== "pet") mostrarRelacionamentos(conteudo, relacoes, outro, pessoa.id);
  const mencoes = pessoas.filter(p => [...(p.historia ?? "").matchAll(padraoWiki)].some(trecho => trecho[1] === pessoa.id));
  const backlinks = linksDePessoas(mencoes.map(p => p.id), pessoa.id);
  if (backlinks.length) secao(conteudo, "Mencionado em", backlinks);
  const participacoes = eventos.filter(evento => evento.participantes.includes(pessoa.id));
  if (pessoa.categoria !== "pet" || participacoes.length) {
    secao(conteudo, "Eventos", participacoes.map(evento => linkPara(evento.titulo, paginaEvento(evento))), "Nenhuma participação registrada.");
  }
}

function mostrarRelacionamentos(conteudo, relacoes, outro, perfilId) {
  for (const [estado, titulo, vazio] of [
    ["atual", "Relacionamentos atuais", "Nenhum relacionamento atual registrado."],
    ["encerrado", "Histórico de relacionamentos", "Nenhum relacionamento passado registrado."]
  ]) {
    const itens = relacoes.filter(v => v.estado === estado).map(v => {
      const p = outro(v);
      const dados = elemento("div", "");
      dados.append(linkPara(p.nome, paginaPessoa(p.id)));
      if (v.descricao) dados.append(elemento("span", v.descricao, "entry-meta"));
      if (v.inicio || v.fim) {
        const periodo = [v.inicio && "Início " + v.inicio, v.fim && "Fim " + v.fim].filter(Boolean).join(" · ");
        dados.append(elemento("span", periodo, "entry-meta"));
      }
      if (v.marcos?.length) {
        const linhaDoTempo = elemento("ol", "", "entry-timeline");
        for (const marco of v.marcos) {
          const item = elemento("li", "");
          item.append(elemento("strong", marco.quando), " · ");
          textoWiki(item, marco.texto, perfilId);
          linhaDoTempo.append(item);
        }
        dados.append(linhaDoTempo);
      }
      if (v.aniversario) dados.append(elemento("span", "Aniversário de namoro · " + v.aniversario, "entry-meta"));
      return dados;
    });
    secao(conteudo, titulo, itens, vazio);
  }

}

const categoriasEvento = {
  viagem: { titulo: "Viagens", vazio: "Nenhuma viagem registrada." },
  "amigo-secreto": { titulo: "Amigo Secreto", vazio: "Nenhuma edição registrada." }
};

function galeria(conteudo, imagens) {
  const grade = elemento("div", "", "gallery-grid");
  for (const foto of imagens) {
    const ficha = elemento("figure", "", "gallery-item");
    const imagem = elemento("img", "");
    imagem.src = foto.arquivo;
    imagem.alt = foto.descricao ?? "";
    imagem.loading = "lazy";
    const legenda = elemento("figcaption", "");
    const pessoa = porId.get(foto.pessoa);
    const evento = eventos.find(item => item.id === foto.evento);
    legenda.append(pessoa ? linkPara(foto.titulo, paginaPessoa(pessoa.id)) :
      evento ? linkPara(foto.titulo, paginaEvento(evento)) : elemento("span", foto.titulo));
    ficha.append(imagem, legenda);
    grade.append(ficha);
  }
  conteudo.append(grade);
}

function paginaEventos(conteudo) {
  const tipo = new URLSearchParams(window.location.search).get("tipo");
  const categoria = Object.hasOwn(categoriasEvento, tipo) ? categoriasEvento[tipo] : null;
  if (id === null) {
    const titulo = categoria?.titulo ?? "Eventos da família";
    document.title = titulo + " · Nossa família";
    conteudo.append(elemento("h1", titulo));
    const lista = categoria ? eventos.filter(evento => evento.tipo === tipo) : eventos;
    secao(conteudo, categoria ? "Registros" : "Todos os eventos",
      lista.map(evento => linkPara(evento.titulo, paginaEvento(evento))),
      categoria?.vazio ?? "Nenhum evento registrado.");
    return;
  }
  const evento = eventos.find(item => item.id === id);
  const tipoEvento = evento?.tipo ?? tipo;
  const retorno = Object.hasOwn(categoriasEvento, tipoEvento) ? "eventos.html?tipo=" + tipoEvento : "eventos.html";
  conteudo.append(linkPara("← Voltar à lista", retorno, "back"));
  if (!evento) {
    conteudo.append(elemento("h1", "Evento não encontrado"));
    return;
  }
  document.title = evento.titulo + " · Nossa família";
  conteudo.append(elemento("h1", evento.titulo));
  const detalhes = [evento.data, evento.destino].filter(Boolean);
  if (detalhes.length) conteudo.append(elemento("p", detalhes.join(" · ")));
  if (evento.descricao) conteudo.append(elemento("p", evento.descricao));
  const participantes = evento.participantes.map(id => porId.get(id)).filter(Boolean);
  secao(conteudo, "Participantes", participantes.map(p => linkPara(p.nome, paginaPessoa(p.id))), "Nenhum participante registrado.");
  if (evento.tipo === "amigo-secreto") {
    const pares = (evento.sorteio ?? []).filter(par => porId.has(par.de) && porId.has(par.para)).map(par => {
      const linha = elemento("span", "");
      linha.append(linkPara(porId.get(par.de).nome, paginaPessoa(par.de)), " tirou ",
        linkPara(porId.get(par.para).nome, paginaPessoa(par.para)));
      return linha;
    });
    secao(conteudo, "Quem tirou quem", pares, "O resultado desta edição ainda não foi registrado.");
  }
  const imagens = fotos.filter(foto => foto.evento === evento.id);
  if (imagens.length) {
    conteudo.append(elemento("h2", "Fotos"));
    galeria(conteudo, imagens);
  }
}

const pessoa = document.querySelector("#pessoa");
const paginaGaleria = document.querySelector("#galeria");
if (pessoa) perfil(pessoa, porId.get(id));
else if (paginaGaleria) {
  paginaGaleria.append(elemento("h1", "Galeria"));
  if (fotos.length) galeria(paginaGaleria, fotos);
  else paginaGaleria.append(elemento("p", "Nenhuma foto cadastrada."));
} else paginaEventos(document.querySelector("#eventos"));

