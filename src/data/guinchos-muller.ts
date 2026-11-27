const WHATSAPP_MESSAGE =
  "Olá! Encontrei a Guinchos Müller pelo site e gostaria de consultar um atendimento.";

export const COMPANY = {
  name: "Guinchos Müller",
  phoneDisplay: "(47) 99648-2648",
  phoneHref: "tel:+5547996482648",
  whatsappHref: `https://wa.me/5547996482648?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  instagramUrl: "https://www.instagram.com/mullerguinchos/",
  address: "R. Johann Ohf, 3100 - Velha Central, Blumenau - SC, 89046-116",
  addressShort: "R. Johann Ohf, 3100 • Velha Central, Blumenau - SC • 89046-116",
  region: "Blumenau - SC",
  rating: "5,0",
  reviewCount: 3,
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=R.+Johann+Ohf%2C+3100%2C+Velha+Central%2C+Blumenau+-+SC%2C+89046-116",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Guinchos+M%C3%BCller%2C+R.+Johann+Ohf%2C+3100%2C+Blumenau+-+SC",
} as const;

export const NAV_ITEMS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Como pedir", href: "#como-pedir" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Contato", href: "#contato" },
] as const;

export const HERO_SERVICES = [
  {
    id: "guincho",
    title: "Serviço de guincho",
    description: "Consulte a equipe para solicitar a remoção de um veículo.",
    icon: "truck" as const,
  },
  {
    id: "transporte",
    title: "Transporte de veículos",
    description: "Informe o veículo, a origem e o destino para consultar o atendimento.",
    icon: "carFront" as const,
  },
  {
    id: "blumenau",
    title: "Em Blumenau - SC",
    description: "Base no bairro Velha Central. Consulte a disponibilidade com a equipe.",
    icon: "mapPin" as const,
  },
] as const;

export const REVIEWS = [
  {
    author: "Marcelo Fernando Dellagnolo",
    text: "Se você precisa de um lugar sério e profissional para cuidar do seu carro, esse é o lugar. Fui indicado devido a um problema elétrico no meu veículo e me surpreendi com o atendimento e o serviço. Muito obrigado ao Sr José pelo seu excelente trabalho.",
  },
  {
    author: "Wermerson Samuel",
    text: "Muito bom trabalho.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Como solicito um guincho?",
    answer:
      "Chame a Müller pelo WhatsApp e conte onde o veículo está, o que você precisa e para onde ele deve ser levado.",
  },
  {
    question: "Como consulto o valor do transporte?",
    answer:
      "Envie os detalhes do veículo, o local de saída e o destino. A equipe poderá orientar você sobre o atendimento.",
  },
  {
    question: "Quais informações devo enviar?",
    answer:
      "Informe sua localização, o destino e os dados do veículo. Se puder, envie também uma breve descrição do que precisa.",
  },
  {
    question: "Como funciona o transporte do veículo?",
    answer:
      "O atendimento depende do veículo, do trajeto e da disponibilidade. Fale com a Müller para confirmar os detalhes.",
  },
  {
    question: "Onde fica a Guinchos Müller?",
    answer: "Na R. Johann Ohf, 3100, no bairro Velha Central, em Blumenau - SC.",
  },
] as const;
