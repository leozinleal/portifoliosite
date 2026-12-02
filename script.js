// =========================================================
// Configuração
// =========================================================
// WhatsApp: código do país + DDD + número, só números.
const WHATSAPP = "5551998783897";
const MENSAGEM = "Olá, Leonardo! Vi seu portfólio e gostaria de um orçamento.";

// Planos e extras do montador de orçamento. Mude os valores aqui.
// Os valores dos cards de planos ficam no index.html (seção "Planos").
const PLANOS = {
  essencial:    { nome: "Página única",  preco: 250 },
  profissional: { nome: "Site completo", preco: 600 },
  sistema:      { nome: "Sistema",       preco: null }, // null = sob consulta
};
// "planos" diz em quais planos o extra aparece (no Site completo, alguns já vêm inclusos).
const EXTRAS = [
  { id: "galeria",  nome: "Galeria de fotos",                    preco: 50,  planos: ["essencial"] },
  { id: "reserva",  nome: "Reserva ou pedido pelo WhatsApp",     preco: 100, planos: ["essencial"] },
  { id: "dominio",  nome: "Configurar domínio próprio",          preco: 30,  planos: ["essencial"] },
  { id: "catalogo", nome: "Cardápio, quartos ou catálogo",       preco: 80,  planos: ["essencial", "profissional"] },
  { id: "google",   nome: "Cadastro no Google Maps",             preco: 50,  planos: ["essencial", "profissional"] },
  { id: "idioma",   nome: "Versão em espanhol ou inglês",        preco: 150, planos: ["essencial", "profissional"] },
  { id: "manut",    nome: "Manutenção mensal",                   preco: 50,  planos: ["essencial", "profissional"], mensal: true },
];

// =========================================================
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const brl = (v) => "R$ " + v.toLocaleString("pt-BR");
const waLink = (texto) => WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
  : "https://instagram.com/leozin_silvs";
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Ano no rodapé
$$(".js-year").forEach((el) => (el.textContent = new Date().getFullYear()));

// WhatsApp nos botões de contato
if (WHATSAPP) {
  const link = waLink(MENSAGEM);
  $$(".js-whatsapp").forEach((el) => { el.href = link; el.hidden = false; });
  $$(".js-contact").forEach((el) => { el.href = link; el.target = "_blank"; el.rel = "noopener"; });
}

// Menu no celular + borda ao rolar
const nav = $(".nav");
const toggle = $(".nav__toggle");
const menu = $("#menu");
const closeMenu = () => {
  menu.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menu");
};
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
$$("a", menu).forEach((a) => a.addEventListener("click", closeMenu));
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Luz que segue o mouse (fundo e bordas dos cards)
if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  const spot = $(".spotlight");
  window.addEventListener("pointermove", (e) => {
    spot.style.setProperty("--mx", e.clientX + "px");
    spot.style.setProperty("--my", e.clientY + "px");
  }, { passive: true });
  $$(".glow").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", e.clientX - r.left + "px");
      card.style.setProperty("--y", e.clientY - r.top + "px");
    });
  });
}

// Entrada suave das seções + efeito "decodificando" nos títulos pequenos
const scramble = (el) => {
  const final = el.dataset.text || el.textContent;
  el.dataset.text = final;
  if (reduceMotion) return;
  const chars = "!<>-_\\/[]{}=+*^?#01";
  let frame = 0;
  const total = 18;
  el.setAttribute("aria-label", final);
  const tick = () => {
    const done = Math.floor((frame / total) * final.length);
    el.textContent = final.split("").map((c, i) =>
      i < done || c === " " ? c : chars[Math.floor(Math.random() * chars.length)]).join("");
    if (frame++ < total) requestAnimationFrame(() => setTimeout(tick, 28));
    else el.textContent = final;
  };
  tick();
};
const revealEls = $$(".section__head, .card, .project, .plan, .builder, .log li, .about, .contact, .clients");
if ("IntersectionObserver" in window && !reduceMotion) {
  revealEls.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible");
      $$(".js-scramble", en.target).forEach(scramble);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach((el) => io.observe(el));
}

// =========================================================
// Filtro de projetos
// =========================================================
const projects = $$(".project");
const filterBtns = $$(".filters button");
const applyFilter = (f) => {
  filterBtns.forEach((b) => {
    const on = b.dataset.filter === f;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  projects.forEach((p) => {
    const show = f === "todos" || p.dataset.kind === f;
    p.classList.toggle("is-hidden", !show);
    p.classList.remove("is-in");
    if (show) { void p.offsetWidth; p.classList.add("is-in", "is-visible"); }
  });
};
filterBtns.forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));

// Logos dos clientes levam até o projeto
const goToProject = (id) => {
  applyFilter("todos");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  el.classList.add("is-visible");
};
$$("[data-goto]").forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  goToProject(a.dataset.goto);
}));

