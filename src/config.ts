// Todo o conteúdo do cliente vive aqui. Para adaptar a outro cliente, edite só este ficheiro.
export type Photo = { alt: string; caption: string; src?: string };

export const config = {
  name: "Barbearia Real",
  slogan: "Corte cuidado, boa conversa e atenção em cada detalhe.",
  description:
    "No coração de Benguela, recebemos cada cliente com calma e cuidamos de cada detalhe. Escolha o seu serviço e marque pelo WhatsApp para ser atendido à hora combinada.",
  city: "Benguela",
  // Número em formato internacional, só dígitos (Angola: 244 + número).
  whatsapp: "244923000000",
  whatsappDefaultMessage: "Olá! Gostaria de marcar um corte na Barbearia Real.",
  whatsappServiceMessage: (service: string) => `Olá! Quero marcar: ${service} (Barbearia Real).`,
  address: "Rua 10 de Fevereiro, Benguela, Angola",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Barbearia+Real+Benguela",
  hours: [
    { days: "Segunda a sexta", time: "08:00 às 19:00" },
    { days: "Sábado", time: "08:00 às 17:00" },
    { days: "Domingo", time: "Fechado" },
  ],
  social: {
    instagram: "https://instagram.com/barbeariareal",
    facebook: "https://facebook.com/barbeariareal",
  },
  currency: "Kz",
  services: [
    { name: "Corte clássico", description: "Tesoura e máquina, lavagem e acabamento à navalha.", price: 3000 },
    { name: "Barba completa", description: "Toalha quente, navalha e óleo para barba.", price: 2500 },
    { name: "Corte e barba", description: "O serviço completo, com tempo para cada detalhe.", price: 5000 },
    { name: "Corte infantil", description: "Para os mais novos, até aos 12 anos.", price: 2000 },
  ],
  team: [
    { name: "Carlos", role: "Mestre barbeiro", bio: "Vinte anos de tesoura. Especialista em cortes clássicos." },
    { name: "Mário", role: "Barbeiro", bio: "Degradês precisos e linhas bem marcadas." },
    { name: "Paulo", role: "Barbeiro", bio: "A navalha mais calma da cidade. Barbas de respeito." },
  ],
  testimonials: [
    { quote: "Entro, sento-me e saio pronto. Não há barbearia mais séria em Benguela.", author: "João M." },
    { quote: "O Carlos já me corta o cabelo há anos. Nunca saí de lá descontente.", author: "Edson K." },
    { quote: "Marquei pelo WhatsApp e fui atendido à hora certa. É assim que deve ser.", author: "Domingos A." },
  ] as { quote: string; author: string }[],
  // Adicione `src` (URL ou ficheiro em /public) a cada foto para substituir o espaço reservado.
  photos: [
    { alt: "Cadeira de barbeiro", caption: "A cadeira" },
    { alt: "Corte clássico finalizado", caption: "Corte clássico" },
    { alt: "Barba feita à navalha", caption: "Barba à navalha" },
    { alt: "Ferramentas do barbeiro", caption: "As ferramentas" },
    { alt: "Degradê", caption: "Degradê" },
    { alt: "Interior da barbearia", caption: "O espaço" },
  ] as Photo[],
  freelancer: { name: "[nome do freelancer]", url: "" },
  ui: {
    nav: { services: "Serviços", gallery: "Galeria", team: "Equipa", contact: "Contacto" },
    skip: "Saltar para o conteúdo",
    bookCta: "Marcar corte",
    servicesCta: "Serviços e preços",
    book: "Marcar",
    servicesTitle: "Serviços e preços",
    servicesKicker: "A carta da casa",
    galleryTitle: "Galeria",
    teamTitle: "A equipa",
    testimonialsTitle: "O que dizem os clientes",
    hoursTitle: "Horário",
    locationTitle: "Onde estamos",
    mapCta: "Ver no mapa",
    whatsappFloat: "Marcar pelo WhatsApp",
    photoPlaceholder: "Foto por adicionar",
    credit: "Site criado por",
  },
  seo: {
    title: "Barbearia Real — Barbearia em Benguela",
    description: "Corte limpo, barba afiada, sem filas. Barbearia de tradição em Benguela. Marque pelo WhatsApp.",
  },
};
