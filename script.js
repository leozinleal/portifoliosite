// =========================================================
// Configuração: preencha seu WhatsApp para ativar os botões.
// Formato: código do país + DDD + número, só números.
// Exemplo: "5551999999999"
// =========================================================
const WHATSAPP = "5551998783897";
const MENSAGEM = "Olá, Leonardo! Vi seu portfólio e gostaria de um orçamento.";

// Ano no rodapé
document.querySelectorAll(".js-year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// WhatsApp: mostra o botão e troca o "Pedir um orçamento" para o WhatsApp
if (WHATSAPP) {
  const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM)}`;
  document.querySelectorAll(".js-whatsapp").forEach((el) => {
    el.href = link;
    el.hidden = false;
  });
  document.querySelectorAll(".js-contact").forEach((el) => {
    el.href = link;
  });
}

// Menu no celular
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    })
  );
}
