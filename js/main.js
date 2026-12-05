
"use strict";

// Galerías de proyectos y documentos

const galleries = {
    calculadora: {
        title: "Calculadora de ISSS y AFP",
        images: [
            {
                src: "assets/proyectos/calculadora/Pagina 1.jpeg",
                caption: "Interfaz principal"
            },
            {
                src: "assets/proyectos/calculadora/Funcionalidad.jpeg",
                caption: "Ejemplo de cálculo salarial"
            },
            {
                src: "assets/proyectos/calculadora/Funcionalidad 1.jpeg",
                caption: "Prueba de funcionamiento"
            },
            {
                src: "assets/proyectos/calculadora/Pagina 1.1.jpeg",
                caption: "Fundamento legal"
            },
            {
                src: "assets/proyectos/calculadora/Pagina 1.2.jpeg",
                caption: "Base legal y fórmulas"
            }
        ]
    },

    alerta: {
        title: "Sistema de Alerta Temprana Multi-Desastre",
        images: [
            {
                src: "assets/proyectos/alerta-temprana/Monitorizacion.jpeg",
                caption: "Panel principal de monitoreo"
            },
            {
                src: "assets/proyectos/alerta-temprana/Monitorizacion 1.jpeg",
                caption: "Gráficas y ubicación del dispositivo"
            },
            {
                src: "assets/proyectos/alerta-temprana/Reporte .jpeg",
                caption: "Reporte de eventos"
            },
            {
                src: "assets/proyectos/alerta-temprana/Vista publica.jpeg",
                caption: "Vista pública de alertas"
            }
        ]
    },

    odontologia: {
        title: "Sistema de Odontología",
        images: [
            {
                src: "assets/proyectos/odontologia/General.jpeg",
                caption: "Odontología general"
            },
            {
                src: "assets/proyectos/odontologia/Pedriatica.jpeg",
                caption: "Odontología pediátrica"
            },
            {
                src: "assets/proyectos/odontologia/Periodoncia.jpeg",
                caption: "Formulario de periodoncia"
            }
        ]
    },

    rayosx: {
        title: "Sistema de Registro de Rayos X",
        images: [
            {
                src: "assets/proyectos/rayos-x/Rayos rx.jpeg",
                caption: "Formulario principal de registro"
            },
            {
                src: "assets/proyectos/rayos-x/Ejemplo.jpeg",
                caption: "Ejemplo de registro de un estudio"
            },
            {
                src: "assets/proyectos/rayos-x/Ejemplo 1.1.jpeg",
                caption: "Consulta de registros"
            },
            {
                src: "assets/proyectos/rayos-x/Base de datos.jpeg",
                caption: "Administración de registros"
            }
        ]
    },

    titulo: {
        title: "Título de educación media",
        images: [
            {
                src: "assets/formacion/Titulo de insti.jpeg",
                caption: "Título de bachillerato"
            }
        ]
    },

    unesco: {
        title: "Estimulación del Conocimiento Informático",
        images: [
            {
                src: "assets/reconocimiento/Unesco.jpeg",
                caption: "Diploma FUNPAC con apoyo de la UNESCO — 2022"
            }
        ]
    }
};


// Elementos de la galería

const galleryModal = document.getElementById("galleryModal");
const galleryTitle = document.getElementById("galleryTitle");
const galleryImage = document.getElementById("galleryImage");
const galleryCaption = document.getElementById("galleryCaption");
const galleryCounter = document.getElementById("galleryCounter");
const galleryThumbnails = document.getElementById("galleryThumbnails");

const closeGalleryButton = document.getElementById("closeGallery");
const prevImageButton = document.getElementById("prevImage");
const nextImageButton = document.getElementById("nextImage");

let currentGallery = null;
let currentIndex = 0;
let previousFocus = null;


// Abrir galería

function openGallery(galleryName) {

    const selectedGallery = galleries[galleryName];

    if (!selectedGallery || selectedGallery.images.length === 0) {
        return;
    }

    previousFocus = document.activeElement;

    currentGallery = selectedGallery;
    currentIndex = 0;

    galleryTitle.textContent = currentGallery.title;

    createThumbnails();
    updateGallery();

    if (!galleryModal.open) {
        galleryModal.showModal();
    }

    closeGalleryButton.focus();
}


// Actualizar imagen

function updateGallery() {

    if (!currentGallery) {
        return;
    }

    const total = currentGallery.images.length;
    const image = currentGallery.images[currentIndex];

    galleryImage.src = encodeURI(image.src);
    galleryImage.alt = image.caption;

    galleryCaption.textContent = image.caption;

    galleryCounter.textContent =
        `${currentIndex + 1} / ${total}`;

    prevImageButton.hidden = total <= 1;
    nextImageButton.hidden = total <= 1;

    prevImageButton.disabled = total <= 1;
    nextImageButton.disabled = total <= 1;

    const thumbnails =
        galleryThumbnails.querySelectorAll("button");

    thumbnails.forEach((thumbnail, index) => {

        const isCurrent = index === currentIndex;

        thumbnail.classList.toggle("active", isCurrent);

        thumbnail.setAttribute(
            "aria-current",
            isCurrent ? "true" : "false"
        );

        if (isCurrent) {
            thumbnail.scrollIntoView({
                block: "nearest",
                inline: "nearest"
            });
        }

    });
}