// =========================================================
// Montador de orçamento
// =========================================================
const form = $("#builder");
const extrasBox = $("#extras-list");
const extrasSet = $("#extras");
const jsonOut = $("#builder-json");
const totalOut = $("#builder-total");
const sendBtn = $("#builder-send");

const renderExtras = () => {
  const plano = form.plano.value;
  const marcados = new Set($$("input[name=extra]:checked", form).map((i) => i.value));
  const lista = EXTRAS.filter((x) => x.planos.includes(plano));
  extrasBox.innerHTML = lista.map((x) => `
    <label><input type="checkbox" name="extra" value="${x.id}" ${marcados.has(x.id) ? "checked" : ""}>
      <span>${x.nome}<em>+ ${brl(x.preco)}${x.mensal ? "/mês" : ""}</em></span></label>`).join("");
  extrasSet.disabled = plano === "sistema";
  extrasSet.hidden = plano === "sistema";
};

const updateBuilder = () => {
  const negocio = form.negocio.value;
  const plano = PLANOS[form.plano.value];
  const extras = $$("input[name=extra]:checked", form).map((i) => EXTRAS.find((x) => x.id === i.value));
  const unicos = extras.filter((x) => !x.mensal);
  const mensais = extras.filter((x) => x.mensal);
  const total = plano.preco === null ? null : plano.preco + unicos.reduce((s, x) => s + x.preco, 0);
  const mensal = mensais.reduce((s, x) => s + x.preco, 0);

  const totalTxt = total === null ? "sob consulta" : "a partir de " + brl(total);
  totalOut.innerHTML = total === null
    ? "sob consulta"
    : `<small>a partir de</small>${brl(total)}${mensal ? ` <small>+ ${brl(mensal)}/mês</small>` : ""}`;

  const str = (s) => `<span class="s">"${esc(s)}"</span>`;
  const linhas = [
    `  <span class="k">"negocio"</span><span class="p">:</span> ${str(negocio)}`,
    `  <span class="k">"projeto"</span><span class="p">:</span> ${str(plano.nome)}`,
  ];
  if (form.plano.value !== "sistema") {
    linhas.push(`  <span class="k">"extras"</span><span class="p">:</span> [${extras.length
      ? "\n" + extras.map((x) => "    " + str(x.nome)).join('<span class="p">,</span>\n') + "\n  "
      : ""}]`);
  }
  linhas.push(`  <span class="k">"estimativa"</span><span class="p">:</span> ${total === null ? str("sob consulta") : `<span class="n">${total}</span>`}`);
  if (mensal) linhas.push(`  <span class="k">"mensal"</span><span class="p">:</span> <span class="n">${mensal}</span>`);
  jsonOut.innerHTML = `<span class="p">{</span>\n${linhas.join('<span class="p">,</span>\n')}\n<span class="p">}</span>`;

  const msg = [
    "Olá, Leonardo! Montei um orçamento no seu site:",
    `• Negócio: ${negocio}`,
    `• Projeto: ${plano.nome}`,
    extras.length ? `• Extras: ${extras.map((x) => x.nome).join(", ")}` : null,
    `• Estimativa: ${totalTxt}${mensal ? ` + ${brl(mensal)}/mês` : ""}`,
  ].filter(Boolean).join("\n");
  sendBtn.href = waLink(msg);
};

form.addEventListener("change", (e) => {
  if (e.target.name === "plano") renderExtras();
  updateBuilder();
});
renderExtras();
updateBuilder();

// Botões "Quero este" dos planos
$$("[data-plan]").forEach((b) => b.addEventListener("click", () => {
  const radio = $(`input[name=plano][value=${b.dataset.plan}]`, form);
  radio.checked = true;
  renderExtras();
  updateBuilder();
  $("#orcamento").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}));

// =========================================================
// Terminal interativo
// =========================================================
const body = $("#term-body");
const input = $("#term-input");
const history = [];
let hIndex = 0;
let busy = false;

const print = (html, cls = "") => {
  const p = document.createElement("p");
  if (cls) p.className = cls;
  p.innerHTML = html;
  body.appendChild(p);
  body.scrollTop = body.scrollHeight;
  return p;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));
const typeCmd = async (cmd) => {
  const p = print("", "cmd");
  for (const ch of cmd) { p.textContent += ch; await sleep(45); }
};
const link = (href, txt) => `<a href="${href}">${txt}</a>`;
const ext = (href, txt) => `<a href="${href}" target="_blank" rel="noopener">${txt}</a>`;

