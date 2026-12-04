document.addEventListener("DOMContentLoaded", () => {
        document.getElementById("projects-overview-btn")?.addEventListener("click", function(e) {
            e.preventDefault();
            // Switch to projects section
            sections.forEach(s => s.classList.remove("active"));
            document.getElementById("projects")?.classList.add("active");
            document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
            document.querySelector('nav a[data-page="projects"]')?.classList.add("active");
            // Show projects overview
            showProjectsOverview();
            window.scrollTo(0, 0);
        });
    // "Läs om min LIA" scrolls to the LIA block further down on Hem
    document.getElementById("lia-toggle-btn")?.addEventListener("click", function() {
        document.getElementById("lia-expand")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const menuIcon = document.getElementById("menu-icon");
    const nav = document.querySelector("nav");
    const links = document.querySelectorAll("[data-page]");
    const sections = document.querySelectorAll("section");
    const logo = document.querySelector(".logo");

    const overviewCard = document.getElementById("projects-overview");
    const projectView = document.getElementById("project-view");

    sections.forEach(s => s.classList.remove("active"));
    const initialPage = window.location.hash.replace("#", "") || "home";
    const initialSection = document.getElementById(initialPage);
    if (initialSection) {
        initialSection.classList.add("active");
        if (initialPage === "projects") setTimeout(() => showProjectsOverview(), 0);
        document.querySelectorAll("nav a").forEach(a => {
            a.classList.toggle("active", a.dataset.page === initialPage);
        });
    } else {
        document.getElementById("home")?.classList.add("active");
    }


    menuIcon?.addEventListener("click", () => {
        nav.classList.toggle("active");
        menuIcon.setAttribute("aria-expanded", nav.classList.contains("active") ? "true" : "false");
        menuIcon.classList.toggle("fa-xmark");
        // Add overlay for mobile menu if opening
        if (nav.classList.contains("active")) {
            if (!document.getElementById("nav-overlay")) {
                const overlay = document.createElement("div");
                overlay.id = "nav-overlay";
                overlay.style.position = "fixed";
                overlay.style.top = 0;
                overlay.style.left = 0;
                overlay.style.width = "100vw";
                overlay.style.height = "100vh";
                overlay.style.zIndex = 9;
                overlay.style.background = "rgba(0,0,0,0)";
                overlay.addEventListener("click", () => {
                    nav.classList.remove("active");
                    menuIcon.classList.remove("fa-xmark");
            menuIcon.setAttribute("aria-expanded", "false");
                    overlay.remove();
                });
                document.body.appendChild(overlay);
            }
        } else {
            document.getElementById("nav-overlay")?.remove();
        }
    });

    links.forEach(link => {
        link.addEventListener("click", e => {
            document.documentElement.scrollTop = 0;
document.body.scrollTop = 0;
window.scrollTo({ top: 0, behavior: "instant" });

            e.preventDefault();
            const target = link.dataset.page;

            sections.forEach(s => s.classList.remove("active"));
            document.getElementById(target)?.classList.add("active");
            window.location.hash = target === "home" ? "" : target;

            document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
            const navTarget = link.dataset.nav || target;
            document.querySelector(`nav a[data-page="${navTarget}"]`)?.classList.add("active");

            nav.classList.remove("active");
            menuIcon.classList.remove("fa-xmark");
            menuIcon.setAttribute("aria-expanded", "false");
            document.getElementById("nav-overlay")?.remove();

            projectView.innerHTML = "";
            projectView.style.display = "none";
            if (target === "projects") showProjectsOverview();

            window.scrollTo(0, 0);
        });
    });

    logo?.addEventListener("click", (e) => {
        e.preventDefault();
        sections.forEach(s => s.classList.remove("active"));
        document.getElementById("home")?.classList.add("active");
        window.location.hash = "";

        document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
        document.querySelector('nav a[data-page="home"]')?.classList.add("active");

        nav.classList.remove("active");
        menuIcon.classList.remove("fa-xmark");
            menuIcon.setAttribute("aria-expanded", "false");
        document.getElementById("nav-overlay")?.remove();

        projectView.innerHTML = "";
        projectView.style.display = "none";

        window.scrollTo(0, 0);
    });

    const prenumerationskollen = {
        title: "Prenumerationskollen",
        type: "group",
        children: [
            {
                title: "Översikt",
                type: "image",
                src: "images/projects/prenumerationskollen.png",
                description: "Mobilapp byggd med React Native och Expo i kursen React och mobilappar, kopplad till ett eget REST-API. Håll koll på dina prenumerationer: lägg till tjänster, se status (aktiv, kommande, avslutad), månadskostnad och hur mycket du har betalat totalt."
            },
            {
                title: "Startskärm",
                type: "image",
                src: "images/projects/prenumerationskollen-start.png",
                description: "Egen appikon och startskärm."
            },
            {
                title: "Sök",
                type: "image",
                src: "images/projects/prenumerationskollen-sok.png",
                description: "Sök och filtrera bland dina prenumerationer direkt i listan."
            },
            {
                title: "Detaljvy",
                type: "image",
                src: "images/projects/prenumerationskollen-detalj.png",
                description: "Redigera namn, anteckning och pris, aktivera eller avsluta prenumerationen och sätt betyg med stjärnor."
            },
            {
                title: "Datum & dokument",
                type: "image",
                src: "images/projects/prenumerationskollen-dokument.png",
                description: "Välj start- och slutdatum och ladda upp dokument, till exempel kvitton eller avtal."
            }
        ]
    };

    const projects = [
        {
            title: "Mobilappar",
            children: [
                prenumerationskollen,
                {
                    title: "LisTo",
                    type: "group",
                    children: [
                        {
                            title: "Översikt",
                            type: "image",
                            wide: true,
                            src: "images/projects/listo-banner.webp",
                            // Fixed file name: a new version only replaces downloads/Listo.apk, the link stays the same
                            links: { apk: "downloads/Listo.apk" },
                            description: "Listo – en snabb inköpslista för Android som fungerar helt offline. Varje vara hamnar automatiskt under rätt avdelning, så listan redan är sorterad när du kommer till butiken. Med butikskartor handlar du gång för gång, och utgiftsöversikten visar vad du har handlat för. Byggd med Kotlin och Jetpack Compose (Material 3), all data sparas lokalt med Room – inget konto, ingen server. Tre språk (svenska, engelska, turkiska), ljust och mörkt tema och tolv accentfärger som uppfyller WCAG AA. Kommer snart till Google Play, därefter även till iOS."
                        },
                        {
                            title: "Mina listor",
                            type: "image",
                            src: "images/projects/listo-lists.webp",
                            description: "Alla listor med framsteg, summa, butik, datum och påminnelse. Byt namn, dela, kopiera eller ta bort en lista – en kopia kommer tillbaka med alla varor avbockade."
                        },
                        {
                            title: "Sorteras automatiskt",
                            type: "image",
                            src: "images/projects/listo-sorted.webp",
                            description: "Skriv en vara så hamnar den under rätt avdelning. Avbockade varor flyttas till Köpt och en förloppsindikator visar hur mycket som är kvar."
                        },
                        {
                            title: "Budget",
                            type: "image",
                            src: "images/projects/listo-budget.webp",
                            description: "Ge varorna ett pris och listan en budget – Listo visar hur mycket som är kvar eller hur mycket du är över, i telefonens valuta."
                        },
                        {
                            title: "Butikskarta",
                            type: "image",
                            src: "images/projects/listo-store-map.webp",
                            description: "Lägg till butikerna du handlar i och placera gångarna, ingången och kassan en gång. Sedan handlar du gång för gång – tryck på en gång för att se vad du ska hämta där."
                        },
                        {
                            title: "Utgifter",
                            type: "image",
                            src: "images/projects/listo-spending.webp",
                            description: "Se vad du har handlat för per vecka, månad eller egen period, jämfört med perioden innan – per kategori eller per butik. Kan delas som text eller kalkylark (CSV)."
                        },
                        {
                            title: "Kalender",
                            type: "image",
                            src: "images/projects/listo-calendar.webp",
                            description: "Planera en lista till ett datum med valfri påminnelse och se hela månaden i den inbyggda kalendern."
                        },
                        {
                            title: "Inställningar",
                            type: "image",
                            src: "images/projects/listo-settings.webp",
                            description: "Ljust, mörkt eller systemtema och tolv accentfärger anpassade för WCAG AA-kontrast – färgväljaren fungerar med TalkBack. Här väljer du också språk, valuta och dina butiker."
                        }
                    ]
                },
                {
                    title: "Daily Affirmations",
                    type: "image",
                    src: "images/data.jpg",
                    description: "Mobil app byggd med Expo och React Native som visar dagliga positiva affirmationer med animationer. Appen är under testning och planeras för publicering på Google Play. TypeScript-baserad med fokus på användarvänlighet och välmående."
                },
                {
                    title: "Moverot (LIA Projekt)",
                    type: "image",
                    src: "images/activator.webp",
                    description: "Under min LIA hos Activator arbetar jag som fullstack-utvecklare med projektet Moverot – en hälso- och aktivitetsapp för iOS, Android och webb. Jag jobbar med MongoDB, ABP Framework, frontend och backend i en agil miljö med Scrum och DevOps.",
                    links: {
                        live: "https://moverot.se",
                        android: "https://play.google.com/store/apps/details?id=se.morotsverige.app",
                        ios: "https://apps.apple.com/se/app/moverot/id6479749564"
                    }
                }
            ]
        },
        {
            title: "AI-Projekt",
            children: [
                {
                    title: "Car Dealer",
                    type: "group",
                    children: [
                        {
                            title: "Car Dealer – Hemsida",
                            type: "image",
                            wide: true,
                            src: "images/projects/car-dealer-hem.webp",
                            description: "Plattform för en bilhandlare byggd med Next.js 16, React 19, TypeScript och Tailwind CSS 4, med ett eget backend-API i ASP.NET Core (.NET 10) och SQL Server. Senast tillagt: onlinebokning för verkstad och besiktning, boka provkörning med QR-kod, \"Min bokning\" där kunden kan se, flytta och avboka utan konto, samt statusen Såld och Reserverad på bilarna. Sidan har sökning och filter, billånekalkylator, inbyte, admin-panel och personal-inloggning med JWT. Uppfyller WCAG 2.2 AA (0 axe-fel), får 91–100 i Lighthouse och har över 300 automatiska tester.",
                            links: {
                                live: "https://AigennA.github.io/Car-Dealer/",
                                github: "https://github.com/AigennA/Car-Dealer"
                            }
                        },
                        {
                            title: "Våra Bilar – Galleri",
                            type: "image",
                            src: "images/projects/varabilar1.webp",
                            description: "Bilgalleri med filtrering och sökfunktion. Användaren kan bläddra bland premium-fordon och se detaljer."
                        }
                    ]
                },
                {
                    title: "E-Commerce TechVora",
                    type: "video",
                    src: "https://res.cloudinary.com/dciixwu6v/video/upload/techvora_dagryt.mp4",
                    poster: "images/projects/techvora.webp",
                    description: "E-handelsprojekt byggt med AI-verktyget Lovable.",
                    links: {
                        live: "https://lovable.dev/projects/f5c87ca7-608c-4e0f-9f4b-e4e0a2de4099?permissionView=main",
                        github: "https://github.com/AigennA/techvora"
                    }
                }
            ]
        },
        {
            title: "Skolarbete",
            children: [
                {
                    title: "Café Blixten",
                    type: "group",
                    children: [
                        {
                            title: "Aktuellt",
                            type: "image",
                            wide: true,
                            src: "images/projects/cafe-blixten-aktuellt.webp",
                            description: "Webbplats för Café Blixten i Linköping, byggd i Umbraco CMS och SCSS som skolprojekt. Sidan Aktuellt visar nyheter, kommande evenemang och veckans fika som kort med bild, etikett och datum."
                        },
                        {
                            title: "Hitta oss",
                            type: "image",
                            wide: true,
                            src: "images/projects/cafe-blixten-hitta-oss.webp",
                            description: "Adress, inbäddad karta, knapp för vägbeskrivning och tips om buss, parkering och ingång."
                        },
                        {
                            title: "Galleri",
                            type: "image",
                            wide: true,
                            src: "images/projects/cafe-blixten-galleri.webp",
                            description: "Bildgalleri med en stor bild och mindre bilder bredvid."
                        },
                        {
                            title: "Sökfunktion",
                            type: "image",
                            wide: true,
                            src: "images/projects/cafe-blixten-sok.png",
                            description: "Sökfält som visar träffar direkt medan man skriver."
                        },
                        {
                            title: "Sidfot",
                            type: "image",
                            wide: true,
                            src: "images/projects/cafe-blixten-footer.png",
                            description: "Sidfot med öppettider, en indikator som visar om kaféet är öppet just nu, kontaktuppgifter, länkar och sociala medier."
                        }
                    ]
                },
                {
                    title: "Gala Emporium",
                    type: "video",
                    src: "https://res.cloudinary.com/dciixwu6v/video/upload/gala-emporium-housetech_tz8aqe.mp4",
                    poster: "images/projects/house-tech.webp",
                    description: "Ett Skolprojekt som byggdes med gruppen. Html,Css,Js och en SPA site."
                },
                {
                    title: "Rocky",
                    type: "video",
                    src: "https://res.cloudinary.com/dciixwu6v/video/upload/rocky_ukwwnt.mp4",
                    description: "Skolarbete AI-Chatbot."
                }
            ]
        },
        {
            title: "LIA Fullstack",
            type: "image",
            src: "images/activator.webp",
            description: "Under min LIA hos Activator arbetar jag som fullstack-utvecklare med projektet Moverot – en hälso- och aktivitetsapp för iOS, Android och webb. Jag jobbar med MongoDB, ABP Framework, frontend och backend i en agil miljö med Scrum och DevOps.",
            links: {
                live: "https://moverot.se",
                android: "https://play.google.com/store/apps/details?id=se.morotsverige.app",
                ios: "https://apps.apple.com/se/app/moverot/id6479749564"
            }
        },
    ];

    document.getElementById("moverot-home-card")?.addEventListener("click", function() {
        sections.forEach(s => s.classList.remove("active"));
        document.getElementById("projects")?.classList.add("active");
        document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
        projectView.style.display = "block";
        const liaProject = projects.find(p => p.title === "LIA Fullstack");
        if (liaProject) showProject(liaProject);
        window.scrollTo(0, 0);
    });

    // Homepage cards that open a gallery inside a project category
    function openProjectGallery(categoryTitle, childTitle) {
        sections.forEach(s => s.classList.remove("active"));
        document.getElementById("projects")?.classList.add("active");
        document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
        projectView.style.display = "block";
        const category = projects.find(p => p.title === categoryTitle);
        if (category) {
            showProject(category);
            const idx = category.children.findIndex(c => c.title === childTitle);
            document.querySelector(`.project-list button[data-child-index="${idx}"]`)?.click();
        }
        window.scrollTo(0, 0);
    }

    // =========================================
    // PROJECT CARDS (Hem + Projekt page)
    // =========================================
    // open: [category, project] opens that gallery/detail; ["LIA Fullstack"] opens the LIA page
    const projectCards = [
        { title: "LisTo", cat: "Mobilappar", tag: "Mobilapp · Snart på Google Play", tone: "coral", img: "images/projects/listo-cover.webp", w: 1200, h: 900,
          desc: "Offline inköpslista som sorterar varorna efter avdelning, med butikskartor, budget, utgiftsöversikt, kalender och påminnelser och tre språk. Kommer snart till Google Play, därefter iOS.", tech: "Kotlin · Jetpack Compose · Material 3 · Room", open: ["Mobilappar", "LisTo"], featured: true },
        { title: "Prenumerationskollen", cat: "Mobilappar", tag: "Egenarbete · Mobilapp", tone: "coral", img: "images/projects/prenumerationskollen.png", w: 342, h: 605,
          desc: "Håll koll på dina prenumerationer: status, månadskostnad, betyg och totalt betalt. Kopplad till ett eget REST-API.", tech: "React Native · Expo · REST-API", open: ["Mobilappar", "Prenumerationskollen"], featured: true },
        { title: "Daily Affirmations", cat: "Mobilappar", tag: "Mobilapp", tone: "coral", img: "images/data.webp", w: 640, h: 360,
          desc: "Dagliga positiva affirmationer med animationer. Under testning inför publicering på Google Play.", tech: "Expo · React Native · TypeScript", open: ["Mobilappar", "Daily Affirmations"] },
        { title: "Moverot", cat: "LIA", tag: "LIA – Activator", tone: "mint", img: "images/moverot.webp", w: 900, h: 629,
          desc: "Hälso- och aktivitetsapp för iOS, Android och webb. Fullstack-utveckling och testning i ett agilt team.", tech: "MongoDB · ABP Framework · Scrum", open: ["LIA Fullstack"], featured: true },
        { title: "Car Dealer", cat: "AI-projekt", tag: "AI-projekt", tone: "lavender", img: "images/projects/car-dealer-hem.webp", w: 1500, h: 660,
          desc: "Plattform för en bilhandlare med eget API. Senast: bokning av verkstad och besiktning, provkörning med QR-kod, Min bokning och status Såld/Reserverad. WCAG 2.2 AA och 300+ tester.", tech: "Next.js 16 · React 19 · .NET 10 Web API · SQL Server", open: ["AI-Projekt", "Car Dealer"], featured: true },
        { title: "TechVora", cat: "AI-projekt", tag: "AI-projekt · E-handel", tone: "lavender", img: "images/projects/techvora.webp", w: 1000, h: 463,
          desc: "E-handelsprojekt byggt med AI-verktyget Lovable.", tech: "Lovable · Live demo · GitHub", open: ["AI-Projekt", "E-Commerce TechVora"], featured: true },
        { title: "Café Blixten", cat: "Skolarbete", tag: "Skolarbete · Webbplats", tone: "peach", img: "images/projects/cafe-blixten-cover.jpg", w: 800, h: 999,
          desc: "Webbplats för ett kafé i Linköping byggd i Umbraco CMS och SCSS: aktuellt, galleri, karta, sökfunktion och öppettider.", tech: "Umbraco CMS · SCSS · .NET · Skolprojekt", open: ["Skolarbete", "Café Blixten"], featured: true },
        { title: "Gala Emporium", cat: "Skolarbete", tag: "Skolarbete · Grupp", tone: "peach", img: "images/projects/house-tech.webp", w: 1000, h: 473,
          desc: "Skolprojekt byggt i grupp – en SPA-sajt för evenemang och klubbar.", tech: "HTML · CSS · JavaScript · SPA", open: ["Skolarbete", "Gala Emporium"] },
        { title: "Rocky", cat: "Skolarbete", tag: "Skolarbete · AI-chatbot", tone: "peach", img: "",
          desc: "Skolarbete: AI-chatbot, visas som videodemo.", tech: "Videodemo", open: ["Skolarbete", "Rocky"] }
    ];

    function projectCardHTML(card, index) {
        const media = card.img
            ? `<img src="${card.img}" alt="Skärmbild av ${card.title}" width="${card.w}" height="${card.h}" loading="lazy" decoding="async">`
            : `<div class="project-card-placeholder"><i class="fa-regular fa-circle-play" aria-hidden="true"></i><span>Videodemo</span></div>`;
        return `<a href="#projects" class="project-card" data-card="${index}">
                    <div class="project-card-media">${media}</div>
                    <div class="project-card-body">
                        <span class="badge badge-${card.tone}">${card.tag}</span>
                        <h3>${card.title}</h3>
                        <p>${card.desc}</p>
                        <span class="project-card-tech">${card.tech}</span>
                    </div>
                </a>`;
    }

    function openProjectCard(card) {
        if (card.open.length === 2) {
            openProjectGallery(card.open[0], card.open[1]);
        } else {
            sections.forEach(s => s.classList.remove("active"));
            document.getElementById("projects")?.classList.add("active");
            document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
            projectView.style.display = "block";
            const category = projects.find(p => p.title === card.open[0]);
            if (category) showProject(category);
            window.scrollTo(0, 0);
        }
        document.querySelector('nav a[data-page="projects"]')?.classList.add("active");
    }

    function renderProjectCards(container, list) {
        if (!container) return;
        container.innerHTML = list.map(card => projectCardHTML(card, projectCards.indexOf(card))).join("");
        container.querySelectorAll(".project-card").forEach(el => {
            el.addEventListener("click", e => {
                e.preventDefault();
                openProjectCard(projectCards[el.dataset.card]);
            });
        });
    }

    renderProjectCards(document.getElementById("home-project-cards"), projectCards.filter(c => c.featured));

    document.getElementById("prenumerationskollen-home-card")?.addEventListener("click", () => openProjectGallery("Mobilappar", "Prenumerationskollen"));
    document.getElementById("cafe-blixten-home-card")?.addEventListener("click", () => openProjectGallery("Skolarbete", "Café Blixten"));

    function showProjectsOverview() {
        projectView.style.display = "block";
        const filters = ["Alla", "Mobilappar", "AI-projekt", "Skolarbete", "LIA"];
        const count = f => f === "Alla" ? projectCards.length : projectCards.filter(c => c.cat === f).length;
        projectView.innerHTML = `
            <button class="back-btn" id="projects-back">← Tillbaka</button>
            <p class="page-eyebrow">Utvalda arbeten</p>
            <div class="projects-head">
                <h1>Projekt</h1>
                <div class="filter-tabs" role="group" aria-label="Filtrera projekt">
                    ${filters.map(f => `<button type="button" class="filter-tab" data-filter="${f}" aria-pressed="${f === "Alla"}">${f} (${count(f)})</button>`).join("")}
                </div>
            </div>
            <div id="all-project-cards" class="project-cards"></div>
        `;
        const grid = document.getElementById("all-project-cards");
        renderProjectCards(grid, projectCards);
        projectView.querySelectorAll(".filter-tab").forEach(btn => {
            btn.addEventListener("click", () => {
                projectView.querySelectorAll(".filter-tab").forEach(b => b.setAttribute("aria-pressed", "false"));
                btn.setAttribute("aria-pressed", "true");
                const f = btn.dataset.filter;
                renderProjectCards(grid, f === "Alla" ? projectCards : projectCards.filter(c => c.cat === f));
            });
        });
        document.getElementById("projects-back").onclick = () => {
            sections.forEach(s => s.classList.remove("active"));
            document.getElementById("home")?.classList.add("active");
            document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
            document.querySelector('nav a[data-page="home"]')?.classList.add("active");
            projectView.innerHTML = "";
            projectView.style.display = "none";
            window.scrollTo(0, 0);
        };
    }

    function showProject(project) {
        if (project.children) {
            projectView.innerHTML = `
                <button class="back-btn">← Tillbaka</button>
                <h1>${project.title}</h1>
                <div class="project-list">
                    ${project.children.map((c, i) =>
                        c.children
                        ? `<button data-child-index="${i}" class="project-group-btn">${c.title}</button>`
                        : `<button data-child-index="${i}">${c.title}</button>`
                    ).join("")}
                </div>
                <div class="project-group-view"></div>
            `;

            document.querySelector(".back-btn").onclick = showProjectsOverview;

            let openGroup = null;
            document.querySelectorAll(".project-list button").forEach(btn => {
                const idx = btn.dataset.childIndex;
                const child = project.children[idx];
                if (child.children) {
                    btn.onclick = () => {
                        const groupView = document.querySelector('.project-group-view');
                        if (openGroup === idx) {
                            groupView.innerHTML = "";
                            openGroup = null;
                        } else {
                            groupView.innerHTML = `
                                <h2>${child.title}</h2>
                                <div class="project-group-videos">
                                    ${child.children.map(proj =>
                                        `<div class="video-card">
                                            <div class="video-title">${proj.title}</div>
                                            ${proj.type === "image" ? `<img src="${proj.src}" alt="${proj.title}" loading="lazy" decoding="async" style="max-width:${proj.wide ? "100%" : "320px"};width:100%;margin:0.5rem 0;">` : `<video src="${proj.src}" controls preload="none"${proj.poster ? ` poster="${proj.poster}"` : ""} aria-label="Videodemo: ${proj.title}" style="max-width:320px;width:100%;margin:0.5rem 0;"></video>`}
                                            <p>${proj.description}</p>
                                            ${proj.links ? `
                                            <div class="project-links">
                                                ${proj.links.live ? `<a href="${proj.links.live}" target="_blank" rel="noopener" class="btn">Live Demo</a>` : ""}
                                                ${proj.links.github ? `<a href="${proj.links.github}" target="_blank" rel="noopener" class="btn">GitHub</a>` : ""}
                                                ${proj.links.apk ? `<a href="${proj.links.apk}" download class="btn">Ladda ner APK (Android)</a>` : ""}
                                            </div>
                                            ${proj.links.apk ? `<p class="apk-note">Appen installeras direkt från filen, inte från Google Play. Telefonen kan därför fråga om du tillåter installation från den här källan – det är normalt.</p>` : ""}` : ""}
                                        </div>`
                                    ).join("")}
                                </div>
                            `;
                            openGroup = idx;
                        }
                    };
                } else {
                    btn.onclick = () => showProjectDetail(child);
                }
            });
        } else {
            showProjectDetail(project);
        }
    }

    function showProjectDetail(project) {
        projectView.innerHTML = `
            <button class="back-btn">← Tillbaka</button>
            <h1>${project.title}</h1>
            <div class="project-detail">
                ${
                    project.type === "image"
                        ? `<img src="${project.src}" alt="${project.title}" loading="lazy" decoding="async">`
                        : `<video controls preload="none" src="${project.src}"${project.poster ? ` poster="${project.poster}"` : ""} aria-label="Videodemo: ${project.title}"></video>`
                }
                <p>${project.description}</p>

                ${project.links ? `
                <div class="project-links">
                    ${project.links.live ? `<a href="${project.links.live}" target="_blank" class="btn">Live Demo</a>` : ""}
                    ${project.links.android ? `<a href="${project.links.android}" target="_blank" class="btn"><i class="fa-brands fa-google-play"></i> Android</a>` : ""}
                    ${project.links.ios ? `<a href="${project.links.ios}" target="_blank" class="btn"><i class="fa-brands fa-apple"></i> iOS</a>` : ""}
                    ${project.links.github ? `<a href="${project.links.github}" target="_blank" class="btn">GitHub</a>` : ""}
                </div>
                ` : ""}
            </div>
        `;

        document.querySelector(".back-btn").onclick = showProjectsOverview;
    }

    overviewCard?.addEventListener("click", showProjectsOverview);
    document.getElementById("projects-overview-link")?.addEventListener("click", function(e) {
        e.preventDefault();
        // Switch to projects section
        sections.forEach(s => s.classList.remove("active"));
        document.getElementById("projects")?.classList.add("active");
        document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
        document.querySelector('nav a[data-page="projects"]')?.classList.add("active");
        // Show projects overview
        window.location.hash = "#fromHome";
        showProjectsOverview();
        window.scrollTo(0, 0);
    });

    // Mobil responsiv fix för videogrid
    const videoGrid = document.querySelector('.home-video-grid');
    if (videoGrid) {
        videoGrid.style.maxWidth = '100%';
    }

    // Lägg till fullscreen-funktion för startsidans videor
    document.querySelectorAll(".home-video-grid .video-card").forEach(card => {
        const iframe = card.querySelector("iframe");
        if (iframe) {
            // Gör kortet klickbart
            card.style.cursor = "pointer";
            
            // Klickhändelse på kortet (inte iframen)
            card.addEventListener("click", (e) => {
                // Om användaren klickar direkt på iframen, låt Cloudinary-spelaren hantera det
                if (e.target === iframe) return;
                
                // Öppna fullscreen med cross-browser-stöd
                if (iframe.requestFullscreen) {
                    iframe.requestFullscreen();
                } else if (iframe.webkitRequestFullscreen) {
                    // Safari-stöd
                    iframe.webkitRequestFullscreen();
                } else if (iframe.msRequestFullscreen) {
                    // IE/Edge-stöd
                    iframe.msRequestFullscreen();
                }
            });
            
            // Visuell feedback vid hover (valfritt men rekommenderat)
            card.addEventListener("mouseenter", () => {
                card.style.transform = "scale(1.02)";
            });
            
            card.addEventListener("mouseleave", () => {
                card.style.transform = "scale(1)";
            });
        }
    });
});

// ============================================
// PREMIUM KONTAKTFORMULÄR MED WEB3FORMS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const submitBtn = contactForm?.querySelector('.premium-submit-btn');
    const formStatus = document.getElementById('form-status');
    const btnText = submitBtn?.querySelector('.btn-text');
    const originalBtnText = btnText?.innerHTML;
    
    if (!contactForm) return;
    
    // Form input-animationer
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        if (input.value) {
            input.parentElement.classList.add('has-value');
        }
        
        input.addEventListener('input', function() {
            if (this.value) {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
        });
        
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('is-focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('is-focused');
        });
    });
    
    // Formulärinlämning
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Hämta formulärdata
        const formData = new FormData(contactForm);
        
        // Validering
        if (!validateForm(formData)) {
            return;
        }
        
        // Laddar tillstånd
        setLoadingState(true);
        
        try {
            // Skicka till Web3Forms
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Framgång
                showFormStatus('success', '✨ Ditt meddelande har skickats! Jag återkommer så snart som möjligt.');
                contactForm.reset();
                
                // Ta bort has-value-klasser
                formInputs.forEach(input => {
                    input.parentElement.classList.remove('has-value');
                });
                
                // Dölj meddelande efter 6 sekunder
                setTimeout(() => {
                    hideFormStatus();
                }, 6000);
                
            } else {
                // Fel
                showFormStatus('error', '⚠️ Ett fel uppstod. Försök igen eller skicka e-post direkt.');
            }
            
        } catch (error) {
            console.error('Formulärfel:', error);
            showFormStatus('error', '⚠️ Anslutningsfel. Kontrollera din internetanslutning.');
        } finally {
            setLoadingState(false);
        }
    });
    
    // Valideringsfunktion
    function validateForm(formData) {
        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();
        const message = formData.get('message')?.trim();
        
        // Namnvalidering
        if (!name || name.length < 2) {
            showFormStatus('error', '⚠️ Ange ett giltigt namn.');
            document.getElementById('name').focus();
            return false;
        }
        
        // E-postvalidering
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            showFormStatus('error', '⚠️ Ange en giltig e-postadress.');
            document.getElementById('email').focus();
            return false;
        }
        
        // Meddelandevalidering
        if (!message || message.length < 10) {
            showFormStatus('error', '⚠️ Ditt meddelande måste vara minst 10 tecken.');
            document.getElementById('message').focus();
            return false;
        }
        
        return true;
    }
    
    // Laddar tillståndshantering
    function setLoadingState(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
            btnText.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Skickar...';
        } else {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            btnText.innerHTML = originalBtnText;
        }
    }
    
    // Visa formulärstatus
    function showFormStatus(type, message) {
        formStatus.className = `form-status ${type}`;
        formStatus.textContent = message;
        formStatus.style.display = 'flex';
        
        setTimeout(() => {
            formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
    
    // Dölj formulärstatus
    function hideFormStatus() {
        formStatus.style.display = 'none';
    }
});

// ============================================
// KURSTABELLER – FLYTTAS AUTOMATISKT EFTER DATUM
// ============================================
// Lägg till nya kurser här. Varje kurs hamnar själv under
// Färdiga / Pågående / Kommande utifrån dagens datum – inget
// behöver flyttas för hand när en kurs startar eller slutar.
// Datumformat: "ÅÅÅÅ-MM-DD" (både start och slut räknas in).

const COURSES = [
    { namn: "Kommunikation och yrkesintroduktion",        start: "2025-08-18", slut: "2025-09-05", poang: 15 },
    { namn: "Programmering, grund",                       start: "2025-09-08", slut: "2025-10-03", poang: 20 },
    { namn: "JavaScript, HTML och CSS",                   start: "2025-10-06", slut: "2025-11-14", poang: 30 },
    { namn: "Utvecklingsmetoder",                         start: "2025-11-17", slut: "2025-12-12", poang: 20 },
    { namn: "Informationsarkitektur och databasutveckling", start: "2025-12-15", slut: "2026-01-16", poang: 25 },
    { namn: "Programmering fördjupning",                  start: "2026-01-19", slut: "2026-03-27", poang: 50 },
    { namn: "LIA 1",                                      start: "2026-03-30", slut: "2026-06-05", poang: 50 },
    { namn: "IT-säkerhet för utvecklare",                 start: "2026-08-10", slut: "2026-09-04", poang: 20 },
    { namn: "Webbapplikationer och mobil utveckling",     start: "2026-09-07", slut: "2026-10-02", poang: 20 },
    { namn: "Publiceringsverktyg och UX",                 start: "2026-10-05", slut: "2026-11-13", poang: 30 },
    { namn: "Test, verifiering och certifiering",         start: "2026-11-16", slut: "2026-12-11", poang: 20 },
    { namn: "Examensarbete",                              start: "2026-12-14", slut: "2027-04-30", poang: 50 },
    { namn: "LIA 2",                                      start: "2026-12-14", slut: "2027-05-28", poang: 70 }
];

document.addEventListener("DOMContentLoaded", function () {
    const tbodyDone = document.getElementById("courses-done");
    const tbodyOngoing = document.getElementById("courses-ongoing");
    const tbodyUpcoming = document.getElementById("courses-upcoming");

    // Kurssektionen finns inte på alla sidor – avbryt tyst i så fall.
    if (!tbodyDone || !tbodyOngoing || !tbodyUpcoming) return;

    // Lokalt midnattsdatum, så jämförelsen inte påverkas av tidszon.
    function tillDatum(text) {
        const [ar, manad, dag] = text.split("-").map(Number);
        return new Date(ar, manad - 1, dag);
    }

    const idag = new Date();
    idag.setHours(0, 0, 0, 0);

    const grupper = { done: [], ongoing: [], upcoming: [] };

    COURSES.forEach(kurs => {
        const start = tillDatum(kurs.start);
        const slut = tillDatum(kurs.slut);

        if (idag < start) {
            grupper.upcoming.push(kurs);
        } else if (idag > slut) {
            grupper.done.push(kurs);
        } else {
            grupper.ongoing.push(kurs);
        }
    });

    // Hur stor del av kursen som har gått, i hela procent (räknar in både start- och slutdag).
    function andelKlar(kurs) {
        const start = tillDatum(kurs.start);
        const slut = tillDatum(kurs.slut);
        const dagar = Math.round((slut - start) / 86400000) + 1;
        const gatt = Math.round((idag - start) / 86400000) + 1;
        return Math.max(0, Math.min(100, Math.round((gatt / dagar) * 100)));
    }

    function ritaRader(tbody, kurser, typ) {
        kurser
            .slice()
            .sort((a, b) => a.start.localeCompare(b.start))
            .forEach(kurs => {
                const rad = document.createElement("tr");
                [kurs.namn, `${kurs.start} – ${kurs.slut}`, `${kurs.poang} p`].forEach(text => {
                    const cell = document.createElement("td");
                    cell.textContent = text;
                    rad.appendChild(cell);
                });

                // Pågående kurser: förloppsindikator under kursnamnet
                if (typ === "ongoing") {
                    const procent = andelKlar(kurs);
                    const namnCell = rad.firstChild;
                    const framsteg = document.createElement("div");
                    framsteg.className = "course-progress";
                    framsteg.innerHTML =
                        `<div class="course-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${procent}" aria-label="${kurs.namn}"><span style="width:${procent}%"></span></div>` +
                        `<div class="course-progress-text"><span>${procent} % avklarat</span> · <span>slutar ${kurs.slut}</span></div>`;
                    namnCell.appendChild(framsteg);
                }

                // Kommande kurser: hur många dagar det är kvar till start
                if (typ === "upcoming") {
                    const dagarKvar = Math.round((tillDatum(kurs.start) - idag) / 86400000);
                    const nedrakning = document.createElement("span");
                    nedrakning.className = "course-countdown";
                    nedrakning.textContent = dagarKvar === 1 ? "Startar i morgon" : `Startar om ${dagarKvar} dagar`;
                    rad.firstChild.appendChild(nedrakning);
                }

                if (typ === "done") rad.classList.add("course-done");
                tbody.appendChild(rad);
            });

        // Dölj hela rubriken + tabellen när gruppen är tom.
        const grupp = tbody.closest(".course-group");
        if (grupp) grupp.hidden = kurser.length === 0;
    }

    ritaRader(tbodyDone, grupper.done, "done");

    // Sammanfattning bredvid rubriken "Färdiga kurser", t.ex. "10 kurser · 280 p"
    const sammanfattning = document.getElementById("courses-done-summary");
    if (sammanfattning) {
        const poang = grupper.done.reduce((summa, kurs) => summa + kurs.poang, 0);
        sammanfattning.textContent = `${grupper.done.length} kurser · ${poang} p`;
    }
    ritaRader(tbodyOngoing, grupper.ongoing, "ongoing");
    ritaRader(tbodyUpcoming, grupper.upcoming, "upcoming");
});

// ===== Dark mode =====
// The header button switches between the light design (default) and dark mode.
// The choice is kept in this browser only (localStorage "portfolio-theme").
document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const root = document.documentElement;

    function apply(dark) {
        if (dark) root.setAttribute("data-theme", "dark");
        else root.removeAttribute("data-theme");
        btn.setAttribute("aria-pressed", dark ? "true" : "false");
    }

    apply(root.getAttribute("data-theme") === "dark");

    btn.addEventListener("click", function () {
        const dark = root.getAttribute("data-theme") !== "dark";
        apply(dark);
        try {
            if (dark) localStorage.setItem("portfolio-theme", "dark");
            else localStorage.removeItem("portfolio-theme");
        } catch (e) {}
    });
});
