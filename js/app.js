// =========================================================
// PORTFOLIO — Djoldeu Ouaziri Junior
// app.js — Interactions & validation formulaire
// =========================================================

// ── MENU BURGER ──────────────────────────────────────────
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    burger.classList.toggle("active");
    burger.setAttribute("aria-expanded", isOpen);
});

// Fermer le menu au clic sur un lien
navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        burger.classList.remove("active");
        burger.setAttribute("aria-expanded", false);
    });
});

// ── VALIDATION FORMULAIRE ─────────────────────────────────
const form = document.getElementById("contact-form");

function validerEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function afficherErreur(id, message) {
    const el = document.getElementById(id + "-error");
    if (el) {
        el.textContent = message;
    }
    const input = document.getElementById(id);
    if (input) {
        input.style.borderColor = message ? "#f85149" : "";
    }
}

function effacerErreurs() {
    ["nom", "email", "sujet", "message"].forEach(function (id) {
        afficherErreur(id, "");
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    effacerErreurs();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const sujet = document.getElementById("sujet").value.trim();
    const message = document.getElementById("message").value.trim();
    const success = document.getElementById("form-success");

    let valide = true;

    if (nom === "") {
        afficherErreur("nom", "Le nom est requis.");
        valide = false;
    }

    if (email === "") {
        afficherErreur("email", "L'email est requis.");
        valide = false;
    } else if (!validerEmail(email)) {
        afficherErreur("email", "L'adresse email n'est pas valide.");
        valide = false;
    }

    if (sujet === "") {
        afficherErreur("sujet", "Le sujet est requis.");
        valide = false;
    }

    if (message === "") {
        afficherErreur("message", "Le message est requis.");
        valide = false;
    } else if (message.length < 10) {
        afficherErreur("message", "Le message doit contenir au moins 10 caractères.");
        valide = false;
    }

    if (valide) {
        // Simuler l'envoi (front-end uniquement)
        success.textContent = "✓ Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.";
        success.classList.add("visible");
        form.reset();
        effacerErreurs();

        // Masquer le message après 5 secondes
        setTimeout(function () {
            success.classList.remove("visible");
        }, 5000);
    }
});

// Effacer l'erreur d'un champ au focus
["nom", "email", "sujet", "message"].forEach(function (id) {
    const input = document.getElementById(id);
    if (input) {
        input.addEventListener("input", function () {
            afficherErreur(id, "");
        });
    }
});

// ── NAVBAR ACTIVE AU SCROLL ───────────────────────────────
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
    let current = "";
    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 80;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(function (link) {
        link.style.color = "";
        if (link.getAttribute("href") === "#" + current) {
            link.style.color = "#ffffff";
        }
    });
});
