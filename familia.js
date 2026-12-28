const pessoas = [
  {
    "id": "exemplo-avo",
    "nome": "Avó de exemplo",
    "geracao": 0
  },
  {
    "id": "exemplo-adulto",
    "nome": "Pessoa de exemplo",
    "geracao": 1
  },
  {
    "id": "exemplo-jovem",
    "nome": "Parente de exemplo",
    "geracao": 2
  },
  {
    "id": "voce",
    "nome": "Gustavo Cunha Lacerda",
    "geracao": 2,
    "nascimento": "7 de outubro de 2000",
    "naturalidade": "Manaus, Amazonas",
    "nacionalidade": "Brasileiro",
    "historia": "Gustavo é noivo de [[darla]].",
    "retrato": "fotos/gustavo.jpg",
    "formacao": [
      {
        "titulo": "Cantinho Prasonhado"
      },
      {
        "titulo": "EPS (Coeps)"
      },
      {
        "titulo": "Colégio Expressão",
        "detalhe": "Ensino médio"
      },
      {
        "titulo": "Instituto Federal de Brasília (IFB)",
        "detalhe": "Ciência da Computação · 2019–2023"
      }
    ],
    "carreira": [
      {
        "titulo": "Tribunal de Contas da União (TCU)",
        "detalhe": "Estágio durante a graduação"
      },
      {
        "titulo": "Dataprev",
        "detalhe": "Desenvolvimento de software full stack",
        "fonte": "https://github.com/GustavoCunhaLacerda"
      }
    ],
    "links": [
      {
        "titulo": "LinkedIn",
        "url": "https://br.linkedin.com/in/gustavocunhalacerda"
      },
      {
        "titulo": "GitHub",
        "url": "https://github.com/GustavoCunhaLacerda"
      }
    ]
  },
  {
    "id": "darla",
    "nome": "Darla",
    "geracao": 2,
    "historia": "Darla é noiva de [[voce|Gustavo]]."
  }
];

const gruposDeFiliacao = [
  {
    "pais": [
      "exemplo-avo"
    ],
    "filhos": [
      "exemplo-adulto"
    ]
  },
  {
    "pais": [
      "exemplo-adulto"
    ],
    "filhos": [
      "exemplo-jovem"
    ]
  }
];

const cuidados = [];

const vinculos = [
  {
    "tipo": "filiacao",
    "de": "exemplo-avo",
    "para": "exemplo-adulto"
  },
  {
    "tipo": "filiacao",
    "de": "exemplo-adulto",
    "para": "exemplo-jovem"
  },
  {
    "tipo": "relacionamento",
    "de": "voce",
    "para": "darla",
    "estado": "atual",
    "descricao": "Noivado",
    "marcos": [
      {
        "quando": "2019",
        "texto": "Se conheceram."
      },
      {
        "quando": "29 de outubro de 2022",
        "texto": "[[voce|Gustavo]] pediu [[darla|Darla]] em namoro."
      },
      {
        "quando": "2025",
        "texto": "[[darla|Darla]] pediu [[voce|Gustavo]] em noivado."
      }
    ],
    "aniversario": "29 de outubro"
  }
];

const eventos = [
  {
    "id": "viagem-exemplo",
    "titulo": "Viagem de exemplo",
    "tipo": "viagem",
    "destino": "Destino ilustrativo",
    "descricao": "Registro fictício para mostrar como uma viagem aparece na wiki.",
    "participantes": [
      "exemplo-adulto",
      "exemplo-jovem"
    ]
  },
  {
    "id": "amigo-secreto-exemplo",
    "titulo": "Amigo Secreto de exemplo",
    "tipo": "amigo-secreto",
    "descricao": "Edição fictícia concluída.",
    "participantes": [
      "exemplo-avo",
      "exemplo-adulto",
      "exemplo-jovem"
    ],
    "sorteio": [
      {
        "de": "exemplo-avo",
        "para": "exemplo-adulto"
      },
      {
        "de": "exemplo-adulto",
        "para": "exemplo-jovem"
      },
      {
        "de": "exemplo-jovem",
        "para": "exemplo-avo"
      }
    ]
  }
];

const fotos = [
  {
    "titulo": "Gustavo Cunha Lacerda",
    "arquivo": "fotos/gustavo.jpg",
    "descricao": "Retrato de Gustavo",
    "pessoa": "voce"
  }
];

const relacionamentos = [
  {
    "tipo": "relacionamento",
    "de": "voce",
    "para": "darla",
    "estado": "atual",
    "descricao": "Noivado",
    "marcos": [
      {
        "quando": "2019",
        "texto": "Se conheceram."
      },
      {
        "quando": "29 de outubro de 2022",
        "texto": "[[voce|Gustavo]] pediu [[darla|Darla]] em namoro."
      },
      {
        "quando": "2025",
        "texto": "[[darla|Darla]] pediu [[voce|Gustavo]] em noivado."
      }
    ],
    "aniversario": "29 de outubro"
  }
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