// Miniaturas

function createThumbnails() {

    galleryThumbnails.replaceChildren();

    if (!currentGallery || currentGallery.images.length <= 1) {
        return;
    }

    currentGallery.images.forEach((image, index) => {

        const button = document.createElement("button");
        const thumbnail = document.createElement("img");

        button.type = "button";

        button.setAttribute(
            "aria-label",
            `Ver imagen ${index + 1}: ${image.caption}`
        );

        thumbnail.src = encodeURI(image.src);
        thumbnail.alt = image.caption;
        thumbnail.loading = "lazy";

        button.appendChild(thumbnail);

        button.addEventListener("click", () => {
            currentIndex = index;
            updateGallery();
        });

        galleryThumbnails.appendChild(button);

    });
}


// Imagen anterior y siguiente

function changeImage(direction) {

    if (!currentGallery) {
        return;
    }

    const total = currentGallery.images.length;

    currentIndex =
        (currentIndex + direction + total) % total;

    updateGallery();
}


// Cerrar galería

function closeGallery() {

    if (galleryModal.open) {
        galleryModal.close();
    }

}


document.querySelectorAll("[data-gallery]").forEach(button => {

    button.addEventListener("click", () => {

        const galleryName = button.dataset.gallery;

        openGallery(galleryName);

    });

});


closeGalleryButton.addEventListener("click", closeGallery);

prevImageButton.addEventListener("click", () => {
    changeImage(-1);
});

nextImageButton.addEventListener("click", () => {
    changeImage(1);
});


// Cerrar al presionar fuera de la galería

galleryModal.addEventListener("click", event => {

    if (event.target === galleryModal) {
        closeGallery();
    }

});


galleryModal.addEventListener("close", () => {

    currentGallery = null;
    currentIndex = 0;

    galleryImage.removeAttribute("src");
    galleryThumbnails.replaceChildren();

    if (previousFocus) {
        previousFocus.focus();
    }

    previousFocus = null;

});


// Navegación con teclado

document.addEventListener("keydown", event => {

    if (!galleryModal.open) {
        return;
    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();
        changeImage(-1);

    }

    if (event.key === "ArrowRight") {

        event.preventDefault();
        changeImage(1);

    }

});


// Desplazamiento táctil de imágenes

let touchStartX = 0;
let touchStartY = 0;

galleryImage.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;

}, { passive: true });


galleryImage.addEventListener("touchend", event => {

    const touchEndX = event.changedTouches[0].screenX;
    const touchEndY = event.changedTouches[0].screenY;

    const differenceX = touchStartX - touchEndX;
    const differenceY = touchStartY - touchEndY;

    if (
        Math.abs(differenceX) > 55 &&
        Math.abs(differenceX) > Math.abs(differenceY)
    ) {

        if (differenceX > 0) {
            changeImage(1);
        } else {
            changeImage(-1);
        }

    }

}, { passive: true });


// Aviso si una imagen no está disponible

galleryImage.addEventListener("error", () => {

    if (currentGallery) {
        galleryCaption.textContent =
            "No se pudo cargar la imagen. Verifica el nombre del archivo.";
    }

});


// Menú para dispositivos móviles

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");


function closeMenu() {

    navMenu.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");

}


menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );

});


navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


document.addEventListener("click", event => {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


window.addEventListener("resize", () => {

    if (window.innerWidth > 1100) {
        closeMenu();
    }

});


// Sección activa en la navegación

const navigationLinks =
    document.querySelectorAll(".nav-menu a");

const pageSections =
    document.querySelectorAll("main section[id]");


function updateNavigation() {

    let activeSection = "inicio";
    const scrollPosition = window.scrollY + 160;

    pageSections.forEach(section => {

        if (section.offsetTop <= scrollPosition) {
            activeSection = section.id;
        }

    });

    const bottomReached =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10;

    if (bottomReached) {
        activeSection = "contacto";
    }

    navigationLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${activeSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}


window.addEventListener("scroll", updateNavigation, {
    passive: true
});

window.addEventListener("resize", updateNavigation);

updateNavigation();


// Aparición de elementos durante el desplazamiento

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-grid, " +
        ".project, " +
        ".skill-category, " +
        ".education-item, " +
        ".certificate, " +
        ".recognition, " +
        ".contact-link"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08
    });

    revealElements.forEach(element => {

        const bounds = element.getBoundingClientRect();

        if (bounds.top > window.innerHeight) {

            element.classList.add("reveal", "is-pending");

            observer.observe(element);

        }

    });

}