const COMMANDS = {
  ajuda: () => [
    '<span class="c-dim">comandos disponíveis:</span>',
    '  <span class="c-cyan">sobre</span>      quem sou eu',
    '  <span class="c-cyan">projetos</span>   trabalhos no ar',
    '  <span class="c-cyan">planos</span>     valores',
    '  <span class="c-cyan">orcamento</span>  monte o seu site',
    '  <span class="c-cyan">contato</span>    fale comigo',
    '  <span class="c-cyan">stack</span>      tecnologias que uso',
    '  <span class="c-cyan">limpar</span>     limpa a tela',
  ],
  sobre: () => [
    '<span class="c-green">Leonardo Leal</span> · desenvolvedor web',
    'formando em ADS pela ULBRA Torres',
    'mora em Capão da Canoa/RS e atende o Litoral Norte',
    `mais em ${link("#sobre", "#sobre")}`,
  ],
  projetos: () => [
    '<span class="c-dim">drwxr-xr-x</span>  ' + link("#soberana", "soberana/") + '      sistema de gestão de obras',
    '<span class="c-dim">drwxr-xr-x</span>  ' + link("#raysa", "advocacia/") + '     site institucional',
    '<span class="c-dim">drwxr-xr-x</span>  ' + link("#playesports", "playesports/") + '   reserva de quadras',
    '<span class="c-dim">drwxr-xr-x</span>  ' + link("#intellipath", "intellipath/") + '   estudos com IA',
  ],
  planos: () => [
    `<span class="c-cyan">essencial</span>     página única     a partir de <span class="c-green">R$ 250</span>`,
    `<span class="c-cyan">profissional</span>  site completo    a partir de <span class="c-green">R$ 600</span>`,
    `<span class="c-cyan">sob medida</span>    sistema          <span class="c-amber">sob consulta</span>`,
    `detalhes em ${link("#planos", "#planos")}`,
  ],
  orcamento: () => {
    setTimeout(() => $("#orcamento").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }), 700);
    return ['abrindo o montador de orçamento<span class="c-dim">...</span>'];
  },
  contato: () => [
    `whatsapp   ${ext(waLink(MENSAGEM), "(51) 99878-3897")}`,
    `instagram  ${ext("https://instagram.com/leozin_silvs", "@leozin_silvs")}`,
    `github     ${ext("https://github.com/leozinleal", "leozinleal")}`,
  ],
  stack: () => ['React · JavaScript · Supabase · Node · n8n · Vercel · IA (Gemini)'],
  data: () => [new Date().toLocaleString("pt-BR", { dateStyle: "full", timeStyle: "short" })],
  limpar: () => { body.innerHTML = ""; return []; },
  sudo: () => ['<span class="c-pink">permissão negada:</span> aqui quem manda é o cliente 😄'],
};
const ALIASES = { help: "ajuda", whoami: "sobre", ls: "projetos", clear: "limpar", cls: "limpar", precos: "planos", preco: "planos", valores: "planos", whatsapp: "contato", date: "data" };
const normalize = (s) => s.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const run = async (raw, { typed = false } = {}) => {
  const original = raw.trim();
  if (!original || busy) return;
  busy = true;
  $$(".cursor", body).forEach((c) => c.remove());
  if (typed) await typeCmd(original);
  else print(esc(original), "cmd");
  history.push(original);
  hIndex = history.length;
  const word = normalize(original).split(/\s+/)[0];
  const fn = COMMANDS[ALIASES[word] || word];
  const out = fn
    ? fn()
    : [`<span class="c-pink">comando não encontrado:</span> ${esc(original)}`, 'digite <span class="c-cyan">ajuda</span> para ver os comandos'];
  for (const line of out) { await sleep(55); print(line); }
  if (out.length) print("&nbsp;");
  busy = false;
};

$("#term-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = input.value;
  input.value = "";
  run(v);
});
input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && hIndex > 0) { input.value = history[--hIndex]; e.preventDefault(); }
  if (e.key === "ArrowDown") { hIndex = Math.min(history.length, hIndex + 1); input.value = history[hIndex] || ""; }
});
$$(".term__chips button").forEach((b) => b.addEventListener("click", () => run(b.dataset.cmd, { typed: true })));
// Links internos do terminal rolam a página (e mostram o projeto se estiver filtrado)
body.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href").slice(1);
  if (projects.some((p) => p.id === id)) { e.preventDefault(); goToProject(id); }
});

// Abertura: digita "whoami" sozinho
(async () => {
  busy = true;
  await sleep(500);
  await typeCmd("whoami");
  for (const line of [
    '<span class="c-green">Leonardo Leal</span> · desenvolvedor web · Capão da Canoa/RS',
    'sites, sistemas e automações para negócios do Litoral Norte',
    "&nbsp;",
  ]) { await sleep(70); print(line); }
  await typeCmd("cat planos.txt");
  for (const line of COMMANDS.planos().slice(0, 3)) { await sleep(70); print(line); }
  print("&nbsp;");
  print('<span class="c-dim">digite</span> <span class="c-cyan">ajuda</span> <span class="c-dim">ou toque num comando abaixo</span> <span class="cursor"></span>');
  busy = false;
})();
