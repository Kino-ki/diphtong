export const dictionaries = {
  EN: {
    homepage: {
      hero: {
        h1: "DIPHTONG",
        tagline: "Your web development partner.",
        textone: "You stay close to your clients.",
        texttwo: "We move their web projects forward, right by your side.",
        collabbutton: "How we work together",
        contactbutton: "Discuss a project",
      },

      services: {
        eyebrow: "Your starting point / How we help",
        h2: "Web development support\nfor agencies",
        h2content:
          "We take care of the web development for your clients’ projects, stepping in wherever your agency needs a trusted specialist.\nWork with us behind the scenes under your brand, or introduce us as your web partner.",
        servarray: [
          {
            id: "01",
            h3: "Turn an approved design into a website",
            content:
              "We build a responsive website that brings your approved design to life while preserving its visual direction.",
          },
          {
            id: "02",
            h3: "Build a new website from the ground up",
            content:
              "From early wireframes to responsive web development, we help turn your client’s idea into a launch-ready website.",
          },
          {
            id: "03",
            h3: "Improve an existing website",
            content:
              "We test and fix live websites, resolve issues, and add new features to support your client’s next stage of growth.",
          },
        ],
        closing:
          "Have a project that fits one of these situations? Let’s talk about it.",
        button: "Discuss a project",
      },

      projservSection: {
        workstitle: "Featured projects",
        works: [
          {
            id: "4",
            title: "Chambre de Commerce de Lotbinière",
            serv: ["Agency collaboration", "Front-end Development"],
            imageSrc: "/images/projserv/ccl.png",
            hash: "ccl",
            stack: ["Wordpress", "Elementor", "Yapla"],
          },
          {
            id: "2",
            title: "Plein la tête Collective",
            serv: ["Agency collaboration", "Full-stack web development"],
            imageSrc: "/images/projserv/plt.png",
            hash: "plt",
            stack: ["SvelteKit", "Sanity", "GSAP"],
          },
          {
            id: "3",
            title: "Analogizing",
            serv: ["Full-stack web development", "Web design"],
            imageSrc: "/images/projserv/analogizing.svg",
            hash: "analogizing",
            stack: ["NextJs", "Sanity", "GSAP", "Figma"],
          },
          {
            id: "0",
            title: "Béances Editions",
            serv: ["Full-stack web development", "Web design"],
            imageSrc: "/images/projserv/beancesthree.jpg",
            hash: "beances",
            stack: ["NextJs", "Sanity", "Figma"],
          },
        ],
        button: "Explore all projects",
      },

      collaboration: {
        eyebrow: "Working together / Our commitment",
        h2: "A clear scope from day one. Support through delivery.",
        content:
          "You lead the project and stay connected with your client. We handle the web work, either behind the scenes under your agency’s brand or directly as your client’s web development partner, depending on what the project needs.",
        steps: [
          {
            h3: "Before the project starts",
            content:
              "We agree on the project scope, budget, and timeline together.",
          },
          {
            h3: "Throughout the project",
            content:
              "We keep you informed and share progress at key project milestones.",
          },
          {
            h3: "When the scope changes",
            content:
              "We explain how the change affects the budget and timeline, then wait for your approval before starting any additional work.",
          },
        ],
        closing:
          "You always know what’s planned, what’s in progress, and what’s changing.",
        button: "How we work together",
      },
      reachoutsection: {
        h2: "Web development support that keeps pace with your client projects.",
        content:
          "Deliver your clients’ projects without hiring in-house every time a new web need comes up.",
        cta: "Have a web project in mind? Let’s talk.",
      },
    },
    collaboration: {
      hero: {
        h1: "Web development support\nthat keeps pace with your projects.",
        content:
          "Deliver your clients’ projects without hiring in-house for every new need.",
        collabbutton: "How we work together",
        contactbutton: "Discuss a project",
      },

      agencySupport: {
        h2: "Your agency leads the project. Diphtong delivers the web work.",
        intro:
          "The right time to bring in extra support depends on your agency’s specialty.",
        cases: [
          {
            h3: "Design, marketing, and communications agencies",
            need: "You have set the visual direction, approved a design, or scoped a web project for your client.",
            content:
              "We design the UX/UI and build a responsive website from your brief, designs, and supplied content.",
          },

          {
            h3: "Web and digital agencies",
            need: "Your team needs extra production support for a specific project.",
            content:
              "We implement designs, develop pages and features, and QA the agreed scope.",
          },
          {
            h3: "SEO agencies",
            need: "Your technical recommendations are ready, but the website implementation is still outstanding.",
            content:
              "Your team leads SEO strategy. We implement the agreed website changes and check that they work properly and meet quality standards.",
          },
          {
            h3: "Existing websites",
            content:
              "We fix bugs, improve website performance, and add content, sections, or features. For WordPress sites, we update WordPress core, plugins, and themes.",
          },
        ],
      },

      securityDisclosure: {
        h2: "Reduce security risks and keep visitors on track",
        items: [
          {
            h3: "Security updates and vulnerabilities",
            content:
              "Depending on the issue, a vulnerability can allow an attacker to inject content into a website, redirect visitors, access certain functions, or steal data. Patchstack, a WordPress security specialist, recorded 11,334 new vulnerabilities in the WordPress ecosystem in 2025: 91% affected plugins and 9% affected themes. When a fix is released, updating the affected component applies it and helps reduce exposure to that vulnerability.",
            sources: [
              { label: "Patchstack report", href: null },
              {
                label: "Examples of vulnerabilities and their impact",
                href: null,
              },
            ],
          },
          {
            h3: "Performance and browsing experience",
            content:
              "In its analysis of ecommerce websites, Akamai found that a two-second slowdown in page loading was associated with nearly 47% fewer pages viewed per visit on desktop and 51% fewer on mobile. The figures cover both device types in the ecommerce sites analyzed.",
            sources: [{ label: "Akamai report", href: null }],
          },
        ],
      },

      collaboration: {
        eyebrow: "Our collaboration, step by step",
        h2: "A clear framework\nfrom kickoff to delivery",
        content:
          "Have a web project to deliver? We handle the web work behind the scenes under your agency’s brand. For one-off or ongoing support, our collaboration fits the pace of your projects, without hiring for every new need.",
        steps: [
          {
            id: "01",
            h3: "You send us the project brief",
            outcome: "A clarified brief, with missing information identified.",
            content:
              "You introduce the project, the client context, and the materials available: designs, content, or instructions. We review the brief, identify missing information, and ask the questions we need answered.",
          },
          {
            id: "02",
            h3: "We agree on the project framework",
            outcome: "Scope, budget, and timeline agreed before work begins.",
            content:
              "Together, we define the scope, deliverables, acceptance criteria, budget, and timeline. The agreed budget covers the defined scope.",
          },
          {
            id: "03",
            h3: "We deliver the work and keep you updated",
            outcome:
              "Updates at the agreed cadence; approval before any additional work.",
            content:
              "We complete the agreed work and update you at the cadence we set together. You share your client’s feedback and provide the planned approvals. The agreed budget and timeline remain in effect as long as the scope stays the same. If a request changes the scope, we outline its cost and timeline impact, then wait for your approval before starting additional work.",
          },
          {
            id: "04",
            h3: "You approve; we hand over the work",
            outcome: "Deliverables checked and handed over to your agency.",
            content:
              "We complete the planned QA and fix items covered by the agreed scope. Each project stage includes two rounds of revisions. You approve the work before passing it to your client; we hand over the specified deliverables. For 30 days after launch, any fixes or adjustments related to the project are covered.",
          },
        ],
      },

      cta: {
        content:
          "Planning a web project? Let’s discuss the scope and support you’ll need.",
        button: "Discuss a project",
      },

      faq: {
        h2: "FAQ",
        items: [
          {
            question: "Who stays in contact with my client during the project?",
            answer:
              "You remain in charge of the project and handle communication with your client. We deliver the web work behind the scenes under your agency’s brand. You relay your client’s feedback and provide the planned approvals.",
          },
          {
            question:
              "What happens if the project scope changes after work begins?",
            answer:
              "The agreed budget and timeline remain in effect as long as the scope stays the same. If a request changes the scope, we explain its cost and timeline impact before starting any additional work. We proceed once you approve.",
          },
        ],
      },
    },
    contactPage: {
      PageTitle: "Contact",
      h2: "Let’s talk.",
      h3: "Ask your questions or schedule a meeting to explore how we can move forward.",
      form: {
        name: "name",
        email: "email (required)",
        website: "website (optional)",
      },
      contactInfo: "Contact Information",
      adress: "2861 Ontario St E, Montréal (QC), H2K 1X6  (514) 265-6791",
    },

    privacyPolicy: {
      h1: "Privacy Policy",
      lastUpdated: "Last updated: December 3, 2026",
      sections: [
        {
          h2: "Person responsible for personal information",
          paragraphs: [
            "The diphtong.ca website is operated by diphtong.",
            "Faiza Fehri, Founder, is responsible for the protection of personal information.",
            "Address: 2861 Ontario Street East, Montréal, Québec H2K 1X6.",
            [
              "For questions or requests about your personal information, email ",
              {
                a: {
                  txt: "faiza.fehri.dev@gmail.com",
                  href: "mailto:faiza.fehri.dev@gmail.com",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Contact form",
          paragraphs: [
            "The contact form collects your name, email address, website if you choose to provide it, and the contents of your message.",
            "We use this information to respond to your inquiry, prepare an estimate, and follow up commercially about that inquiry. Access to submitted messages is limited to Faiza Fehri.",
            "Please do not include sensitive information that is not needed for your inquiry.",
          ],
        },
        {
          h2: "Booking through Calendly",
          paragraphs: [
            "If you open the Calendly popup and book a meeting, Calendly receives the information needed to arrange the booking, such as your name, email address, selected date, and any answers you provide in the booking form. The widget loads only after you click the booking button.",
            [
              "Information submitted through Calendly is also subject to ",
              {
                a: {
                  txt: "Calendly’s Privacy Notice",
                  href: "https://calendly.com/legal/privacy-notice",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Website statistics through Vercel Analytics",
          paragraphs: [
            "The website uses Vercel Analytics to understand how visitors use it. Data may include the time of a visit, the page viewed, the referring page, browser, device, and approximate location. Vercel says this tool does not use third-party cookies; it generates a hashed visitor session that is discarded after 24 hours.",
            [
              "Learn more in ",
              {
                a: {
                  txt: "Vercel’s Analytics privacy documentation",
                  href: "https://vercel.com/docs/analytics/privacy-policy",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Cookies and browser storage",
          paragraphs: [
            "The website uses local browser storage to remember your language choice and session storage to temporarily remember a scroll destination. These features do not use cookies set by diphtong.",
            "Calendly may use cookies or local storage when its booking popup is opened. Its practices and cookie controls are described in its Privacy Notice.",
          ],
        },
        {
          h2: "Service providers and processing outside Québec",
          paragraphs: [
            "Contact form messages are sent to diphtong’s Gmail address. Google, Vercel, and Calendly may process some information outside Québec, including in the United States or other countries, depending on their services and infrastructure.",
            [
              "See the providers’ policies: ",
              {
                a: {
                  txt: "Google Privacy Policy",
                  href: "https://policies.google.com/privacy",
                },
              },
              "; ",
              {
                a: {
                  txt: "Vercel Analytics Privacy Policy",
                  href: "https://vercel.com/docs/analytics/privacy-policy",
                },
              },
              "; and ",
              {
                a: {
                  txt: "Calendly Privacy Notice",
                  href: "https://calendly.com/legal/privacy-notice",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Retention and destruction",
          paragraphs: [
            "Inquiries that do not lead to a contract are kept for 24 months after the last exchange, then deleted.",
            "If an inquiry leads to a contract, related information may be kept in the client file for as long as needed to complete the work and meet applicable legal obligations.",
          ],
        },
        {
          h2: "Security measures",
          paragraphs: [
            "Access to submitted inquiries is limited to Faiza Fehri. Two-factor authentication is enabled on the email, hosting, and booking accounts. Service providers apply their own security measures to their services.",
          ],
        },
        {
          h2: "Your rights",
          paragraphs: [
            "You may request access to personal information held about you or ask to have it corrected. You may also withdraw your consent where processing is based on consent, or request deletion where permitted by applicable rules.",
            [
              "To exercise these rights, email ",
              {
                a: {
                  txt: "faiza.fehri.dev@gmail.com",
                  href: "mailto:faiza.fehri.dev@gmail.com",
                },
              },
              ". You may also file a complaint with the ",
              {
                a: {
                  txt: "Commission d’accès à l’information du Québec",
                  href: "https://www.cai.gouv.qc.ca/",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Changes to this policy",
          paragraphs: [
            "This policy may be updated if diphtong’s practices change. The latest version will be published on the website.",
          ],
        },
      ],
    },

    projectsPage: {
      quickNavigation: {
        title: "Jump to a project",
        withPleinLaTete: "Collabs",
        solo: "Solo projects",
      },
      CclProject: {
        h1: "Chambre de commerce de Lotbinière",
        id: "ccl",
        services: ["Plein La Tête x DIPHTOING"],
        subtitle: "A website redesign developed with the Plein la tête team.",
        content1:
          "The Chambre de commerce de Lotbinière brings together businesses across the region. The redesign aimed to refresh its online presence, introduce new businesses, showcase its members, and encourage connections between local companies.",
        content2:
          "The website also features news, a blog, events, and photo archives. Its public-facing website runs on WordPress and Elementor, while Yapla handles memberships, member management, event registrations, and payments. Plein la tête led the design, copywriting, and SEO.",
        content3: {
          title: "Diphtong’s contribution",
          items: [
            "Integrated the designs across the full public-facing website using WordPress and Elementor.",
            "Built a WordPress feature to create, edit, and remove events displayed on the site.",
            "Contributed to selected Yapla features for memberships, events, and payments.",
          ],
        },
        technologies: {
          title: "Technologies",
          items: ["WordPress", "Elementor", "Yapla"],
        },
        href: "hhttps://cclotbiniere.com/",
      },
      PltProject: {
        h1: "Plein la tête Collective",
        id: "plt",
        subtitle:
          "A redesign of the existing Plein la tête website, developed with the collective’s team.",
        services: [" Plein La Tête x DIPHTOING"],
        content1:
          "Plein la tête is a collective based in Lévis, bringing together expertise in marketing, communications, and web.",
        content2:
          "To grow its visibility in the region, the collective wanted to introduce its members, explain how they combine their expertise, and share the values that guide their work: co-creation, trust, and shared responsibility. The website also needed to make it easier for visitors to navigate and get in touch.",
        content3: {
          title: "Diphtong’s contribution",
          items: [
            "Built most of the site’s pages and selected homepage sections, contributing to both front-end and back-end development.",
            "Implemented smooth scrolling, scroll-triggered animations, and hover and click micro-interactions with GSAP.",
            "Developed the projects filter and contact form.",
            "Improved the site’s performance.",
            "Provided technical guidance and support to the team.",
          ],
        },
        technologies: {
          title: "Technologies",
          items: ["SvelteKit", "Sanity CMS", "GSAP"],
        },
        href: "https://pleinlatete.ca/",
      },
      AnalogProject: {
        h1: "Analogizing",
        id: "analogizing",
        subtitle: "Artist Portfolio",
        services: [" web design ", "full stack development"],
        content: [
          "Analogizing is the digital portfolio of a ",
          { bold: "multidisciplinary artist based in Montreal. " },
          "Their practice spans writing, translation, photography, collage, and sculpture.",
          {
            br: "We designed a minimalist website offering ",
          },
          { bold: "an elegant and fluid experience," },
          " with smooth animations, no visual noise, and a layout inspired by contemporary art galleries. ",
          {
            br: "To reflect the diversity of the artist’s work, the site is structured around three dimensions — 1D for written works, 2D for visual pieces, and 3D for sculptural objects — allowing visitors to explore each field intuitively.",
          },
        ],
        href: "https://www.analogizing.art/home",
      },
      beancesProject: {
        h1: "Béances éditions",
        id: "beances_editions",
        subtitle: "QUEER ZINES EDITIONS",
        services: [" web design ", "full stack development"],
        content: [
          "Béances Éditions is a Montreal-based publishing house amplifying ",
          { bold: "lesbo-queer, lesbian, and trans voices " },
          "rarely heard in the Francophone world. Their mission: to reclaim space, pleasure, and time for stories that inspire, challenge, and resist erasure.",
          { br: "We designed a bold, characterful website that echoes " },
          { bold: " feminist punk and grunge aesthetics: " },
          "vibrant colors, stencil-style visuals, and unapologetic energy. The result is a platform that feels both rebellious and accessible, staying true to Béances’ vision of literature as a space for liberation and collective expression.",
        ],
        href: "https://www.beanceseditions.com/",
      },

      estherProject: {
        h1: "Esther Lhuillery",
        id: "esther_portfolio",
        subtitle: "video editor",
        span: "portfolio",
        services: [" web design ", "full stack development"],
        content: [
          "Esther Lhuillery is a Montreal-based video editor specializing in movie trailers. Her work blends precision and emotion, capturing the essence of each film in just a few minutes. ",
          { br: "We designed a " },
          { bold: "minimalist one-page website " },
          "that mirrors the atmosphere of a dark cinema room : elegant, and focused entirely on the moving image. ",
          {
            br: "The layout lets Esther’s editing shine, offering a seamless viewing experience that draws the eye to what matters most: the videos themselves.",
          },
        ],
        href: "https://www.estherlhuillery.com/",
      },
      collavoratives: {
        h1: "Collaborations",
        id: "collaborations",

        projects: [
          {
            id: 0,
            projectName: "Plein la tête - studio éclaté",
            projectSubtitle: " studio éclaté",
            services: ["Front-End development"],
            projecDescription:
              "Front-end development and motion design for a digital marketing agency based in Lévis, Québec.",
            href: "https://pleinlatete.ca/",
          },
          {
            id: 1,
            projectName: "Chambre de commerce de Lotbinière",
            services: ["Front-end integration: Wordpress/Elementor"],
            projecDescription:
              "Collaborated with the agency Plein la Tête to integrate the client’s custom design into a WordPress site using Elementor, ensuring responsive layouts and a faithful representation of the UI/UX for the Chambre de Commerce Lotbinière, Quebec.",
            href: "https://cclotbiniere.com/",
          },
        ],
      },
      upcomingProjects: {
        h1: "Upcoming Projects",
        id: "upcoming",

        projects: [
          "Espace art nature",
          "Christian Maria Brun Del Re Portfolio",
          "Physiothérapie Hélène Morin",
        ],
      },
    },
    footer: {
      privacy: {
        h2: "Privacy Policy",
        href: "/privacypolicy",
      },
      rights: "all rights reverved 2026",
    },
    navbar: {
      collab: "collboration",
      proj: "projects",
      contact: "contact",
    },
    mobilenav: [
      { txt: "home", href: "/home" },
      { txt: "collaboration", href: "/collaboration" },
      { txt: "projects", href: "/projects" },
      { txt: "contact", href: "/contact" },
    ],
  },
  FR: {
    homepage: {
      hero: {
        h1: "DIPHTONG",
        tagline: "Votre allié web.",
        textone: "Vous gardez le lien avec vos clients.",
        texttwo: "Nous faisons avancer leurs projets web, à vos côtés.",
        collabbutton: "Comment on collabore",
        contactbutton: "Parler d’un mandat",
      },

      services: {
        eyebrow: "Votre point de départ / Nos interventions",
        h2: "Pour les agences\nqui ont un volet web à livrer",
        h2content:
          "Nous prenons en charge le volet web des mandats de vos clients, à l’étape où votre agence a besoin d’un renfort spécialisé.",
        servarray: [
          {
            id: "01",
            h3: "Une maquette validée",
            content:
              "Nous la transformons en site web, fidèle à votre direction visuelle et adapté aux écrans de vos clients.",
          },
          {
            id: "02",
            h3: "Un nouveau site à concevoir",
            content:
              "Des premiers wireframes au développement web, nous bâtissons un site prêt à accueillir les visiteurs de votre client.",
          },
          {
            id: "03",
            h3: "Un site existant à améliorer",
            content:
              "Nous testons, corrigeons les problèmes et ajoutons des fonctionnalités pour soutenir la croissance de l’entreprise cliente.",
          },
        ],
        closing: "Votre mandat ressemble à l’un de ces cas ? Parlons-en.",
        button: "Parler d’un mandat",
      },

      projservSection: {
        workstitle: "Réalisations",
        works: [
          {
            id: "4",
            title: "Chambre de Commerce de Lotbinière",
            serv: ["Projet collaboratif", "Développement front-end"],
            imageSrc: "/images/projserv/ccl.png",
            hash: "ccl",
            stack: ["Wordpress", "Elementor", "Yapla"],
          },
          {
            id: "2",
            title: "Plein la tête Collectif",
            serv: ["Projet collaboratif", "Développement full stack"],
            imageSrc: "/images/projserv/plt.png",
            hash: "plt",
            stack: ["SvelteKit", "Sanity", "GSAP"],
          },
          {
            id: "3",
            title: "Analogizing",
            serv: ["Développement full stack", "Design web"],
            imageSrc: "/images/projserv/analogizing.svg",
            hash: "analogizing",
            stack: ["NextJs", "Sanity", "GSAP", "Figma"],
          },
          {
            id: "0",
            title: "Béances Editions",
            serv: ["Développement full stack", "Design web"],
            imageSrc: "/images/projserv/beancesthree.jpg",
            hash: "beances",
            stack: ["NextJs", "Sanity", "Figma"],
          },
        ],
        button: "Voir toutes les réalisations",
      },

      collaboration: {
        eyebrow: "Collaboration / Notre engagement",
        h2: "Un cadre clair dès le départ\n Un suivi jusqu’à la livraison.",
        content:
          "Vous gardez la direction du mandat et le lien avec votre client. Nous prenons en charge le volet web, en coulisses sous la marque de votre agence ou ouvertement comme partenaire web auprès de votre client, selon le mandat.",
        steps: [
          {
            h3: "Avant le démarrage",
            content:
              "Nous convenons ensemble du périmètre, du budget et de l’échéancier.",
          },
          {
            h3: "Pendant le mandat",
            content:
              "Nous vous tenons informés de l’avancement aux étapes clés.",
          },
          {
            h3: "Si le périmètre évolue",
            content:
              "Nous vous présentons les effets sur le budget et l’échéancier, puis attendons votre accord avant d’engager le travail supplémentaire.",
          },
        ],
        closing: "Vous savez ce qui est prévu, ce qui avance et ce qui change.",
        button: "Comment on collabore",
      },
      reachoutsection: {
        h2: "Le renfort web qui suit le rythme de vos mandats.",
        content:
          "Livrez les projets de vos clients sans embaucher pour chaque nouveau besoin.",
        cta: "Un mandat web en tête? Parlons-en.",
      },
    },
    collaboration: {
      hero: {
        h1: "Le renfort web\nqui suit le rythme de vos mandats.",
        content:
          "Livrez les projets de vos clients sans embaucher pour chaque nouveau besoin.",
        collabbutton: "Comment on collabore",
        contactbutton: "Parler d’un mandat",
      },

      agencySupport: {
        h2: "Votre agence pilote le mandat. Diphtong réalise le volet web.",
        intro:
          "Selon votre spécialité, le besoin de renfort ne se présente pas à la même étape.",
        cases: [
          {
            h3: "Agences de design, marketing et communication",
            need: "Vous avez défini la direction visuelle, validé une maquette ou cadré un projet web pour votre client.",
            content:
              "Nous concevons l’UX/UI et réalisons le site responsive à partir de votre brief, de vos maquettes et des contenus fournis.",
          },

          {
            h3: "Agences web et numériques",
            need: "Votre équipe a besoin d’un renfort de production sur un mandat précis.",
            content:
              "Nous intégrons les maquettes, développons des pages ou fonctionnalités et effectuons le QA du périmètre convenu.",
          },
          {
            h3: "Agences SEO",
            need: "Vos recommandations techniques sont prêtes, mais leur mise en œuvre reste à faire.",
            content:
              "Votre équipe pilote la stratégie SEO; nous réalisons les changements web convenus et en vérifions le fonctionnement et la qualité.",
          },
          {
            h3: "Sites déjà en ligne",
            content:
              "Nous corrigeons les bugs, améliorons les performances, ajoutons du contenu, de nouvelles sections ou fonctionnalités. Pour les sites WordPress, nous mettons à jour WordPress, ses extensions et son thème.",
          },
        ],
      },

      securityDisclosure: {
        h2: "Réduire les risques d’attaque et garder les visiteurs dans leur parcours",
        items: [
          {
            h3: "Mises à jour et failles de sécurité",
            content:
              "Une faille peut permettre à une personne malveillante d’injecter du contenu dans le site, de rediriger ses visiteurs, d’accéder à certaines fonctions ou de dérober des données, selon le problème en cause. Patchstack, spécialiste de la sécurité WordPress, a recensé 11 334 nouvelles vulnérabilités dans l’écosystème WordPress en 2025 : 91 % touchaient des extensions et 9 % des thèmes. Lorsqu’un correctif est publié, mettre à jour le composant concerné permet de l’appliquer et de réduire l’exposition à cette faille.",
            sources: [
              {
                label: "Rapport Patchstack",
                href: "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/",
              },
              { label: "Exemples de failles et de leurs effets", href: "" },
            ],
          },
          {
            h3: "Performance et navigation",
            content:
              "Dans son analyse de sites de commerce en ligne, Akamai a observé qu’un chargement ralenti de deux secondes était associé à près de 47 % moins de pages consultées par visite sur ordinateur et 51 % moins sur mobile. La donnée concerne les deux types d’appareils dans le contexte des sites de commerce analysés.",
            sources: [
              {
                label: "Rapport Akamai",
                href: "https://www.igds.org/fileadmin/uploads/igds/Documents/Research_Reports/2017/akamai-state-of-online-retail-performance-spring-2017.pdf",
              },
            ],
          },
        ],
      },

      collaboration: {
        eyebrow: "Notre collaboration, étape par étape",
        h2: "Un cadre clair\ndu démarrage à la livraison",
        content:
          "Vous avez un mandat web à livrer? Nous prenons en charge le volet web en coulisses, sous la marque de votre agence. Pour un besoin ponctuel ou récurrent, la collaboration suit le rythme de vos mandats, sans embaucher pour chaque nouveau besoin.",
        steps: [
          {
            id: "01",
            h3: "Vous nous transmettez le dossier",
            outcome: "Dossier clarifié, éléments manquants identifiés.",
            content:
              "Vous nous présentez le mandat, le contexte client et les éléments disponibles : maquettes, contenus ou directives. Nous examinons le dossier, relevons les informations manquantes et vous posons les questions nécessaires.",
          },
          {
            id: "02",
            h3: "Nous convenons du cadre",
            outcome: "Périmètre, budget et échéancier validés avant démarrage.",
            content:
              "Nous définissons ensemble le périmètre, les livrables, les critères de validation, le budget et l’échéancier. Le budget convenu couvre le périmètre défini.",
          },
          {
            id: "03",
            h3: "Nous réalisons le mandat et faisons le point",
            outcome:
              "Suivi à la fréquence convenue, changements approuvés avant travaux supplémentaires.",
            content:
              "Nous réalisons le travail convenu et vous informons de l’avancement à la fréquence convenue avec vous. Vous transmettez les retours de votre client et donnez les validations prévues. Le budget et l’échéancier convenus restent en vigueur tant que le périmètre ne change pas. Si une demande le fait évoluer, nous vous présentons son coût et son effet sur l’échéancier, puis attendons votre accord avant d’engager le travail supplémentaire.",
          },
          {
            id: "04",
            h3: "Vous validez, nous remettons le travail",
            outcome: "Livrables vérifiés et remis à votre agence.",
            content:
              "Nous effectuons le QA prévu et corrigeons les éléments couverts par le périmètre convenu. Chaque étape du projet comprend deux rondes de révision. Vous validez le travail avant qu’il soit transmis à votre client; nous vous remettons les livrables prévus. Toute demande de correctif ou d’ajustement liée au mandat est couverte pendant les 30 jours suivant la mise en ligne.",
          },
        ],
      },

      cta: {
        content:
          "Vous préparez un mandat web? Parlons du cadre et du renfort à prévoir.",
        button: "Parler d’un mandat",
      },

      faq: {
        h2: "FAQ",
        items: [
          {
            question:
              "Qui reste en contact avec mon client pendant le mandat ?",
            answer:
              "Vous gardez la direction du mandat et les échanges avec votre client. Nous réalisons le volet web en coulisses, sous la marque de votre agence. Vous nous transmettez les retours et validations prévus.",
          },
          {
            question:
              "Que se passe-t-il si le périmètre du mandat change après le démarrage ?",
            answer:
              "Le budget et l’échéancier convenus restent en vigueur tant que le périmètre ne change pas. Si une demande le fait évoluer, nous vous présentons son coût et son effet sur l’échéancier avant d’engager le travail supplémentaire. Nous poursuivons après votre accord.",
          },
        ],
      },
    },
    contactPage: {
      PageTitle: "Contact",
      h2: "Faisons connaissance.",
      h3: "Posez-moi vos questions ou réservez une rencontre",
      form: {
        name: "name",
        email: "email (required)",
        website: "website (optional)",
      },
      contactInfo: "Information de Contact ",
      adress: "2861 Rue Ontario Est, Montréal (QC), H2K 1X6  (514) 265-6791",
    },

    privacyPolicy: {
      h1: "Politique de confidentialité",
      lastUpdated: "Dernière mise à jour : 3 décembre 2026",
      sections: [
        {
          h2: "Responsable de la protection des renseignements personnels",
          paragraphs: [
            "Le site diphtong.ca est exploité par diphtong.",
            "Faiza Fehri, fondatrice, est responsable de la protection des renseignements personnels.",
            "Adresse : 2861, rue Ontario Est, Montréal (Québec) H2K 1X6.",
            [
              "Pour toute question ou demande concernant vos renseignements personnels, écrivez à ",
              {
                a: {
                  txt: "faiza.fehri.dev@gmail.com",
                  href: "mailto:faiza.fehri.dev@gmail.com",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Formulaire de contact",
          paragraphs: [
            "Le formulaire de contact recueille votre nom, votre adresse courriel, votre site Web si vous choisissez de le fournir, ainsi que le contenu de votre message.",
            "Ces renseignements servent à répondre à votre demande, à préparer une estimation et à assurer le suivi commercial lié à cette demande. L’accès aux messages reçus est limité à Faiza Fehri.",
            "Merci de ne pas transmettre de renseignements sensibles qui ne sont pas nécessaires à votre demande.",
          ],
        },
        {
          h2: "Prise de rendez-vous avec Calendly",
          paragraphs: [
            "Si vous ouvrez la fenêtre Calendly et prenez rendez-vous, Calendly reçoit les renseignements nécessaires à la réservation, comme votre nom, votre adresse courriel, la date choisie et les réponses que vous fournissez dans le formulaire de réservation. Le widget se charge uniquement après votre clic sur le bouton de prise de rendez-vous.",
            [
              "Les renseignements fournis dans Calendly sont aussi soumis à la ",
              {
                a: {
                  txt: "politique de confidentialité de Calendly",
                  href: "https://calendly.com/legal/privacy-notice",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Statistiques du site avec Vercel Analytics",
          paragraphs: [
            "Le site utilise Vercel Analytics pour comprendre comment il est consulté. Les données peuvent inclure l’heure de la visite, la page consultée, la provenance de la visite, le navigateur, l’appareil et une localisation approximative. Vercel indique que cet outil n’utilise pas de cookies tiers; il génère plutôt une empreinte sous forme de hachage pour une session de visiteur, supprimée après 24 heures.",
            [
              "Pour en savoir plus, consultez la ",
              {
                a: {
                  txt: "documentation de confidentialité de Vercel Analytics",
                  href: "https://vercel.com/docs/analytics/privacy-policy",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Cookies et stockage dans le navigateur",
          paragraphs: [
            "Le site utilise le stockage local du navigateur pour mémoriser la langue choisie et le stockage de session pour conserver temporairement une destination de défilement. Ces fonctions n’utilisent pas de cookies déposés par diphtong.",
            "Calendly peut utiliser des cookies ou le stockage local lorsque sa fenêtre de réservation est ouverte. Ses pratiques et ses options de gestion des cookies sont décrites dans sa politique de confidentialité.",
          ],
        },
        {
          h2: "Fournisseurs de services et traitement hors Québec",
          paragraphs: [
            "Les messages du formulaire sont transmis à l’adresse Gmail de diphtong. Google, Vercel et Calendly peuvent traiter certains renseignements à l’extérieur du Québec, notamment aux États-Unis ou dans d’autres pays, selon leurs services et leurs infrastructures.",
            [
              "Consultez les politiques des fournisseurs : ",
              {
                a: {
                  txt: "politique de confidentialité de Google",
                  href: "https://policies.google.com/privacy",
                },
              },
              "; ",
              {
                a: {
                  txt: "politique de confidentialité de Vercel Analytics",
                  href: "https://vercel.com/docs/analytics/privacy-policy",
                },
              },
              "; et ",
              {
                a: {
                  txt: "politique de confidentialité de Calendly",
                  href: "https://calendly.com/legal/privacy-notice",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Conservation et destruction",
          paragraphs: [
            "Les demandes qui ne donnent pas lieu à un mandat sont conservées pendant 24 mois après le dernier échange, puis supprimées.",
            "Si une demande mène à un mandat, les renseignements associés peuvent être conservés dans le dossier client aussi longtemps que nécessaire pour réaliser le mandat et respecter les obligations légales applicables.",
          ],
        },
        {
          h2: "Mesures de sécurité",
          paragraphs: [
            "L’accès aux demandes reçues est limité à Faiza Fehri. L’authentification à deux facteurs est activée sur les comptes de courriel, d’hébergement et de réservation. Les fournisseurs de services appliquent leurs propres mesures de sécurité à leurs services.",
          ],
        },
        {
          h2: "Vos droits",
          paragraphs: [
            "Vous pouvez demander l’accès aux renseignements personnels détenus à votre sujet ou demander leur rectification. Vous pouvez aussi retirer votre consentement lorsque le traitement repose sur celui-ci, ou demander la suppression de renseignements lorsque les règles applicables le permettent.",
            [
              "Pour exercer ces droits, écrivez à ",
              {
                a: {
                  txt: "faiza.fehri.dev@gmail.com",
                  href: "mailto:faiza.fehri.dev@gmail.com",
                },
              },
              ". Vous pouvez également déposer une plainte auprès de la ",
              {
                a: {
                  txt: "Commission d’accès à l’information du Québec",
                  href: "https://www.cai.gouv.qc.ca/",
                },
              },
              ".",
            ],
          ],
        },
        {
          h2: "Modifications à cette politique",
          paragraphs: [
            "Cette politique peut être mise à jour si les pratiques de diphtong changent. La version la plus récente sera publiée sur le site.",
          ],
        },
      ],
    },

    projectsPage: {
      quickNavigation: {
        title: "Aller à un projet",
        withPleinLaTete: "Collaborations",
        solo: "Projets solo",
      },
      CclProject: {
        h1: "Chambre de commerce de Lotbinière",
        id: "ccl",
        services: [" Plein La Tête x DIPHTOING"],
        subtitle: "Une refonte web développée avec l’équipe de Plein la tête.",
        content1:
          "La Chambre de commerce de Lotbinière rassemble les entreprises de la région. La refonte visait à actualiser sa présence en ligne, à faire connaître les nouvelles entreprises, à mettre en valeur ses membres et à favoriser les mises en relation entre entreprises.",
        content2:
          "Le site présente aussi ses actualités, son blogue, ses événements et ses archives photo. La vitrine est réalisée avec WordPress et Elementor; Yapla prend en charge les adhésions, la gestion des membres, les inscriptions aux événements et les paiements. Plein la tête a pris en charge le design, la rédaction et le SEO.",
        content3: {
          title: "Contribution de Diphtong",
          items: [
            "Intégration des maquettes avec WordPress et Elementor pour l’ensemble du site vitrine.",
            "Mise en place d’une fonctionnalité WordPress pour créer, modifier et supprimer les événements affichés sur le site.",
            "Contribution à certaines fonctionnalités Yapla liées aux membres, aux événements et aux paiements.",
          ],
        },
        technologies: {
          title: "Technologies",
          items: ["WordPress", "Elementor", "Yapla"],
        },
        href: "hhttps://cclotbiniere.com/",
      },
      PltProject: {
        h1: "Plein la tête Collectif",
        id: "plt",
        services: [" Plein La Tête x DIPHTOING "],
        subtitle:
          "Refonte web du site existant de Plein la tête, réalisée avec l’équipe du collectif.",
        content1:
          "Plein la tête est un collectif établi à Lévis qui réunit des expertises en marketing, communication et web.",
        content2:
          "Pour accroître sa visibilité dans la région, le collectif souhaitait présenter les personnes qui le composent, expliquer comment elles mettent leurs expertises en commun et faire connaître les valeurs qui guident leur travail : co-création, confiance et responsabilité partagée. Le site devait aussi faciliter la navigation et la prise de contact.",
        content3: {
          title: "Contribution de Diphtong",
          items: [
            "Développement de la majorité des pages et de quelques sections de la page d’accueil, avec une contribution front-end et back-end.",
            "Mise en place du défilement fluide, d’animations au défilement et de micro-interactions au survol et au clic avec GSAP.",
            "Développement du filtre des réalisations et du formulaire de contact.",
            "Amélioration des performances du site.",
            "Accompagnement et conseils techniques auprès de l’équipe.",
          ],
        },
        technologies: {
          title: "Technologies",
          items: ["SvelteKit", "Sanity CMS", "GSAP"],
        },
        href: "https://pleinlatete.ca/",
      },
      AnalogProject: {
        h1: "Analogizing",
        id: "analogizing",
        subtitle: "Artist Portfolio",
        services: [" web design ", "développement full stack"],
        content: [
          "Analogizing est le portfolio numérique d’un·e ",
          { bold: "artiste pluridisciplinaire basé·e à Montréal. " },
          "Sa pratique englobe l’écriture, la traduction, la photographie, le collage et la sculpture.",
          {
            br: "Nous avons conçu un site web minimaliste offrant ",
          },
          { bold: "une expérience élégante et fluide," },
          " avec des animations douces, aucune distraction visuelle, et une mise en page inspirée des galeries d’art contemporain. ",
          {
            br: "Pour refléter la diversité de la pratique de l’artiste, le site est structuré autour de trois dimensions — 1D pour les œuvres écrites, 2D pour les pièces visuelles et 3D pour les objets sculpturaux — permettant aux visiteurs d’explorer chaque domaine de façon intuitive.",
          },
        ],
        href: "https://www.analogizing.art/home",
      },
      beancesProject: {
        h1: "Béances éditions",
        id: "beances_editions",
        subtitle: "QUEER ZINES EDITIONS",
        services: [" web design ", "développement full stack"],
        content: [
          "Béances Éditions est une maison d’édition montréalaise qui met en lumière ",
          { bold: "des voix lesbo-queer, lesbiennes et trans " },
          "rarement entendues dans le monde francophone. Leur mission : réinvestir l’espace, le plaisir et le temps pour des récits qui inspirent, bousculent et résistent à l’effacement.",
          {
            br: "Nous avons conçu un site web qui fait écho aux ",
          },
          { bold: "esthétiques féministes punk et grunge : " },
          "couleurs vibrantes, visuels inspirés du pochoir et énergie revendicatrice. Le résultat : une plateforme à la fois rebelle et accessible, fidèle à la vision de Béances, où la littérature devient un espace de libération et d’expression collective.",
        ],
        href: "https://www.beanceseditions.com/",
      },
      estherProject: {
        h1: "Esther Lhuillery",
        id: "esther_portfolio",
        subtitle: "video editor",
        span: "portfolio",
        services: [" web design ", "développement full stack"],
        content: [
          "Esther Lhuillery est une monteuse vidéo basée à Montréal, spécialisée dans les bandes-annonces de films. Son travail allie précision et émotion, capturant l’essence de chaque œuvre en quelques minutes seulement. ",
          { br: "Nous avons conçu un " },
          { bold: "site web minimaliste d’une seule page " },
          "qui évoque l’atmosphère d’une salle de cinéma sombre : élégant, et entièrement centré sur l’image en mouvement. ",
          {
            br: "La mise en page met en valeur le travail de montage d’Esther, offrant une expérience de visionnement fluide qui attire le regard sur l’essentiel : les vidéos elles-mêmes.",
          },
        ],
        href: "https://www.estherlhuillery.com/",
      },

      collavoratives: {
        h1: "collaborations",
        id: "collaborations",
        projects: [
          {
            id: 0,
            projectName: "Plein la tête - studio éclaté",
            projectSubtitle: " studio éclaté",
            services: ["Front-End development"],
            projecDescription:
              "Développement Front-End et motion design pour une agence de marketing digital basée à Lévis, Québec.",
            href: "https://pleinlatete.ca/",
          },
          {
            id: 1,
            projectName: "Chambre de commerce de Lotbinière",
            services: ["Intégration de maquette: Wordpress/Elementor"],
            projecDescription:
              "En collaboration avec l’agence Plein la Tête, intégration du design personnalisé du client dans un site WordPress utilisant Elementor, avec des mises en page responsives et une reproduction fidèle de l’UI/UX pour la Chambre de Commerce Lotbinière, Québec.",
            href: "https://cclotbiniere.com/",
          },
        ],
      },
      upcomingProjects: {
        h1: "À venir",
        id: "upcoming",
        projects: [
          "Espace art nature",
          "Christian Maria Brun Del Re Portfolio",
          "Physiothérapie Hélène Morin",
        ],
      },
    },
    footer: {
      privacy: {
        h2: "Politiques de confidentialité",
        href: "/privacypolicy",
      },
      rights: "tous droits réservés 2026",
    },
    navbar: {
      collab: "collboration",

      proj: "projets",
      contact: "contact",
    },
    mobilenav: [
      { txt: "accueil", href: "/home" },
      { txt: "collaboration", href: "/collaboration" },
      { txt: "projets", href: "/projects" },
      { txt: "contact", href: "/contact" },
    ],
  },
};

export type Language = keyof typeof dictionaries;
