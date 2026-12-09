"use strict";

/* ============================================
   ELEMENTER
============================================ */

const htmlElement = document.documentElement;

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#main-navigation");

const themeButton = document.querySelector("#theme-button");
const themeMenu = document.querySelector("#theme-menu");

const themeChoices = document.querySelectorAll("[data-theme-choice]");

const navigationLinks = document.querySelectorAll("#main-navigation a");

const observedSections = document.querySelectorAll("main section[id]");

/* ============================================
   HJELPEFUNKSJONER
============================================ */

function setExpanded(element, expanded) {
  element.setAttribute("aria-expanded", String(expanded));
}

function closeNavigation() {
  navigation.removeAttribute("data-open");
  setExpanded(menuButton, false);
}

function closeThemeMenu() {
  themeMenu.hidden = true;
  setExpanded(themeButton, false);
}

/* ============================================
   MOBILNAVIGASJON
============================================ */

function toggleNavigation() {
  const isOpen = navigation.dataset.open === "true";

  if (isOpen) {
    closeNavigation();
    return;
  }

  navigation.dataset.open = "true";
  setExpanded(menuButton, true);

  closeThemeMenu();
}

menuButton.addEventListener("click", toggleNavigation);

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeNavigation();
  });
});

/* ============================================
   TEMAVALG
============================================ */

const allowedThemes = ["auto", "light", "dark"];

function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem("fotografi-theme");

    if (allowedThemes.includes(savedTheme)) {
      return savedTheme;
    }
  } catch (error) {
    console.info("Kunne ikke lese lagret tema.", error);
  }

  return "auto";
}

function saveTheme(theme) {
  try {
    localStorage.setItem("fotografi-theme", theme);
  } catch (error) {
    console.info("Kunne ikke lagre tema.", error);
  }
}

function updateThemeButtons(activeTheme) {
  themeChoices.forEach((button) => {
    const isActive = button.dataset.themeChoice === activeTheme;

    button.setAttribute("aria-pressed", String(isActive));
  });
}

function applyTheme(theme) {
  const validTheme = allowedThemes.includes(theme) ? theme : "auto";

  htmlElement.dataset.theme = validTheme;

  updateThemeButtons(validTheme);
  saveTheme(validTheme);
}

function toggleThemeMenu() {
  const willOpen = themeMenu.hidden;

  themeMenu.hidden = !willOpen;
  setExpanded(themeButton, willOpen);

  if (willOpen) {
    closeNavigation();

    const activeChoice = themeMenu.querySelector('[aria-pressed="true"]');

    activeChoice?.focus();
  }
}

const initialTheme = getSavedTheme();

applyTheme(initialTheme);

themeButton.addEventListener("click", toggleThemeMenu);

themeChoices.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTheme = button.dataset.themeChoice;

    applyTheme(selectedTheme);
    closeThemeMenu();

    themeButton.focus();
  });
});

/* ============================================
   LUKK MENYER MED ESCAPE
============================================ */

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  closeNavigation();
  closeThemeMenu();

  if (document.activeElement?.closest("#theme-menu")) {
    themeButton.focus();
  }
});

/* ============================================
   LUKK VED KLIKK UTENFOR
============================================ */

document.addEventListener("click", (event) => {
  const clickedInsideTheme =
    themeMenu.contains(event.target) || themeButton.contains(event.target);

  if (!clickedInsideTheme) {
    closeThemeMenu();
  }

  const clickedInsideNavigation =
    navigation.contains(event.target) || menuButton.contains(event.target);

  if (!clickedInsideNavigation) {
    closeNavigation();
  }
});

/* ============================================
   TILBAKESTILL MENY VED STØRRE SKJERM
============================================ */

const desktopMediaQuery = window.matchMedia("(min-width: 761px)");

function handleDesktopChange(event) {
  if (event.matches) {
    closeNavigation();
  }
}

desktopMediaQuery.addEventListener("change", handleDesktopChange);

/* ============================================
   AKTIV NAVIGASJONSSEKSJON
============================================ */

