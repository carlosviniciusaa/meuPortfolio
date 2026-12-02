const navigation = document.querySelector(".navigation");
const navigationToggle = document.querySelector(".navigation__toggle");
const navigationMenu = document.querySelector("#navigation-menu");
const navigationLinks = document.querySelectorAll(".navigation__brand, .navigation__link");
const mobileNavigationBreakpoint = window.matchMedia("(max-width: 52rem)");

if (navigation && navigationToggle && navigationMenu) {
    const closeNavigationMenu = (restoreFocus = navigationMenu.contains(document.activeElement)) => {
        if (restoreFocus && mobileNavigationBreakpoint.matches) {
            navigationToggle.focus({ preventScroll: true });
        }

        navigationMenu.inert = mobileNavigationBreakpoint.matches;
        navigation.classList.remove("navigation--open");
        navigationToggle.setAttribute("aria-expanded", "false");
        navigationToggle.setAttribute("aria-label", "Abrir menu");
    };

    const openNavigationMenu = () => {
        if (!mobileNavigationBreakpoint.matches) {
            return;
        }

        navigationMenu.inert = false;
        navigation.classList.add("navigation--open");
        navigationToggle.setAttribute("aria-expanded", "true");
        navigationToggle.setAttribute("aria-label", "Fechar menu");
    };

    navigationToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.contains("navigation--open");

        if (isOpen) {
            closeNavigationMenu();
        } else {
            openNavigationMenu();
        }
    });

    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => closeNavigationMenu(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navigation.classList.contains("navigation--open")) {
            closeNavigationMenu(true);
        }
    });

    document.addEventListener("click", (event) => {
        if (navigation.classList.contains("navigation--open") && !navigation.contains(event.target)) {
            closeNavigationMenu();
        }
    });

    const supportsInert = "inert" in navigationMenu;
    navigation.classList.add("navigation--enhanced");
    navigation.classList.toggle("navigation--inert", supportsInert);
    mobileNavigationBreakpoint.addEventListener("change", () => closeNavigationMenu());
    closeNavigationMenu(false);
}

const contactForm = document.querySelector("#formulario");

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#nome").value.trim();
    const message = document.querySelector("#mensagem").value.trim();
    const phone = "5514996981360";
    const text = `Olá, meu nome é ${name} e gostaria de entrar em contato com você. Minha mensagem é: ${message}`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

const certificateDialog = document.querySelector("#certificate-dialog");
const certificateDialogImage = document.querySelector("#certificate-dialog-image");
const certificateDialogTitle = document.querySelector("#certificate-dialog-title");
const certificateDialogClose = document.querySelector(".certificate-dialog__close");
const certificatePreviews = document.querySelectorAll(".certificate-card__preview");

if (certificateDialog && certificateDialogImage && certificateDialogTitle && certificateDialogClose
    && typeof certificateDialog.showModal === "function") {
    let certificateOpener;

    certificatePreviews.forEach((preview) => {
        preview.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
                return;
            }

            const previewImage = preview.querySelector("img");

            event.preventDefault();
            certificateOpener = preview;
            certificateDialogImage.src = preview.dataset.certificateSrc;
            certificateDialogImage.alt = previewImage.alt;
            certificateDialogTitle.textContent = preview.dataset.certificateTitle;
            certificateDialog.showModal();
        });
    });

    certificateDialogClose.addEventListener("click", () => {
        certificateDialog.close();
    });

    certificateDialog.addEventListener("click", (event) => {
        if (event.target === certificateDialog) {
            certificateDialog.close();
        }
    });

    certificateDialog.addEventListener("close", () => {
        if (!certificateDialog.open && certificateOpener?.isConnected) {
            certificateOpener.focus({ preventScroll: true });
            certificateOpener = undefined;
        }
    });
}

function initializeMotion() {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) {
        return;
    }

    const activeSplits = new Map();
    const segmenter = typeof Intl.Segmenter === "function"
        ? new Intl.Segmenter(document.documentElement.lang, { granularity: "grapheme" })
        : null;

    // Mantém as quebras entre palavras e devolve os nós originais após a entrada.
    function splitText(element) {
        if (element.children.length || !element.textContent.trim()) {
            return;
        }

        const originalNodes = [...element.childNodes];
        const label = document.createElement("span");
        label.className = "visually-hidden";
        const visual = document.createElement("span");
        visual.setAttribute("aria-hidden", "true");
        const splitCharacters = element.dataset.splitText === "chars" && segmenter;
        let index = 0;
        let lastUnit;

        for (const token of element.textContent.match(/\|\s+\S+|\s+|\S+/gu)) {
            if (/^\s+$/u.test(token)) {
                visual.append(token);
                continue;
            }

            const word = document.createElement("span");
            word.className = "split-text-word";
            const pieces = splitCharacters
                ? Array.from(segmenter.segment(token), ({ segment }) => segment)
                : [token];

            for (const piece of pieces) {
                lastUnit = document.createElement("span");
                lastUnit.className = "split-text-unit";
                lastUnit.textContent = piece;
                lastUnit.style.setProperty("--split-index", index++);
                word.append(lastUnit);
            }
            visual.append(word);
        }

        const restore = () => {
            if (activeSplits.delete(element)) {
                element.replaceChildren(...originalNodes);
            }
        };

        lastUnit.addEventListener("animationend", restore, { once: true });
        lastUnit.addEventListener("animationcancel", restore, { once: true });
        label.append(...originalNodes);
        element.replaceChildren(label, visual);
        activeSplits.set(element, restore);
    }

    const hero = document.querySelector("[data-enter]");
    const heroTexts = hero.querySelectorAll("[data-split-text]");
    const lastHeroLink = hero.querySelector(".hero__social-link:last-child");
    const finishHero = () => {
        hero.classList.remove("is-entering");
        heroTexts.forEach((text) => activeSplits.get(text)?.());
        hero.removeEventListener("focusin", finishHero);
        lastHeroLink.removeEventListener("animationend", finishHero);
    };

    if (!window.location.hash || window.location.hash === "#inicio") {
        heroTexts.forEach(splitText);
        hero.classList.add("is-entering", "has-entered");
        hero.addEventListener("focusin", finishHero);
        lastHeroLink.addEventListener("animationend", finishHero);
    }

    const revealObserver = typeof IntersectionObserver === "function"
        ? new IntersectionObserver((entries, observer) => {
            if (preference.matches) {
                return;
            }

            for (const { isIntersecting, target } of entries) {
                if (!isIntersecting) {
                    continue;
                }

                observer.unobserve(target);
                if (target.matches(":focus-within")) {
                    continue;
                }

                if (target.hasAttribute("data-split-text")) {
                    splitText(target);
                }
                target.classList.add("is-revealed");
            }
        }, { rootMargin: "0px 0px 12px" })
        : null;

    const stopRevealOnFocus = (event) => {
        const target = event.target.closest("[data-reveal]");
        if (target) {
            revealObserver.unobserve(target);
            target.classList.remove("is-revealed");
        }
    };

    if (revealObserver) {
        document.querySelectorAll("[data-reveal]").forEach((target) => revealObserver.observe(target));
        document.addEventListener("focusin", stopRevealOnFocus);
    }

    preference.addEventListener("change", (event) => {
        if (event.matches) {
            revealObserver?.disconnect();
            document.removeEventListener("focusin", stopRevealOnFocus);
            document.querySelectorAll("[data-reveal].is-revealed").forEach((target) => {
                target.classList.remove("is-revealed");
            });
            hero.classList.remove("has-entered");
            finishHero();
            activeSplits.forEach((restore) => restore());
        }
    });
}

initializeMotion();
