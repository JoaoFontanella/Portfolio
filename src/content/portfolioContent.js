export const portfolioContent = {
  "pt-BR": {
    navbar: {
      links: {
        home: "Início",
        about: "Sobre",
        skills: "Skills",
        certificates: "Certificados",
        projects: "Projetos",
        contact: "Contato",
        experience: "Experiência",
      },
      languageLabel: "Idioma",
      languageOptions: {
        ptBR: "PT-BR",
        enUS: "EN-US",
      },
      themeToggle: {
        light: "Ativar modo claro",
        dark: "Ativar modo escuro",
        lightTitle: "Modo claro",
        darkTitle: "Modo escuro",
      },
      menuLabel: "Abrir menu de navegação",
      ariaLabel: "Navegação principal",
    },
    hero: {
      eyebrow: "Portfólio / Desenvolvimento",
      title: "João Fontanella",
      subtitle: "Desenvolvedor de software",
      description:
        "Experiência acadêmica desenvolvendo com React, integração de APIs e bancos de dados relacionais como PostgreSQL e MySQL.",
      primaryAction: "Ver projetos",
      secondaryAction: "Experiência",
    },
    about: {
      eyebrow: "Sobre",
      title: "Sobre mim",
      paragraphs: [
        "Sou estudante de Engenharia de Software na UNISATC e desenvolvedor em início de carreira. Tenho experiência com JavaScript, React, Node.js, HTML e CSS, além de trabalhar com APIs REST e integração com bancos de dados como PostgreSQL e MySQL.",
        "Ao longo dos meus projetos acadêmicos e pessoais, venho desenvolvendo aplicações completas com foco em boas práticas de código, interfaces responsivas e organização de arquitetura. Também possuo experiência com ferramentas como Git, GitHub, Docker e plataformas de deploy como Vercel, Railway e Render.",
        "Além do desenvolvimento das aplicações, possuo vivência prática com infraestrutura web. Tenho experiência na configuração e gerenciamento de servidores VPS na Oracle, administração de domínios pela Hostinger e gestão de apontamentos DNS utilizando a Cloudflare, criando ambientes estáveis para hospedar meus projetos e ferramentas de automação, como o n8n.",
        "Atualmente busco minha primeira oportunidade profissional como desenvolvedor, onde eu possa evoluir tecnicamente, contribuir em projetos reais e crescer em um ambiente colaborativo."
      ],
    },
    skills: {
      eyebrow: "Stack",
      title: "Tecnologias",
    },
    projects: {
      eyebrow: "Portfólio",
      title: "Projetos",
      privateRepo: "Repositório privado",
      publicRepo: "Repositório público",
      team: "Em equipe",
      solo: "Individual",
      code: "Código",
      deploy: "Deploy",
      moreInfo: "Ver descrição completa",
      close: "Fechar",
      items: [
        {
          name: "Infraestrutura e Automações",
          desc: "Gerenciamento de VPS com Easypanel e Docker, além do desenvolvimento de automações no n8n integradas a APIs e agentes de IA, com domínio próprio.",
          fullDesc: "Infraestrutura self-hosted provisionada em uma VPS da Oracle Cloud, utilizando Easypanel e Docker para orquestração de contêineres. O gerenciamento de rede conta com domínio registrado na Hostinger e zonas de DNS configuradas via Cloudflare. A infraestrutura hospeda o n8n para fluxos de automação avançados, integrando a API do Gmail a Agentes de Inteligência Artificial (OpenAI) capazes de processar e categorizar dados de forma autônoma e com baixo custo operacional.",
          tech: ["n8n", "Docker", "OpenAI", "Linux", "Hostinger", "Cloudflare", "Oracle Cloud"],
          github: null,
          deploy: "https://n8n.fontanella.online/",
          deployLabel: "Minha N8N",
          hideDeployIcon: true,
          category: "Infraestrutura",
          team: false,
          repoPrivate: true,
        },
        {
          name: "D'Oliva E-commerce",
          desc: "Plataforma de e-commerce desenvolvida em equipe para venda de cosméticos, com autenticação de usuários, catálogo de produtos e chatbot com IA.",
          tech: ["React", "PHP", "PostgreSQL", "Figma", "Git"],
          github: "#projects",
          deploy: null,
          team: true,
          repoPrivate: true,
        },
        {
          name: "VagasDev",
          desc: "Site pessoal de vagas em constante evolução, criado para reunir oportunidades de tecnologia em uma experiência simples, rápida e responsiva.",
          tech: ["React", "Node.js", "Supabase", "Vercel", "Render", "Git"],
          github: "https://github.com/JoaoFontanella/VagasDev",
          deploy: "https://vagasdev.vercel.app",
          team: false,
          repoPrivate: false,
        },
        {
          name: "Projeto Banco de Dados II",
          desc: "Projeto acadêmico de modelagem e consultas SQL em banco de dados relacional, com um pequeno CRUD em Python para realização de operações básicas.",
          tech: ["Python", "PostgreSQL", "Git"],
          github: "https://github.com/JoaoFontanella/ABP_Banco_de_dados_II",
          deploy: null,
          team: false,
          repoPrivate: false,
        },
        {
          name: "Portfólio",
          desc: "Aplicação web desenvolvida em React para apresentação profissional de projetos, habilidades e contatos. Atualmente um dos únicos projetos com deploy, hospedado no Vercel.",
          tech: ["React", "Vercel", "Git"],
          github: "https://github.com/JoaoFontanella/Portfolio",
          deploy: "https://fontanella-portfolio.vercel.app",
          team: false,
          repoPrivate: false,
        },
        {
          name: "ContaComigo",
          desc: "Aplicação mobile desenvolvida em equipe com foco em organização financeira pessoal, permitindo o controle de contas, despesas e gestão de informações do usuário de forma prática e intuitiva.",
          tech: ["React", "Git"],
          github: "https://github.com/weslainesantana/ContaComigo",
          deploy: null,
          team: true,
          repoPrivate: false,
        },
      ],
    },
    contact: {
      eyebrow: "Contato",
      title: "Entre em contato",
      description:
        "Estou em busca da minha primeira oportunidade como desenvolvedor. O caminho mais rápido até mim é por e-mail ou WhatsApp.",
      email: "joaofontanella31@gmail.com",
      whatsapp: "+55 (48) 99806-8177",
      whatsappUrl: "https://wa.me/5548998068177",
    },
    experience: {
      eyebrow: "Trajetória",
      title: "Experiência",
      description:
        "Atuação técnica e formação que sustentam a base do meu desenvolvimento profissional.",
      groups: [
        {
          id: "work",
          title: "Atuação profissional",
          items: [
            {
              org: "CodeForm",
              title: "Estagiário de TI e Desenvolvimento",
              status: "Atual",
              description:
                "A CodeForm é uma startup que nasceu dentro de uma empresa. Atuo no desenvolvimento do software próprio da CodeForm, hoje usado por essa empresa e com planos de expansão conforme o produto amadurece. Também presto serviços de TI no dia a dia da empresa, em uma equipe de três pessoas.",
            },
            {
              org: "Única Computadores",
              title: "Assistente Técnico",
              meter: { done: 4, current: 0, total: 4, label: "4+ anos" },
              description:
                "Montagem, manutenção e configuração de computadores e notebooks, com atendimento remoto e presencial a clientes. Diagnóstico e resolução de problemas em sistemas Windows, redes e uso de ferramentas especializadas para análise, reparo e otimização de sistemas.",
            },
          ],
        },
        {
          id: "education",
          title: "Formação",
          items: [
            {
              org: "UniSATC",
              title: "Engenharia de Software",
              status: "Em andamento, última fase",
              meter: { done: 7, current: 1, total: 8, label: "8ª de 8 fases" },
              description:
                "Graduação com foco em desenvolvimento de software, banco de dados, arquitetura de sistemas, APIs e práticas modernas de engenharia de software.",
            },
            {
              org: "CEDUP",
              title: "Técnico em Informática integrado ao Ensino Médio",
              status: "Concluído",
              meter: { done: 4, current: 0, total: 4, label: "4 anos" },
              description:
                "Formação técnica com foco em suporte técnico, manutenção de computadores, lógica de programação e fundamentos de desenvolvimento de sistemas.",
            },
          ],
        },
      ],
      certificatesTitle: "Certificados",
      certificatesEyebrow: "Destaque",
      certificatesDescription: "Formações que comprovam minha base técnica e meu compromisso com o desenvolvimento profissional.",
      certificates: [
        {
          title: "Desenvolvedor de Software",
          institution: "Unisatc",
          hours: "480h",
          year: "2025",
          link: "https://drive.google.com/file/d/1DnOEjjNnuEuG7cj9yvUa1tQfIlUKepfT/view?usp=sharing",
        },
        {
          title: "Analista em Requisitos de Software",
          institution: "Unisatc",
          hours: "400h",
          year: "2025",
          link: "https://drive.google.com/file/d/1s0IwtsY5BD2wc_ZjMcjfslZ8CJq-p0Hd/view?usp=sharing",
        },
        {
          title: "Arquiteto de Software",
          institution: "Unisatc",
          hours: "420h",
          year: "2026",
          link: "https://drive.google.com/file/d/1VRxNY8llxkccCWB8K82dQx12pdlDeNCS/view?usp=sharing",
        },
        {
          title: "Arquiteto de Testes de Software",
          institution: "Unisatc",
          hours: "360h",
          year: "2026",
          link: "https://drive.google.com/file/d/1N0JFNA1XwOMHoxavYV2aJ9x_TCwlLhMh/view?usp=sharing",
        },
      ],
      certificateLink: "Ver certificado",
    },
    footer: {
      brandDescription:
        "Desenvolvedor de software com foco em soluções bem estruturadas, experiências responsivas e projetos com boa arquitetura.",
      mapLabel: "Navegação",
      contactLabel: "Contato",
      emailLabel: "E-mail",
      bottomRights: "© 2026 João Fontanella. Todos os direitos reservados.",
      backToTop: "Voltar ao topo",
    },
  },
  "en-US": {
    navbar: {
      links: {
        home: "Home",
        about: "About",
        skills: "Skills",
        certificates: "Certificates",
        projects: "Projects",
        contact: "Contact",
        experience: "Experience",
      },
      languageLabel: "Language",
      languageOptions: {
        ptBR: "PT-BR",
        enUS: "EN-US",
      },
      themeToggle: {
        light: "Enable light mode",
        dark: "Enable dark mode",
        lightTitle: "Light mode",
        darkTitle: "Dark mode",
      },
      menuLabel: "Open navigation menu",
      ariaLabel: "Main navigation",
    },
    hero: {
      eyebrow: "Portfolio / Software development",
      title: "João Fontanella",
      subtitle: "Software developer",
      description:
        "I have academic experience building systems with React, API integrations, and relational databases such as PostgreSQL and MySQL.",
      primaryAction: "View projects",
      secondaryAction: "Experience",
    },
    about: {
      eyebrow: "About",
      title: "About me",
      paragraphs: [
        "I am a Software Engineering student at UNISATC and a developer early in my career. I have experience with JavaScript, React, Node.js, HTML and CSS, as well as working with REST APIs and integrating databases such as PostgreSQL and MySQL.",
        "Across my academic and personal projects, I have been building complete applications with a focus on code quality, responsive interfaces, and solid architecture. I also have experience with tools such as Git, GitHub, Docker, and deployment platforms like Vercel, Railway, and Render.",
        "I am currently looking for my first professional opportunity as a developer, where I can grow technically, contribute to real projects, and evolve in a collaborative environment.",
      ],
    },
    skills: {
      eyebrow: "Stack",
      title: "Technologies",
    },
    projects: {
      eyebrow: "Portfolio",
      title: "Projects",
      privateRepo: "Private repository",
      publicRepo: "Public repository",
      team: "Team project",
      solo: "Individual",
      code: "Code",
      deploy: "Deploy",
      moreInfo: "View full description",
      close: "Close",
      items: [
        {
          name: "Infrastructure and AI Automations",
          desc: "VPS management with Easypanel and Docker, plus n8n automations integrated with APIs and AI agents on a custom domain.",
          fullDesc: "Self-hosted infrastructure provisioned on an Oracle Cloud VPS, using Easypanel and Docker for container orchestration. Network management includes a domain registered with Hostinger and DNS zones configured through Cloudflare. The infrastructure hosts n8n for advanced automation workflows, integrating the Gmail API with Artificial Intelligence agents (OpenAI) capable of processing and categorizing data autonomously at a low operational cost.",
          tech: ["n8n", "Docker", "OpenAI", "Linux", "Hostinger", "Cloudflare", "Oracle Cloud"],
          github: null,
          deploy: "https://n8n.fontanella.online/",
          deployLabel: "My n8n",
          hideDeployIcon: true,
          category: "Infrastructure",
          team: false,
          repoPrivate: true,
        },
        {
          name: "D'Oliva E-commerce",
          desc: "Team-built e-commerce platform for cosmetic sales, with user authentication, product catalog, and an AI chatbot.",
          tech: ["React", "PHP", "PostgreSQL", "Figma", "Git"],
          github: "#projects",
          deploy: null,
          team: true,
          repoPrivate: true,
        },
        {
          name: "VagasDev",
          desc: "Personal job board in continuous development, created to gather technology opportunities in a simple, fast, and responsive experience.",
          tech: ["React", "Node.js", "Supabase", "Vercel", "Render", "Git"],
          github: "https://github.com/JoaoFontanella/VagasDev",
          deploy: "https://vagasdev.vercel.app",
          team: false,
          repoPrivate: false,
        },
        {
          name: "Database Project II",
          desc: "Academic project for relational database modeling and SQL queries, with a small Python CRUD for basic operations.",
          tech: ["Python", "PostgreSQL", "Git"],
          github: "https://github.com/JoaoFontanella/ABP_Banco_de_dados_II",
          deploy: null,
          team: false,
          repoPrivate: false,
        },
        {
          name: "Portfolio",
          desc: "Web application built with React to present professional projects, skills, and contact information. It is currently one of the few projects with a deployed version, hosted on Vercel.",
          tech: ["React", "Vercel", "Git"],
          github: "https://github.com/JoaoFontanella/Portfolio",
          deploy: "https://fontanella-portfolio.vercel.app",
          team: false,
          repoPrivate: false,
        },
        {
          name: "ContaComigo",
          desc: "Team-built mobile app focused on personal finance organization, allowing practical and intuitive control of bills, expenses, and user information.",
          tech: ["React", "Git"],
          github: "https://github.com/weslainesantana/ContaComigo",
          deploy: null,
          team: true,
          repoPrivate: false,
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in touch",
      description:
        "I'm looking for my first opportunity as a developer. The fastest way to reach me is by email or WhatsApp.",
      email: "joaofontanella31@gmail.com",
      whatsapp: "+55 (48) 99806-8177",
      whatsappUrl: "https://wa.me/5548998068177",
    },
    experience: {
      eyebrow: "Background",
      title: "Experience",
      description:
        "Technical work and education that support the foundation of my professional growth.",
      groups: [
        {
          id: "work",
          title: "Work experience",
          items: [
            {
              org: "CodeForm",
              title: "IT and Development Intern",
              status: "Current",
              description:
                "CodeForm is a startup that was born inside an established company. I work on the development of CodeForm's own software, currently used by that company, with plans to expand as the product matures. I also provide day-to-day IT services there as part of a three-person team.",
            },
            {
              org: "Única Computadores",
              title: "Technical Assistant",
              meter: { done: 4, current: 0, total: 4, label: "4+ years" },
              description:
                "Assembly, maintenance, and configuration of computers and notebooks, with remote and on-site customer support. Diagnosis and resolution of Windows issues, networking, and specialized tools for system analysis, repair, and optimization.",
            },
          ],
        },
        {
          id: "education",
          title: "Education",
          items: [
            {
              org: "UniSATC",
              title: "Software Engineering",
              status: "In progress, final semester",
              meter: { done: 7, current: 1, total: 8, label: "8th of 8 semesters" },
              description:
                "Undergraduate degree focused on software development, databases, system architecture, APIs, and modern software engineering practices.",
            },
            {
              org: "CEDUP",
              title: "Computer Technician integrated with High School",
              status: "Completed",
              meter: { done: 4, current: 0, total: 4, label: "4 years" },
              description:
                "Technical program focused on technical support, computer maintenance, programming logic, and software development fundamentals.",
            },
          ],
        },
      ],
      certificatesTitle: "Certificates",
      certificatesEyebrow: "highlight",
      certificatesDescription: "Certifications that showcase my technical foundation and commitment to professional growth.",
      certificates: [
        {
          title: "Software Developer",
          institution: "Unisatc",
          hours: "480h",
          year: "2025",
          link: "https://drive.google.com/file/d/1DnOEjjNnuEuG7cj9yvUa1tQfIlUKepfT/view?usp=sharing",
        },
        {
          title: "Software Requirements Analyst",
          institution: "Unisatc",
          hours: "400h",
          year: "2025",
          link: "https://drive.google.com/file/d/1s0IwtsY5BD2wc_ZjMcjfslZ8CJq-p0Hd/view?usp=sharing",
        },
        {
          title: "Software Architect",
          institution: "Unisatc",
          hours: "420h",
          year: "2026",
          link: "https://drive.google.com/file/d/1VRxNY8llxkccCWB8K82dQx12pdlDeNCS/view?usp=sharing",
        },
        {
          title: "Software Test Architect",
          institution: "Unisatc",
          hours: "360h",
          year: "2026",
          link: "https://drive.google.com/file/d/1N0JFNA1XwOMHoxavYV2aJ9x_TCwlLhMh/view?usp=sharing",
        },
      ],
      certificateLink: "View certificate",
    },
    footer: {
      brandDescription:
        "Software developer focused on well-structured solutions, responsive experiences, and projects with strong architecture.",
      mapLabel: "Navigation",
      contactLabel: "Contact",
      emailLabel: "Email",
      bottomRights: "© 2026 João Fontanella. All rights reserved.",
      backToTop: "Back to top",
    },
  },
};

export function getLocaleContent(locale) {
  return portfolioContent[locale] ?? portfolioContent["pt-BR"];
}