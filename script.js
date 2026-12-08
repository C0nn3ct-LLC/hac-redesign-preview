/* HAC preview — small interactions:
   0. Password gate (private preview; password shared with the client by email)
   1. Mobile navigation toggle
   2. Working on-page search (demonstrates the RFP's findability requirement)
   3. Contact form preview (front-end only; shows a confirmation, submits nothing)
   NOTE: the gate is a soft client-side preview lock, not real security — the
   password lives in this file by design. Do not use it for anything sensitive. */

(function () {
  "use strict";

  /* ---------- Password gate ---------- */
  var GATE_PASSWORD = "Rural2026";
  var GATE_KEY = "hac-preview-unlocked";
  var gate = document.getElementById("gate");
  var gateForm = document.getElementById("gate-form");
  var gateInput = document.getElementById("gate-password");
  var gateError = document.getElementById("gate-error");
  if (gate) {
    try {
      if (window.sessionStorage.getItem(GATE_KEY) === "1") {
        gate.setAttribute("hidden", "");
      }
    } catch (e) { /* storage unavailable; gate stays up */ }
    document.body.style.overflow = gate.hasAttribute("hidden") ? "" : "hidden";
  }
  if (gateForm && gateInput) {
    gateForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (gateInput.value === GATE_PASSWORD) {
        gate.setAttribute("hidden", "");
        document.body.style.overflow = "";
        try { window.sessionStorage.setItem(GATE_KEY, "1"); } catch (e) { /* ignore */ }
      } else {
        gateError.removeAttribute("hidden");
        gateInput.select();
      }
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var primaryNav = document.getElementById("primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* ---------- Site search ---------- */
  var searchButton = document.querySelector(".search-button");
  var searchPanel = document.getElementById("site-search");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");

  var INDEX = [
    { title: "Lending", text: "Below-market financing for affordable housing and community development — loans and grants for rural developers.", href: "#lending", keys: "lending loans grants financing capital apply funding" },
    { title: "Training & Technical Assistance", text: "Training events, consulting, and hands-on technical assistance for local housing organizations.", href: "#training", keys: "training technical assistance events registration consulting capacity" },
    { title: "Research & Information", text: "Reports, publications, and data on rural housing and poverty — searchable and filterable.", href: "#research", keys: "research reports publications data information poverty" },
    { title: "Rural Policy", text: "Public policy issues about rural affordable housing, and educating policymakers.", href: "#policy", keys: "policy policymakers legislation advocacy" },
    { title: "Rural Data Central", text: "HAC's data site for rural housing, poverty, and communities across America.", href: "#research", keys: "rural data central data site statistics" },
    { title: "Veterans Data Central", text: "HAC's data site on housing for rural veterans.", href: "#research", keys: "veterans data central data site" },
    { title: "Heirs Central", text: "HAC's data site for heirs' property in rural communities.", href: "#research", keys: "heirs central data site heirs property" },
    { title: "Partner With Us", text: "Funders and partners: mission, impact, financials, and partnership opportunities.", href: "#training", keys: "partner funders funding partnership donate" },
    { title: "Contact HAC", text: "1828 L Street, N.W., Suite 505, Washington, D.C. 20036 · (202) 842-8600 · hac@ruralhome.org", href: "#contact", keys: "contact address phone email location" }
  ];

  function renderResults(query) {
    var q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = "";
      return;
    }
    var matches = INDEX.filter(function (item) {
      return (item.title + " " + item.text + " " + item.keys).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">No matches in this preview. Try “loans”, “training”, or “data”.</p>';
      return;
    }
    searchResults.innerHTML = matches
      .map(function (item) {
        return (
          '<a class="search-result" role="option" href="' + item.href + '">' +
          "<strong>" + item.title + "</strong>" +
          "<span>" + item.text + "</span></a>"
        );
      })
      .join("");
  }

  if (searchButton && searchPanel && searchInput) {
    searchButton.addEventListener("click", function () {
      var hidden = searchPanel.hasAttribute("hidden");
      if (hidden) {
        searchPanel.removeAttribute("hidden");
        searchButton.setAttribute("aria-expanded", "true");
        searchInput.focus();
      } else {
        searchPanel.setAttribute("hidden", "");
        searchButton.setAttribute("aria-expanded", "false");
      }
    });
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
    searchResults.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        searchPanel.setAttribute("hidden", "");
        searchButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Contact form (preview only) ---------- */
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  if (form && note) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("form-name");
      var email = document.getElementById("form-email");
      var message = document.getElementById("form-message");
      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        note.textContent = "Please fill in your name, email, and message.";
        return;
      }
      note.textContent = "Thank you — your message has been received. (Preview form: this demo submits nothing.)";
      form.reset();
    });
  }
})();
