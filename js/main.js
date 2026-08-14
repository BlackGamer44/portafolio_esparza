(() => {
  const dict = {
    es: {
      skip: "Saltar al contenido",
      "nav.home": "Inicio",
      "nav.about": "Acerca de mí",
      "nav.education": "Formación",
      "nav.skills": "Habilidades",
      "nav.experience": "Experiencia",
      "nav.tech": "Tecnologías",
      "nav.portfolio": "Portafolio",
      "nav.contact": "Contacto",
      "hero.eyebrow": "Portafolio profesional",
      "hero.lead":
        "Técnico Superior Universitario egresado y estudiante de Ingeniería en Desarrollo y Gestión de Software. Construyo sistemas web y aplicaciones con enfoque práctico y resolución de problemas.",
      "hero.ctaProjects": "Ver proyectos",
      "hero.ctaContact": "Contactar",
      "photo.pending": "Foto profesional pendiente",
      "about.title": "Acerca de mí",
      "about.sub": "Perfil profesional y enfoque",
      "about.p1":
        "Soy egresado del Técnico Superior Universitario en Tecnologías de la Información (Desarrollo de Software Multiplataforma) y actualmente curso la Ingeniería en Desarrollo y Gestión de Software en la Universidad Tecnológica del Norte de Coahuila. Me interesa crear soluciones reales: sistemas web, apps móviles y herramientas de gestión.",
      "about.p2":
        "Cuento con capacidades de solución de problemas, actitud proactiva y experiencia laboral en entornos industriales y de atención al cliente. Disfruto escuchar música y leer.",
      "about.locationLabel": "Ubicación",
      "about.ageLabel": "Edad",
      "about.age": "26 años",
      "about.hobbiesLabel": "Intereses",
      "about.hobbies": "Música y lectura",
      "about.highlightTitle": "Enfoque",
      "about.highlight":
        "Desarrollo multiplataforma, bases de datos, IoT y aplicaciones orientadas a procesos administrativos y operativos.",
      "edu.title": "Formación académica",
      "edu.sub": "Trayectoria educativa",
      "edu.present": "Actual",
      "edu.completed": "Concluido",
      "edu.ing.title": "Universidad Tecnológica del Norte de Coahuila",
      "edu.ing.desc": "Ingeniería en Desarrollo y Gestión de Software (en curso).",
      "edu.tsu.title": "Universidad Tecnológica del Norte de Coahuila",
      "edu.tsu.desc":
        "Técnico Superior Universitario — Tecnologías de la Información, Desarrollo de Software Multiplataforma.",
      "edu.cbtis.title": "CBTIS No. 34",
      "edu.cbtis.desc": "Bachillerato tecnológico — Administración de Recursos Humanos.",
      "edu.sec.title": "Secundaria Benito Juárez",
      "edu.sec.desc": "Taller: Mecánica Automotriz.",
      "skills.title": "Habilidades técnicas",
      "skills.sub": "Herramientas y competencias",
      "skills.iot": "Desarrollo de aplicaciones IoT",
      "skills.db": "Desarrollo de bases de datos",
      "skills.proactive": "Proactividad",
      "skills.problem": "Solución de problemas",
      "exp.title": "Experiencia laboral",
      "exp.sub": "Historial profesional",
      "exp.lear.role1": "Operador",
      "exp.lear.d1": "Soldadura, ensamble de piezas y verificación de partes.",
      "exp.lear.role2": "Calidad",
      "exp.lear.d2":
        "Inspección de cordones de soldadura y remaches; inspección de material retrabajado.",
      "exp.presidencia.title": "Presidencia Municipal",
      "exp.presidencia.role": "Capturista de datos",
      "exp.presidencia.desc":
        "Atención a clientes y entrega de beneficios de programas de apoyo.",
      "exp.dif.title": "DIF Municipal",
      "exp.dif.role": "Captura de datos",
      "exp.dif.desc":
        "Atención a clientes, llenado de papelería y entrega de tarjetas del programa 65 y más.",
      "tech.title": "Tecnologías que domino",
      "tech.sub": "Stack utilizado en proyectos reales",
      "tech.web": "Web",
      "tech.data": "Datos",
      "tech.mobile": "Móvil / IoT",
      "tech.tools": "Herramientas",
      "folio.title": "Portafolio de proyectos",
      "folio.sub": "Sistemas desarrollados y en evolución",
      "folio.shotPending": "Captura pendiente",
      "folio.notaria.title": "Sistema Notaría 6 y 26",
      "folio.notaria.desc":
        "Plataforma web para gestión documental de notaría: folios, estatus, reportes, alertas por plazo, notificaciones push y aplicación Android (Cordova).",
      "folio.escuela.title": "Escuela — Control de grupo",
      "folio.escuela.desc":
        "Sistema escolar para control de grupo: asistencia, calificaciones, actividades, calendario escolar, boletas y reportes para dirección.",
      "contact.title": "Contacto",
      "contact.sub": "Escríbeme o visita mi ubicación",
      "contact.phone": "Teléfono",
      "contact.email": "Correo",
      "contact.address": "Dirección",
      "contact.social": "Redes sociales",
      "form.title": "Formulario de contacto",
      "form.name": "Nombre",
      "form.email": "Correo electrónico",
      "form.subject": "Asunto",
      "form.message": "Mensaje",
      "form.send": "Enviar mensaje",
      "form.ok": "Gracias. Tu mensaje quedó listo para enviar por correo.",
      "form.error": "Completa todos los campos correctamente.",
      "footer.tag": "Portafolio profesional — Ingeniería en Desarrollo y Gestión de Software",
      "footer.rights": "Todos los derechos reservados.",
    },
    en: {
      skip: "Skip to content",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.education": "Education",
      "nav.skills": "Skills",
      "nav.experience": "Experience",
      "nav.tech": "Technologies",
      "nav.portfolio": "Portfolio",
      "nav.contact": "Contact",
      "hero.eyebrow": "Professional portfolio",
      "hero.lead":
        "University Higher Technical graduate and Software Development and Management Engineering student. I build web systems and apps with a practical, problem-solving approach.",
      "hero.ctaProjects": "View projects",
      "hero.ctaContact": "Contact me",
      "photo.pending": "Professional photo pending",
      "about.title": "About me",
      "about.sub": "Professional profile and focus",
      "about.p1":
        "I graduated as a University Higher Technician in Information Technologies (Multiplatform Software Development) and I am currently studying Software Development and Management Engineering at Universidad Tecnológica del Norte de Coahuila. I enjoy building real solutions: web systems, mobile apps, and management tools.",
      "about.p2":
        "I bring problem-solving skills, a proactive attitude, and work experience in industrial and customer-service environments. I enjoy listening to music and reading.",
      "about.locationLabel": "Location",
      "about.ageLabel": "Age",
      "about.age": "26 years old",
      "about.hobbiesLabel": "Interests",
      "about.hobbies": "Music and reading",
      "about.highlightTitle": "Focus",
      "about.highlight":
        "Multiplatform development, databases, IoT, and applications for administrative and operational processes.",
      "edu.title": "Academic background",
      "edu.sub": "Education path",
      "edu.present": "Present",
      "edu.completed": "Completed",
      "edu.ing.title": "Universidad Tecnológica del Norte de Coahuila",
      "edu.ing.desc": "Software Development and Management Engineering (in progress).",
      "edu.tsu.title": "Universidad Tecnológica del Norte de Coahuila",
      "edu.tsu.desc":
        "University Higher Technician — Information Technologies, Multiplatform Software Development.",
      "edu.cbtis.title": "CBTIS No. 34",
      "edu.cbtis.desc": "Technical high school — Human Resources Administration.",
      "edu.sec.title": "Benito Juárez Secondary School",
      "edu.sec.desc": "Workshop: Automotive Mechanics.",
      "skills.title": "Technical skills",
      "skills.sub": "Tools and competencies",
      "skills.iot": "IoT application development",
      "skills.db": "Database development",
      "skills.proactive": "Proactive mindset",
      "skills.problem": "Problem solving",
      "exp.title": "Work experience",
      "exp.sub": "Professional history",
      "exp.lear.role1": "Operator",
      "exp.lear.d1": "Welding, parts assembly, and part verification.",
      "exp.lear.role2": "Quality",
      "exp.lear.d2": "Inspection of weld beads and rivets; inspection of reworked material.",
      "exp.presidencia.title": "Municipal Presidency",
      "exp.presidencia.role": "Data entry clerk",
      "exp.presidencia.desc": "Customer service and delivery of support program benefits.",
      "exp.dif.title": "Municipal DIF",
      "exp.dif.role": "Data entry",
      "exp.dif.desc":
        "Customer service, paperwork, and delivery of 65+ benefit cards to seniors.",
      "tech.title": "Technologies I use",
      "tech.sub": "Stack used in real projects",
      "tech.web": "Web",
      "tech.data": "Data",
      "tech.mobile": "Mobile / IoT",
      "tech.tools": "Tools",
      "folio.title": "Project portfolio",
      "folio.sub": "Systems built and evolving",
      "folio.shotPending": "Screenshot pending",
      "folio.notaria.title": "Notary System 6 & 26",
      "folio.notaria.desc":
        "Web platform for notary document management: folios, status tracking, reports, deadline alerts, push notifications, and an Android Cordova app.",
      "folio.escuela.title": "School — Group control",
      "folio.escuela.desc":
        "School system for class management: attendance, grades, activities, school calendar, report cards, and management reports.",
      "contact.title": "Contact",
      "contact.sub": "Write to me or see my location",
      "contact.phone": "Phone",
      "contact.email": "Email",
      "contact.address": "Address",
      "contact.social": "Social networks",
      "form.title": "Contact form",
      "form.name": "Name",
      "form.email": "Email",
      "form.subject": "Subject",
      "form.message": "Message",
      "form.send": "Send message",
      "form.ok": "Thanks. Your message is ready to send by email.",
      "form.error": "Please fill in all fields correctly.",
      "footer.tag": "Professional portfolio — Software Development and Management Engineering",
      "footer.rights": "All rights reserved.",
    },
  };

  const root = document.documentElement;
  const langBtn = document.getElementById("lang-toggle");
  const themeBtn = document.getElementById("theme-toggle");
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("nav");
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("year");

  let lang = localStorage.getItem("portfolio-lang") || "es";
  let theme = localStorage.getItem("portfolio-theme") || "light";

  function applyTheme() {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    localStorage.setItem("portfolio-theme", theme);
  }

  function t(key) {
    return (dict[lang] && dict[lang][key]) || dict.es[key] || key;
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = t(key);
      if (value) el.textContent = value;
    });
    if (langBtn) langBtn.textContent = lang === "es" ? "ES" : "EN";
    localStorage.setItem("portfolio-lang", lang);
  }

  function showPlaceholdersForBrokenImages() {
    document.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0) {
        img.style.display = "none";
        const ph = img.nextElementSibling;
        if (ph && ph.classList.contains("photo-placeholder")) {
          ph.hidden = false;
        }
      }
    });
  }

  langBtn?.addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    applyLang();
  });

  themeBtn?.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    applyTheme();
  });

  navToggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = t("form.error");
      formStatus.classList.add("is-error");
      return;
    }

    formStatus.classList.remove("is-error");
    formStatus.textContent = t("form.ok");

    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\n\n${message}`
    );
    const mailto = `mailto:jangelesparza031299@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailto;
    form.reset();
  });

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyTheme();
  applyLang();
  showPlaceholdersForBrokenImages();
})();
