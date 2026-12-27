/**
 * Dados centralizados do portfólio Tchan Studio (@tchan.studio).
 * Edite este arquivo para atualizar marcas, locais, projetos, serviços e links
 * sem precisar alterar o HTML ou o CSS.
 */
window.TCHAN_DATA = {
  contact: {
    name: "Tchan Studio",
    handle: "@tchan.studio",
    tagline: "Registrando o que você não vê!",
    subtitle: "Cobertura de eventos & Design · Agência de mídia social",
    instagram: "https://www.instagram.com/tchan.studio/",
    whatsapp: "https://wa.link/er7qjq"
  },

  marqueeItems: [
    "COBERTURA DE EVENTOS",
    "STORYMAKER AO VIVO",
    "VIDEOMAKER 4K",
    "DESIGN CRIATIVO",
    "MÍDIA SOCIAL",
    "DIREÇÃO DE ARTE",
    "AFTERMOVIES",
    "IDENTIDADE VISUAL"
  ],

  highlights: [
    {
      value: "Ao vivo",
      label: "Storymaker em tempo real",
      detail: "Cobertura ágil para engajar enquanto o evento acontece."
    },
    {
      value: "4K",
      label: "Captação & Aftermovies",
      detail: "Edição dinâmica com direção criativa e ritmo de cinema."
    },
    {
      value: "360°",
      label: "Design & Mídia Social",
      detail: "Identidade visual, criativos de campanha e presença digital."
    }
  ],

  // Substitua aqui pelos nomes reais das marcas e locais enviados pelo cliente
  clientsAndVenues: [
    {
      index: "01",
      name: "Festivais & Shows",
      type: "Local",
      status: "Ativo",
      segment: "Entretenimento ao vivo",
      scope: "Storymaker, Videomaker & Aftermovie"
    },
    {
      index: "02",
      name: "Casas Noturnas & Clubs",
      type: "Local",
      status: "Parceiro",
      segment: "Vida noturna & Cultura",
      scope: "Cobertura semanal & Reels verticais"
    },
    {
      index: "03",
      name: "Gastronomia & Bares",
      type: "Local",
      status: "Ativo",
      segment: "Experiências gastronômicas",
      scope: "Social Media, Fotografia & Design"
    },
    {
      index: "04",
      name: "Marcas & Varejo",
      type: "Marca",
      status: "Ativo",
      segment: "Moda, Lifestyle & Produto",
      scope: "Campanhas visuais & Direção de arte"
    },
    {
      index: "05",
      name: "Eventos Corporativos",
      type: "Marca",
      status: "Parceiro",
      segment: "Negócios & Palestras",
      scope: "Registro institucional & Entregas rápidas"
    },
    {
      index: "06",
      name: "Lançamentos & Ativações",
      type: "Marca",
      status: "Ativo",
      segment: "Branding & Experiência",
      scope: "Key Visual, Cobertura & Social"
    }
  ],

  services: [
    {
      index: "01",
      title: "Storymaker em Tempo Real",
      description:
        "Narrativa vertical ágil, bastidores estratégicos e estética impecável para fazer seu público viver cada segundo do evento pelo celular.",
      tags: ["Cobertura ao vivo", "Stories criativos", "Bastidores", "Entrega express"],
      featured: true,
      icon: "camera"
    },
    {
      index: "02",
      title: "Videomaker & Aftermovies",
      description:
        "Captação cinematográfica, cortes dinâmicos e sound design que transformam a energia do momento em vídeo de alto impacto.",
      tags: ["Aftermovies", "Reels 4K", "Edição rítmica"],
      featured: false,
      icon: "film"
    },
    {
      index: "03",
      title: "Design Criativo & Identidade",
      description:
        "Peças visuais marcantes, key visuals de eventos, carrosséis e identidades que fazem sua marca se destacar no feed.",
      tags: ["Key Visual", "Identidade visual", "Posts & Flyers"],
      featured: false,
      icon: "palette"
    },
    {
      index: "04",
      title: "Mídia Social & Estratégia",
      description:
        "Planejamento editorial, direção estética e consistência criativa para posicionar marcas e eventos com presença memorável.",
      tags: ["Direção criativa", "Calendário editorial", "Campanhas", "Posicionamento"],
      featured: true,
      icon: "sparkles"
    }
  ],

  projects: [
    {
      id: "festival-aftermovie",
      title: "Noite de Festival & Aftermovie",
      category: "eventos",
      categoryLabel: "Eventos & Vídeo",
      client: "Edição Showcase · Eventos",
      year: "2026",
      aspect: "wide",
      image: "assets/work-festival.jpg",
      metrics: "Captação 4K + Reels",
      summary:
        "Direção de câmera e cobertura imersiva capturando luzes, público e bastidores em um aftermovie energético pensado para prolongar o impacto do evento nas redes.",
      deliverables: ["Aftermovie 4K", "Teasers verticais", "Cobertura de palco", "Color grading"]
    },
    {
      id: "storymaker-live",
      title: "Cobertura Storymaker Ao Vivo",
      category: "storymaker",
      categoryLabel: "Storymaker & Vídeo",
      client: "Edição Showcase · Noturno",
      year: "2026",
      aspect: "tall",
      image: "assets/work-storymaker.jpg",
      metrics: "Entrega em tempo real",
      summary:
        "Sequência dinâmica de stories editados na hora durante o evento, destacando atmosfera, detalhes e conexões reais com estética editorial mobile.",
      deliverables: ["Stories em tempo real", "Captação vertical", "Bastidores VIP", "Reels resumo"]
    },
    {
      id: "editorial-design",
      title: "Design Criativo & Key Visual",
      category: "design",
      categoryLabel: "Design Criativo",
      client: "Edição Showcase · Identidade",
      year: "2026",
      aspect: "standard",
      image: "assets/work-design.jpg",
      metrics: "Identidade + Key Visual",
      summary:
        "Sistema visual minimalista e de alto contraste com tipografia editorial, grades arquitetônicas e acentos vibrantes em magenta para campanhas digitais.",
      deliverables: ["Key Visual", "Templates sociais", "Direção gráfica", "Guia de aplicação"]
    },
    {
      id: "campaign-direction",
      title: "Campanha Lifestyle & Social",
      category: "social",
      categoryLabel: "Social Media",
      client: "Edição Showcase · Marca",
      year: "2026",
      aspect: "standard",
      image: "assets/work-campaign.jpg",
      metrics: "Campanha multi-formato",
      summary:
        "Direção de arte e produção audiovisual para posicionamento de marca nas redes, unindo contraste marcante, narrativa limpa e foco em retenção.",
      deliverables: ["Direção de arte", "Reels de campanha", "Carrosséis", "Desdobramentos"]
    },
    {
      id: "brand-system",
      title: "Branding & Presença Visual",
      category: "design",
      categoryLabel: "Design Criativo",
      client: "Edição Showcase · Branding",
      year: "2026",
      aspect: "standard",
      image: "assets/work-branding.jpg",
      metrics: "Sistema completo",
      summary:
        "Construção estética sofisticada em dark mode para embalagens, ativações de marca e pontos de contato digitais com consistência premium.",
      deliverables: ["Conceito visual", "Mockups editoriais", "Ativos digitais", "Direção de foto"]
    }
  ],

  process: [
    {
      step: "01",
      title: "Imersão & Briefing",
      description:
        "Alinhamos objetivo, estética, referências e momentos-chave antes da câmera ligar ou do primeiro layout nascer."
    },
    {
      step: "02",
      title: "Direção & Captação",
      description:
        "Olhar atento aos detalhes invisíveis — luz, enquadramento, ritmo e atmosfera real do seu evento ou marca."
    },
    {
      step: "03",
      title: "Edição & Design",
      description:
        "Acabamento cinematográfico, tipografia limpa e identidade consistente para transformar registros em desejo."
    },
    {
      step: "04",
      title: "Entrega & Alcance",
      description:
        "Arquivos prontos em alta qualidade e agilidade para publicar no tempo certo e multiplicar o engajamento."
    }
  ],

  creators: [
    {
      handle: "@oisouabeaa",
      name: "Beatriz",
      role: "Direção Criativa · Design · Storymaker",
      bio: "Estética, design de impacto e narrativa em tempo real para dar identidade a cada marca e evento.",
      instagram: "https://www.instagram.com/oisouabeaa/"
    },
    {
      handle: "@paulin.mov",
      name: "Paulo",
      role: "Videomaker · Captação · Edição",
      bio: "Movimento, ritmo de cinema e olhar técnico para registrar o que acontece além do óbvio.",
      instagram: "https://www.instagram.com/paulin.mov/"
    }
  ]
};
