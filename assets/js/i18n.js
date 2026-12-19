/* EN / PT-BR switch.
   English lives in the HTML; this file holds the Portuguese and swaps it in.
   Choice: ?lang=pt|en in the URL, else the last choice (localStorage), else the browser language.
   Uses the same storage key as the dissertation data explorer ("dash-lang"), so the
   choice carries over between the two pages (same origin). */
(function () {
  "use strict";

  const PT = {
    "doc.title": "Lucas Cividanes · Ciência Política",
    "doc.desc": "Lucas Cividanes: doutorando em Ciência Política na Universidade de São Paulo. Pesquisa sobre legislativos locais, eleições e política distributiva no Brasil; publicações, dados e participações na mídia.",
    "skip": "Pular para o conteúdo",
    "photo.alt": "Retrato de Lucas Cividanes",
    "role.1": "Doutorando em Ciência Política, Universidade de São Paulo",
    "role.2": "Cofundador e Diretor de Pesquisa, Akauã",
    "link.lattes": "Currículo Lattes",

    "nav.about": "Sobre",
    "nav.research": "Pesquisa",
    "nav.publications": "Publicações",
    "nav.media": "Mídia",
    "nav.experience": "Experiência",
    "nav.education": "Formação",

    "about.1": "Sou doutorando em Ciência Política na Universidade de São Paulo (USP). Minha pesquisa abrange estudos eleitorais, política distributiva, legislativos locais e governança urbana, com foco em como vereadores dos grandes municípios brasileiros usam os recursos do mandato para construir apoio político. Em 2026, fiz doutorado-sanduíche na Emory University.",
    "about.2": "Paralelamente à vida acadêmica, tenho mais de uma década de experiência em pesquisa aplicada. Sou cofundador da <strong>Akauã</strong>, consultoria em dados e pesquisa onde dirijo projetos de monitoramento e avaliação de políticas públicas, e fui coordenador de inteligência e análise na <strong>Palver</strong>, onde liderei o projeto de pesquisas eleitorais. Antes disso, atuei no setor público na São Paulo Parcerias, na Secretaria de Desenvolvimento Social do Estado de São Paulo e na Secretaria Municipal de Cultura de São Paulo.",
    "about.3": "Sou mestre em Governing the Large Metropolis (trilha de pesquisa em ciência política) pela Sciences Po, bacharel em Ciências Sociais pela USP e em Engenharia Civil pela Escola Politécnica da USP. Em 2026, fui comentarista político do <em>Print da Política</em>, do SBT News.",
    "about.methods": "Métodos e ferramentas",
    "tag.causal": "Inferência causal",
    "tag.survey": "Pesquisa de opinião",
    "tag.eval": "Avaliação de impacto",
    "tag.spatial": "Análise espacial",
    "about.languages": "Idiomas",
    "about.languages.list": "Português (nativo), inglês (fluente), espanhol (avançado), francês (avançado)",

    "research.h": "Pesquisa",
    "research.diss": "Tese em andamento",
    "research.committee": "Orientador: Prof. Glauco Peres da Silva (USP) · Supervisora do doutorado-sanduíche: Profa. Natália S. Bueno (Emory University)",
    "dash.kicker": "Dados interativos",
    "dash.title": "Legisladores locais e suas bases: explorador de dados",
    "dash.desc": "Mapas, filtros e downloads sobre as bases eleitorais (hotspots de votos) de candidatos a vereador em 128 municípios brasileiros (2008–2024) e sobre as emendas parlamentares da Câmara Municipal de São Paulo (2009–2024).",
    "dash.cta": "Abrir o explorador →",
    "research.interests": "Áreas de interesse",
    "int.elections": "Estudos eleitorais",
    "int.distributive": "Política distributiva",
    "int.legislatures": "Legislativos locais",
    "int.urban": "Governança urbana",
    "int.policy": "Avaliação de políticas públicas",
    "int.comm": "Comunicação política",

    "pub.journal": "Artigos em periódicos",
    "pub.conf": "Trabalhos em congressos",
    "pub.chapters": "Capítulos de livros",
    "pub.theses": "Dissertação",
    "pub.reports": "Relatórios técnicos",
    "pub.lapol26": "Pôster, Latin American Political Methods Meeting (LAPolMeth), Universidad de Los Andes, Bogotá, Colômbia, novembro de 2026.",
    "pub.lapol25": "Pôster, Latin American Political Methods Meeting (LAPolMeth), Universidad Adolfo Ibáñez, Viña del Mar, Chile, novembro de 2025.",
    "pub.lapol23": "Pôster, Latin American Political Methods Meeting (LAPolMeth), Recife, outubro de 2023.",
    "pub.prize": "Prix du jury",
    "pub.poster": "Pôster (PDF)",
    "pub.forum19": "Forum International 2019, <em>Urgences Démographiques &amp; Urgences Écologiques: Quels Urbanismes de Transition?</em>, Palais du Luxembourg, Paris, outubro de 2019.",
    "pub.mres": "Dissertação de mestrado, Sciences Po, Paris. Orientador: Prof. Olivier Rozenberg.",

    "media.intro": "Durante a temporada eleitoral de 2026, fui comentarista político em telejornais do SBT News e do UOL News.",
    "media.print": "Programa semanal sobre como a política repercute nas redes sociais e nos grupos de WhatsApp e Telegram.",
    "media.other": "Outros programas",
    "ep.radar": "Telejornal diário · 15 de outubro de 2026",
    "ep.uol": "11 de setembro de 2026",
    "ep.1": "5 de outubro de 2026",
    "ep.2": "14 de setembro de 2026",
    "ep.3": "24 de agosto de 2026",
    "ep.4": "3 de agosto de 2026",
    "media.all": "Todos os episódios do Print da Política no YouTube →",

    "x1.when": "2021 – hoje",
    "x1.role": "Cofundador e Diretor de Pesquisa",
    "x1.desc": "Monitoramento e avaliação de políticas públicas: planejamento e implementação de pesquisas quantitativas e qualitativas, coleta e análise de dados, painéis, indicadores e metodologias de pesquisa.",
    "x2.role": "Coordenador de Inteligência e Análise",
    "x2.desc": "Pesquisa de opinião e escuta social com foco em comunicação política. Coordenei o projeto de pesquisas eleitorais e a equipe de análise de narrativas e engajamento em aplicativos de mensagens (WhatsApp, Telegram), redes sociais e mídias tradicionais.",
    "x3.role": "Assessor de Diretoria, Coordenador do Núcleo de Pesquisa",
    "x3.desc": "Coordenação do Núcleo de Pesquisa da Diretoria de Gestão e Estratégia: pesquisas quantitativas e qualitativas e monitoramento e avaliação de impacto das parcerias.",
    "x4.role": "Diretor Técnico (cientista de dados)",
    "x4.org": "Secretaria de Desenvolvimento Social do Estado de São Paulo",
    "x4.desc": "Monitoramento e avaliação de impacto de políticas de assistência social, critérios de elegibilidade de programas sociais e análises espaciais de vulnerabilidade social com o CadÚnico.",
    "x5.role": "Supervisor Técnico",
    "x5.org": "Secretaria Municipal de Cultura de São Paulo",
    "x5.desc": "Assessoria técnica ao gabinete: monitoramento do Plano de Metas, interlocução com a Câmara Municipal na execução de emendas parlamentares e apoio a parcerias com organizações da sociedade civil (MROSC).",
    "x6.role": "Engenheiro Civil Estrutural",
    "x6.desc": "Modelagem, cálculo e detalhamento de estruturas de concreto armado em projetos de infraestrutura; coordenação de equipes de desenho.",

    "e1.when": "2023 – 2027 (previsão)",
    "e1.deg": "Doutorado em Ciência Política",
    "e1.org": "Universidade de São Paulo (FFLCH-USP)",
    "e2.deg": "Doutorado-sanduíche",
    "e3.deg": "Mestrado Governing the Large Metropolis (trilha de pesquisa em ciência política)",
    "e3.org": "Escola Urbana da Sciences Po, Paris",
    "e4.deg": "Bacharelado em Ciências Sociais",
    "e4.org": "Universidade de São Paulo (FFLCH-USP)",
    "e4.desc": "Intercâmbio no Colégio Universitário da Sciences Po, Paris (2016).",
    "e5.deg": "Bacharelado em Engenharia Civil",
    "e5.org": "Escola Politécnica da Universidade de São Paulo",
    "e5.desc": "Intercâmbio na Faculdade de Engenharia da Universidade de Lund, Suécia (2011–2012).",
    "edu.training": "Cursos complementares e prêmios",
    "t1": "Ciência Política Experimental e Métodos Quantitativos para Análise de Políticas Públicas, <a href=\"http://summerschool.fflch.usp.br/\">IPSA-USP Summer School</a> (2024)",
    "t2": "<a href=\"https://mitxonline.mit.edu/courses/course-v1:MITxT+JPAL102x/\">Desenho e Implementação de Avaliações Randomizadas</a>, MITx e J-PAL (2022)",
    "t3": "Inferência Causal, <a href=\"http://summerschool.fflch.usp.br/\">IPSA-USP Summer School</a> (2021)",
    "t4": "Prix du jury, Forum International 2019, <em>Urgences Démographiques &amp; Urgences Écologiques</em>, Paris (2019)",
    "t5": "Trainee de Gestão Pública, <a href=\"https://vetorbrasil.org/\">Vetor Brasil</a> (2017)",

    "footer.updated": "Última atualização: dezembro de 2026"
  };

  const STORE = "dash-lang";
  const DASH = "https://lucascividanes.github.io/cividanes-phds-diss-data/";
  const original = new Map(); // element -> English content, captured once
  const metaDesc = document.querySelector('meta[name="description"]');
  const EN_META = { title: document.title, desc: metaDesc ? metaDesc.content : "" };

  function pick() {
    let lang = new URLSearchParams(location.search).get("lang");
    if (lang !== "pt" && lang !== "en") {
      try { lang = localStorage.getItem(STORE); } catch (e) { lang = null; }
    }
    if (lang !== "pt" && lang !== "en") {
      lang = (navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en";
    }
    return lang;
  }

  function swap(selector, attr, read, write) {
    document.querySelectorAll(selector).forEach((el) => {
      const key = el.dataset[attr];
      if (!original.has(el)) original.set(el, read(el));
      const pt = PT[key];
      write(el, current === "pt" && pt != null ? pt : original.get(el));
    });
  }

  let current = "en";

  function apply(lang) {
    current = lang;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    swap("[data-i18n]", "i18n", (el) => el.textContent, (el, v) => { el.textContent = v; });
    swap("[data-i18n-html]", "i18nHtml", (el) => el.innerHTML, (el, v) => { el.innerHTML = v; });
    swap("[data-i18n-alt]", "i18nAlt", (el) => el.alt, (el, v) => { el.alt = v; });

    document.title = lang === "pt" ? PT["doc.title"] : EN_META.title;
    if (metaDesc) metaDesc.content = lang === "pt" ? PT["doc.desc"] : EN_META.desc;

    const dash = document.getElementById("dash-link");
    if (dash) dash.href = DASH + "?lang=" + lang;

    document.querySelectorAll(".lang [data-lang]").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  document.querySelectorAll(".lang [data-lang]").forEach((b) => {
    b.addEventListener("click", () => {
      const lang = b.dataset.lang;
      try { localStorage.setItem(STORE, lang); } catch (e) { /* private mode */ }
      const url = new URL(location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      }
      apply(lang);
    });
  });

  apply(pick());
})();
