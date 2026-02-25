import React from 'react';

export const APP_DATA = {
  navigation: [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Quadras', href: '#quadras' },
    { name: 'Professores', href: '#professores' },
    { name: 'Prime Kids', href: '#kids' },
    { name: 'Experiências', href: '#experiencias' },
    { name: 'Eventos', href: '#eventos' },
    { name: 'Galeria', href: '#galeria' },
  ],
  hero: {
    title: 'O novo padrão de excelência em padel da Serra Catarinense',
    subtitle: '5 quadras internacionais • Ambiente climatizado • Área gourmet • Espaço kids seguro',
    ctaPrimary: 'AGENDAR HORÁRIO AGORA',
    ctaSecondary: 'FALAR NO WHATSAPP',
    videoUrl: 'https://cdn.pixabay.com/video/2023/10/22/186104-877286121_large.mp4', // Placeholder video
    logoUrl: 'https://i.imgur.com/H2JNEqY.png',
  },
  highlights: [
    {
      id: 1,
      title: '5 Quadras Padrão Internacional',
      description: 'Piso de alta performance e medidas oficiais.',
      icon: 'Trophy',
    },
    {
      id: 2,
      title: 'Iluminação LED Premium + Climatização',
      description: 'Conforto térmico e visual em qualquer horário.',
      icon: 'Zap',
    },
    {
      id: 3,
      title: 'Estacionamento Privativo',
      description: 'Segurança e comodidade para seu veículo.',
      icon: 'ShieldCheck',
    },
    {
      id: 4,
      title: 'Área Gourmet & Churrasco',
      description: 'Espaço completo para confraternizações.',
      icon: 'Utensils',
    },
    {
      id: 5,
      title: 'Espaço Kids com Monitoramento 24h',
      description: 'Diversão segura para seus filhos.',
      icon: 'Baby',
    },
    {
      id: 6,
      title: 'Professores Certificados',
      description: 'Treinamento de alto nível pela Confederação Brasileira.',
      icon: 'GraduationCap',
    },
  ],
  courts: [
    {
      id: 'eqi',
      name: 'Quadra EQI/DGI Investimentos',
      description: 'A joia da coroa. Localizada no centro do complexo com visão privilegiada.',
      image: 'https://padelmagazine.fr/wp-content/uploads/2023/10/17385996__B4A1521_Yasmine_Akki_20230910_185440-scaled.jpg',
      specs: ['Piso Mondo STX', 'LED 400W', 'Climatização Central'],
    },
    {
      id: 'ademicon',
      name: 'Quadra Ademicon',
      description: 'Desenvolvida para treinos de alta intensidade e competições oficiais.',
      image: 'https://padelproshop.com/cdn/shop/articles/mejorset-asi-es-la-pista-oficial-de-premier-padel-portada-v2_bdd87362-8fc9-470e-81b2-9378fe809d40.webp?v=1760947419&width=1600',
      specs: ['Vidro Temperado 12mm', 'Iluminação Anti-ofuscante', 'Acústica Tratada'],
    },
    {
      id: 'boticario',
      name: 'Quadra O Boticário',
      description: 'Agilidade e performance. Ideal para jogos rápidos e dinâmicos.',
      image: 'https://i.ytimg.com/vi/rSIvS-Skg28/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAu4RIK7htRAjK7gwzfQC_ATFFlPA',
      specs: ['Piso de Alta Tração', 'Espaço Amplo de Recuo', 'Ventilação Natural'],
    },
    {
      id: 'antidoto',
      name: 'Quadra Antídoto',
      description: 'Onde a técnica encontra o conforto. Perfeita para clínicas e aulas.',
      image: 'https://padelmagazine.fr/wp-content/uploads/2023/10/17385996__B4A1521_Yasmine_Akki_20230910_185440-scaled.jpg',
      specs: ['Câmeras para Análise', 'Sistema de Som Integrado', 'Área de Descanso'],
    },
    {
      id: 'rrtur',
      name: 'Quadra RRTUR',
      description: 'A quadra dos grandes momentos. Integrada à área social.',
      image: 'https://padelproshop.com/cdn/shop/articles/mejorset-asi-es-la-pista-oficial-de-premier-padel-portada-v2_bdd87362-8fc9-470e-81b2-9378fe809d40.webp?v=1760947419&width=1600',
      specs: ['Vista Panorâmica', 'Acesso Direto ao Bar', 'Iluminação de Show'],
    },
  ],

  teachers: [
    {
      name: 'Dorotovio',
      role: 'Professor de Padel',
      bio: 'Especialista em técnica e tática de padel, com foco em alto rendimento e evolução constante.',
      image: 'https://picsum.photos/400/400?random=10',
      whatsapp: '5549999077849',
      wistiaId: 'ayakzwk0y9',
      aspect: '0.5625',
    },
    {
      name: 'Gustavo',
      role: 'Professor de Padel',
      bio: 'Foco no desenvolvimento de atletas de todos os níveis, desde a base até o avançado.',
      image: 'https://picsum.photos/400/400?random=11',
      whatsapp: '5549988141361',
      wistiaId: '0gxhai3ltr',
      aspect: '0.5682819383259912',
    },
  ],
  contact: {
    address: 'Av. Belizário Ramos - Centro, Lages - SC, 88509-101',
    phone: '(49) 99910-7642',
    whatsapp: '5549999107642',
    instagram: 'https://www.instagram.com/primepadellages',
    bookingUrl: 'https://gripo.app/reservar/prime-padel-lages-sc',
    groupUrl: 'https://chat.whatsapp.com/Dcervm3Q9Vh2cDzPGAUSpM?mode=gi_t',
    hours: 'Seg, Ter, Qui, Sex: 06h às 23h | Qua: 03h às 23h | Sáb: 09h às 23h | Dom: 09h às 20h',
  },
  kids: {
    image: 'https://thebandeja.com/wp-content/uploads/2023/03/IMG_7557.jpg'
  }
};
