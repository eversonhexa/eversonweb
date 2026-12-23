(function () {
  var PROJETOS = [
    {
      id: "farmacia",
      tag: "Consultoria Gestão por Processos",
      titulo: "Reestruturação de farmácia hospitalar",
      teaser: "Diagnóstico de layout e processos, POPs e indicadores de gestão à vista.",
      contexto: "Farmácia hospitalar com dificuldades de armazenamento, separação e distribuição de medicamentos para a farmácia de dispensação, alas e blocos do hospital.",
      feito: [
        "Diagnóstico da estrutura física e dos processos",
        "Novo layout físico e reorganização do espaço",
        "Identificação de gaps nos procedimentos (atrasos, baixa rastreabilidade)",
        "Elaboração de procedimentos operacionais padrão (POPs)",
        "Definição de indicadores, prazos de alimentação e painéis de gestão à vista"
      ],
      resultado: "maior eficiência do setor, com processos rastreáveis e menos atrasos na entrega de medicamentos.",
      demo: null
    },
    {
      id: "protheus",
      tag: "Projeto de Implantação ERP",
      titulo: "Implantação de ERP integrado (TOTVS Protheus)",
      teaser: "Integração de compras, estoque, faturamento, financeiro e fiscal num único ERP.",
      contexto: "Dificuldade de integração entre compras, estoque/produção, faturamento, financeiro e contabilidade/fiscal — gerando transtornos na gestão operacional e no atendimento ao fisco.",
      feito: [
        "Levantamento da situação existente",
        "Mapeamento dos processos",
        "Implantação modular do sistema, sem prejudicar o andamento dos processos",
        "Integração de todas as áreas da empresa em um único ERP"
      ],
      resultado: "informação precisa e em tempo real, garantindo maior eficiência e qualidade nas tomadas de decisão.",
      demo: null
    },
    {
      id: "estoque",
      tag: "Desenvolvimento de Sistemas",
      titulo: "Desenvolvimento de Aplicação Web para Controle de Estoque",
      teaser: "Backend em Node.js e Express para substituir planilhas e integrar o fluxo de materiais do almoxarifado.",
      contexto: "Controle de estoque realizado com planilhas ineficientes, dificultando a gestão do fluxo de materiais e gerando retrabalho e informações inconsistentes.",
      feito: [
        "Levantamento da situação existente",
        "Mapeamento dos processos",
        "Modelagem do banco de dados",
        "Desenvolvimento do backend com Node.js e Express",
        "Desenvolvimento da interface web com HTML, CSS e JavaScript",
        "Implantação modular do sistema, sem prejudicar o andamento dos processos",
        "Integração do fluxo de materiais permitindo a comunicação entre todas as áreas da empresa e uma gestão eficiente do almoxarifado"
      ],
      resultado: "informação precisa e em tempo real, garantindo maior eficiência e qualidade nas tomadas de decisão.",
      demo: { label: "Disponível no Youtube", url: "https://www.youtube.com/watch?v=FENbh0c2oSk" }
    },
    {
      id: "biblioteca",
      tag: "Educação e Tecnologia",
      titulo: "Desenvolvimento de sistema de gestão para biblioteca escolar",
      teaser: "Sistema web de acervo e empréstimos, construído em sala de aula com os alunos do curso técnico.",
      contexto: "Necessidade de organizar e controlar o acervo de uma biblioteca escolar, mantendo o cadastro de livros atualizado e permitindo o gerenciamento dos empréstimos, devoluções e fluxo de circulação dos exemplares. O projeto também foi concebido como uma experiência prática de aprendizagem para alunos do curso técnico em Desenvolvimento de Sistemas.",
      feito: [
        "Levantamento dos requisitos e definição das funcionalidades do sistema",
        "Desenvolvimento progressivo da interface web utilizando HTML, CSS e JavaScript",
        "Implementação do backend com Node.js e Express",
        "Modelagem e integração do banco de dados MySQL",
        "Desenvolvimento dos módulos de cadastro de livros e alunos, consulta ao acervo, empréstimos e devoluções",
        "Implementação de autenticação, gerenciamento de sessões e proteção de rotas",
        "Evolução do sistema com funcionalidades de consulta unificada e controle de livros em atraso"
      ],
      resultado: "sistema web integrado ao banco de dados, capaz de gerenciar o acervo e controlar a circulação de livros, desenvolvido passo a passo em sala de aula, proporcionando aos alunos uma experiência prática com as etapas e tecnologias envolvidas na construção de uma aplicação completa.",
      demo: { label: "Disponível no Youtube", url: "https://youtu.be/05qH56KvKhM" }
    },
    {
      id: "habitacional",
      tag: "Em desenvolvimento",
      titulo: "Cadastro Habitacional",
      teaser: "Sistema de gestão para habitação de interesse social.",
      contexto: "Sistema de gestão para habitação de interesse social — levantamento de requisitos e construção dos módulos.",
      feito: [],
      resultado: null,
      demo: null
    }
  ];

  var track = document.getElementById("carousel-track");
  var dotsWrap = document.getElementById("carousel-dots");
  var carousel = document.getElementById("carousel-projetos");
  var modal = document.getElementById("projeto-modal");
  var modalContent = document.getElementById("modal-content");
  var modalClose = document.getElementById("modal-close");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var current = 0;
  var timer = null;
  var lastFocused = null;
  var modalAberto = false;

  PROJETOS.forEach(function (p, i) {
    var slide = document.createElement("article");
    slide.className = "slide";
    slide.tabIndex = 0;
    slide.setAttribute("role", "button");
    slide.setAttribute("aria-label", "Ver detalhes: " + p.titulo);
    slide.innerHTML =
      '<p class="tag">' + p.tag + "</p>" +
      "<h3>" + p.titulo + "</h3>" +
      '<p class="slide-teaser">' + p.teaser + "</p>" +
      '<span class="slide-cta">Ver detalhes →</span>';
    slide.addEventListener("click", function () { abrirModal(p, slide); });
    slide.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); abrirModal(p, slide); }
    });
    track.appendChild(slide);

    var dot = document.createElement("button");
    dot.className = "car-dot";
    dot.setAttribute("aria-label", "Ir para o projeto " + (i + 1));
    dot.setAttribute("aria-current", i === 0 ? "true" : "false");
    dot.addEventListener("click", function () { irPara(i); reiniciarAuto(); });
    dotsWrap.appendChild(dot);
  });

  function irPara(i) {
    current = (i + PROJETOS.length) % PROJETOS.length;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    [].forEach.call(dotsWrap.children, function (dot, idx) {
      dot.setAttribute("aria-current", idx === current ? "true" : "false");
    });
  }

  function proximo() { irPara(current + 1); }
  function anterior() { irPara(current - 1); }

  function iniciarAuto() {
    // Guarda contra início duplicado: evita que dois setInterval fiquem
    // rodando ao mesmo tempo quando mouse/foco disparam em sequência
    // (ex: foco saindo do slide para o botão de fechar do modal).
    if (reduceMotion || modalAberto || timer) return;
    timer = setInterval(proximo, 5500);
  }
  function pararAuto() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  function reiniciarAuto() { pararAuto(); iniciarAuto(); }

  document.getElementById("car-prev").addEventListener("click", function () { anterior(); reiniciarAuto(); });
  document.getElementById("car-next").addEventListener("click", function () { proximo(); reiniciarAuto(); });

  carousel.addEventListener("mouseenter", pararAuto);
  carousel.addEventListener("mouseleave", iniciarAuto);
  carousel.addEventListener("focusin", pararAuto);
  carousel.addEventListener("focusout", iniciarAuto);

  function abrirModal(p, origem) {
    lastFocused = origem;
    modalAberto = true;
    pararAuto();
    var html = '<p class="tag">' + p.tag + '</p><h3 id="modal-title">' + p.titulo + "</h3>";
    if (p.feito.length) {
      html += '<div class="case-grid"><div><h4>Contexto</h4><p>' + p.contexto + "</p></div>" +
        "<div><h4>O que foi feito</h4><ul>" +
        p.feito.map(function (f) { return "<li>" + f + "</li>"; }).join("") +
        "</ul></div></div>";
      if (p.resultado) {
        html += '<p class="result"><strong>Resultado:</strong> ' + p.resultado + "</p>";
      }
      if (p.demo) {
        html += '<p class="result"><strong>Demonstração:</strong> <a href="' + p.demo.url + '" target="_blank" rel="noopener noreferrer">' + p.demo.label + "</a></p>";
      }
    } else {
      html += '<p class="modal-desc">' + p.contexto + "</p>";
    }
    modalContent.innerHTML = html;
    modal.hidden = false;
    modalClose.focus();
    document.body.style.overflow = "hidden";
  }

  function fecharModal() {
    modal.hidden = true;
    modalAberto = false;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
    iniciarAuto();
  }

  modalClose.addEventListener("click", fecharModal);
  modal.addEventListener("click", function (ev) { if (ev.target === modal) fecharModal(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !modal.hidden) fecharModal();
  });

  irPara(0);
  iniciarAuto();
})();