function markCurrentNavigation(sectionId) {
  navigationLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${sectionId}`;

    if (isCurrent) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleEntries.length === 0) {
        return;
      }

      markCurrentNavigation(visibleEntries[0].target.id);
    },
    {
      rootMargin: "-25% 0px -60% 0px",

      threshold: [0.05, 0.2, 0.5],
    },
  );

  observedSections.forEach((section) => {
    sectionObserver.observe(section);
  });
}
("use strict");

/* ============================================
   ELEMENTER
============================================ */

const htmlElement = document.documentElement;

const menuButton = document.querySelector("#menu-button");

const navigation = document.querySelector("#main-navigation");

const navigationLinks = navigation.querySelectorAll("a");

const themeButton = document.querySelector("#theme-button");

const themeMenu = document.querySelector("#theme-menu");

const themeChoices = document.querySelectorAll("[data-theme-choice]");

const observedSections = document.querySelectorAll("main section[id]");

const desktopNavigationQuery = window.matchMedia("(min-width: 820px)");

/* ============================================
   FELLES HJELPEFUNKSJONER
============================================ */

function setExpanded(element, expanded) {
  element.setAttribute("aria-expanded", String(expanded));
}

/* ============================================
   MOBILNAVIGASJON
============================================ */

function isNavigationOpen() {
  return navigation.dataset.open === "true";
}

function openNavigation() {
  navigation.dataset.open = "true";

  setExpanded(menuButton, true);

  closeThemeMenu();
}

function closeNavigation({ returnFocus = false } = {}) {
  navigation.removeAttribute("data-open");

  setExpanded(menuButton, false);

  if (returnFocus) {
    menuButton.focus();
  }
}

function toggleNavigation() {
  if (isNavigationOpen()) {
    closeNavigation();
  } else {
    openNavigation();
  }
}

menuButton.addEventListener("click", toggleNavigation);

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeNavigation();
  });
});

/* ============================================
   TEMAVALG
============================================ */

const allowedThemes = ["auto", "light", "dark"];

function isThemeMenuOpen() {
  return !themeMenu.hidden;
}

function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem("fotografi-theme");

    if (allowedThemes.includes(savedTheme)) {
      return savedTheme;
    }
  } catch (error) {
    console.info("Kunne ikke lese lagret tema.", error);
  }

  return "auto";
}

function saveTheme(theme) {
  try {
    localStorage.setItem("fotografi-theme", theme);
  } catch (error) {
    console.info("Kunne ikke lagre tema.", error);
  }
}

function updateThemeButtons(activeTheme) {
  themeChoices.forEach((button) => {
    const isActive = button.dataset.themeChoice === activeTheme;

    button.setAttribute("aria-pressed", String(isActive));
  });
}

function applyTheme(theme) {
  const validTheme = allowedThemes.includes(theme) ? theme : "auto";

  htmlElement.dataset.theme = validTheme;

  updateThemeButtons(validTheme);

  saveTheme(validTheme);
}

function openThemeMenu() {
  themeMenu.hidden = false;

  setExpanded(themeButton, true);

  closeNavigation();
}

function closeThemeMenu({ returnFocus = false } = {}) {
  themeMenu.hidden = true;

  setExpanded(themeButton, false);

  if (returnFocus) {
    themeButton.focus();
  }
}

function toggleThemeMenu() {
  if (isThemeMenuOpen()) {
    closeThemeMenu();
  } else {
    openThemeMenu();
  }
}

applyTheme(getSavedTheme());

themeButton.addEventListener("click", toggleThemeMenu);

themeChoices.forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(button.dataset.themeChoice);

    closeThemeMenu({
      returnFocus: true,
    });
  });
});

/* ============================================
   ESCAPE
============================================ */

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  if (isNavigationOpen()) {
    event.preventDefault();

    closeNavigation({
      returnFocus: true,
    });

    return;
  }

  if (isThemeMenuOpen()) {
    event.preventDefault();

    closeThemeMenu({
      returnFocus: true,
    });
  }
});

/* ============================================
   KLIKK UTENFOR
============================================ */

document.addEventListener("click", (event) => {
  if (isNavigationOpen()) {
    const clickedNavigation = navigation.contains(event.target);

    const clickedMenuButton = menuButton.contains(event.target);

    if (!clickedNavigation && !clickedMenuButton) {
      closeNavigation();
    }
  }

  if (isThemeMenuOpen()) {
    const clickedThemeMenu = themeMenu.contains(event.target);

    const clickedThemeButton = themeButton.contains(event.target);

    if (!clickedThemeMenu && !clickedThemeButton) {
      closeThemeMenu();
    }
  }
});

/* ============================================
   BREAKPOINT
============================================ */

function handleNavigationBreakpoint(event) {
  if (event.matches) {
    closeNavigation();
  }
}

desktopNavigationQuery.addEventListener("change", handleNavigationBreakpoint);

/* ============================================
   AKTIV NAVIGASJONSSEKSJON
============================================ */

function markCurrentNavigation(sectionId) {
  navigationLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${sectionId}`;

    if (isCurrent) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleEntries.length === 0) {
        return;
      }

      markCurrentNavigation(visibleEntries[0].target.id);
    },
    {
      rootMargin: "-25% 0px -60% 0px",

      threshold: [0.05, 0.2, 0.5],
    },
  );

  observedSections.forEach((section) => {
    sectionObserver.observe(section);
  });
}

/* ============================================
   PILTASTER I HORISONTALE DIAGRAMMER
============================================ */

const horizontalDiagrams = document.querySelectorAll(".horizontal-diagram");

horizontalDiagrams.forEach((diagram) => {
  diagram.addEventListener("keydown", (event) => {
    const scrollDistance = Math.max(120, diagram.clientWidth * 0.55);

    if (event.key === "ArrowRight") {
      event.preventDefault();

      diagram.scrollBy({
        left: scrollDistance,
        behavior: "smooth",
      });
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();

      diagram.scrollBy({
        left: -scrollDistance,
        behavior: "smooth",
      });
    }

    if (event.key === "Home") {
      event.preventDefault();

      diagram.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    }

    if (event.key === "End") {
      event.preventDefault();

      diagram.scrollTo({
        left: diagram.scrollWidth,
        behavior: "smooth",
      });
    }
  });
});
