
/* =========================================
   CONTAPRO CONTABILIDADE
   JAVASCRIPT PURO - SEM FRAMEWORKS
========================================= */

"use strict";

// =========================================
// MENU MOBILE
// =========================================

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );

  });

  mainNav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      mainNav.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Abrir menu");

    });

  });

}


// =========================================
// PERGUNTAS FREQUENTES (FAQ)
// =========================================

document.querySelectorAll(".faq-question").forEach((button) => {

  button.addEventListener("click", () => {

    const currentItem = button.closest(".faq-item");

    const willOpen = !currentItem.classList.contains("open");

    // Fecha todas as perguntas.
    document.querySelectorAll(".faq-item").forEach((item) => {

      item.classList.remove("open");

      item.querySelector(".faq-question")
        .setAttribute("aria-expanded", "false");

    });

    // Abre somente a pergunta selecionada.
    if (willOpen) {

      currentItem.classList.add("open");

      button.setAttribute("aria-expanded", "true");

    }

  });

});


// =========================================
// SELEÇÃO AUTOMÁTICA DE SERVIÇOS
// =========================================

document.querySelectorAll("[data-service]").forEach((link) => {

  link.addEventListener("click", () => {

    const serviceSelect = document.querySelector("#service");

    if (serviceSelect) {

      serviceSelect.value = link.dataset.service;

    }

  });

});


// =========================================
// MÁSCARA DE TELEFONE
// =========================================

const phoneInput = document.querySelector("#phone");

if (phoneInput) {

  phoneInput.addEventListener("input", (event) => {

    let digits = event.target.value
      .replace(/\D/g, "")
      .slice(0, 11);

    if (digits.length > 10) {

      digits = digits.replace(
        /^(\d{2})(\d{5})(\d{0,4}).*/,
        "($1) $2-$3"
      );

    } else if (digits.length > 6) {

      digits = digits.replace(
        /^(\d{2})(\d{4})(\d{0,4}).*/,
        "($1) $2-$3"
      );

    } else if (digits.length > 2) {

      digits = digits.replace(
        /^(\d{2})(\d{0,5})/,
        "($1) $2"
      );

    } else if (digits.length > 0) {

      digits = digits.replace(
        /^(\d*)/,
        "($1"
      );

    }

    event.target.value = digits;

  });

}


// =========================================
// FORMULÁRIO DE CONTATO
// =========================================

const contactForm = document.querySelector("#contact-form");

const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Verifica se os campos obrigatórios estão preenchidos.
    if (!contactForm.reportValidity()) return;

    // Captura os dados do formulário.
    const formData = new FormData(contactForm);

    const name = formData.get("name").trim();

    const email = formData.get("email").trim();

    const phone = formData.get("phone").trim();

    const company = formData.get("company").trim() || "Não informado";

    const service = formData.get("service");

    const message = formData.get("message").trim() || "Sem mensagem adicional.";

    // Assunto do e-mail.
    const subject = encodeURIComponent(
      `Solicitação de contato - ${service}`
    );

    // Conteúdo do e-mail.
    const body = encodeURIComponent(

      `Olá, ContaPro!\n\nGostaria de receber mais informações.\n\n` +

      `Nome: ${name}\n` +
      `E-mail: ${email}\n` +
      `Telefone: ${phone}\n` +
      `Empresa: ${company}\n` +
      `Assunto: ${service}\n\n` +
      `Mensagem:\n${message}`

    );

    // Mensagem de confirmação.
    formFeedback.textContent =
      "Seu aplicativo de e-mail será aberto com a mensagem preenchida. Revise e clique em enviar para concluir o contato.";

    formFeedback.classList.add("visible");

    // Abre o aplicativo de e-mail do visitante.
    // Substitua pelo e-mail real do escritório.
    window.location.href =
      `mailto:contato@contapro.com.br?subject=${subject}&body=${body}`;

  });

}


// =========================================
// ANO AUTOMÁTICO NO RODAPÉ
// =========================================

const yearElement = document.querySelector("#current-year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


// =========================================
// MENU ATIVO CONFORME A SEÇÃO VISÍVEL
// =========================================

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(

    (entries) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) return;

        document.querySelectorAll(".nav-link").forEach((link) => {

          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );

        });

      });

    },

    {
      rootMargin: "-35% 0px -55% 0px"
    }

  );

  sections.forEach((section) => {

    sectionObserver.observe(section);

  });

}