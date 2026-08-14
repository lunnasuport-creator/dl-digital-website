import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "pt" | "es";
export const LANGS: Lang[] = ["en", "pt", "es"];
const STORAGE_KEY = "dl-digital-lang";

type Dict = typeof en;

const en = {
  htmlLang: "en",
  nav: {
    home: "Home",
    services: "Services",
    how: "How It Works",
    portfolio: "Portfolio",
    contact: "Contact",
    menu: "Menu",
    language: "Language",
  },
  cta: "Request a Free Analysis",
  tagline: "Strategy • Creativity • Results",
  hero: {
    eyebrow: "Boutique digital agency for local businesses",
    title: "Your business is professional. Your online presence should be too.",
    text: "We create websites and digital solutions that help small businesses communicate more trust, professionalism and credibility online.",
    secondary: "Explore Our Services",
    imageAlt: "Laptop and smartphone showing a modern responsive business website",
  },
  services: {
    title: "Digital solutions for your business",
    subtitle:
      "Everything a small business needs to look established, credible and easy to choose.",
    items: [
      {
        name: "Website Creation",
        text: "Professional, modern and responsive websites designed to strengthen the business's online presence and convert visitors into customers.",
      },
      {
        name: "Website Redesign",
        text: "Modernization of outdated websites to create a cleaner, faster and more professional experience.",
      },
      {
        name: "Google Business Presence",
        text: "Support with digital presence and optimization so customers can find and trust the business more easily.",
      },
      {
        name: "Branding & Digital Identity",
        text: "Visual consistency and professional presentation across the business's digital channels.",
      },
      {
        name: "Digital Content",
        text: "Visual and strategic content created to strengthen the brand's online presence.",
      },
    ],
  },
  how: {
    title: "How It Works",
    subtitle: "A short, simple process — from first message to a clear recommendation.",
    steps: [
      {
        name: "Tell us about your business",
        text: "The visitor fills out a short form explaining what they need.",
      },
      {
        name: "We analyze your needs",
        text: "DL Digital reviews the business and identifies the most appropriate digital solution.",
      },
      {
        name: "We contact you",
        text: "The customer receives a personalized response by email with the next steps.",
      },
    ],
    note: "No commitment and no unexpected phone calls. The first contact is made by email.",
  },
  portfolio: {
    title: "Projects",
    subtitle: "Selected work built for real businesses.",
    view: "View Project",
    items: [
      {
        name: "Lopes Clean Services",
        meta: "Professional cleaning • United States",
        text: "Digital presence development for a professional cleaning company in the United States, including a responsive website, service structure, visual identity and customer contact experience.",
      },
    ],
  },
  lead: {
    title: "Let's improve your online presence",
    text: "Tell us a little about your business. The initial analysis is free and only takes a few minutes.",
    name: "Name",
    email: "Email",
    business: "Business Name",
    businessType: "What type of business do you have?",
    businessTypes: [
      "Cleaning",
      "Construction",
      "Landscaping",
      "Beauty",
      "Restaurant",
      "Handyman",
      "Professional Services",
      "Other",
    ],
    service: "What service are you looking for?",
    serviceHint: "Select one or more options.",
    services: [
      "New website",
      "Improve current website",
      "Google presence",
      "Branding / visual identity",
      "Digital content",
      "Not sure yet",
    ],
    hasSite: "Do you already have a website?",
    yes: "Yes",
    no: "No",
    siteUrl: "What is your website address?",
    message: "Tell us briefly what you would like to create or improve",
    submit: "SEND MY REQUEST",
    sending: "Sending…",
    privacy: "Your information will only be used to respond to your request.",
    select: "Select an option",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      business: "Please enter your business name.",
      businessType: "Please select your type of business.",
      service: "Please select at least one service.",
      hasSite: "Please let us know if you have a website.",
      siteUrl: "Please enter a valid website address.",
      message: "Please tell us briefly what you need.",
      generic: "Something went wrong. Please try again.",
    },
    successTitle: "Request received!",
    successText:
      "Thank you for contacting DL Digital. We will review your information and reply to the email address you provided.",
  },
  whatsapp: {
    cta: "Chat on WhatsApp",
    floating: "Chat with DL Digital",
    contactPrompt: "Prefer to chat? Contact us on WhatsApp.",
    footer: "WhatsApp",
    message:
      "Hello! I found DL Digital through the website and I'd like to know more about your digital services.",
  },
  final: {
    title: "Your business already does great work. Let's make your online presence show it.",
  },

  footer: {
    rights: "© 2026 DL Digital. All rights reserved.",
    contact: "Contact",
  },
  meta: {
    title: "DL Digital — Websites & Digital Presence for Small Businesses",
    description:
      "DL Digital builds professional websites, redesigns, branding and digital presence for small businesses in the United States. Request a free analysis.",
  },
};

const pt: Dict = {
  htmlLang: "pt",
  nav: {
    home: "Início",
    services: "Serviços",
    how: "Como funciona",
    portfolio: "Projetos",
    contact: "Contato",
    menu: "Menu",
    language: "Idioma",
  },
  cta: "Solicitar análise gratuita",
  tagline: "Estratégia • Criatividade • Resultados",
  hero: {
    eyebrow: "Agência digital boutique para negócios locais",
    title: "Seu negócio é profissional. Sua presença digital também deveria ser.",
    text: "Criamos sites e soluções digitais que ajudam pequenos negócios a transmitir mais confiança, profissionalismo e credibilidade online.",
    secondary: "Conhecer nossos serviços",
    imageAlt: "Notebook e smartphone exibindo um site profissional e responsivo",
  },
  services: {
    title: "Soluções digitais para o seu negócio",
    subtitle:
      "Tudo o que um pequeno negócio precisa para parecer sólido, confiável e fácil de escolher.",
    items: [
      {
        name: "Criação de Sites",
        text: "Sites profissionais, modernos e responsivos criados para fortalecer a presença digital da empresa e transformar visitantes em potenciais clientes.",
      },
      {
        name: "Redesign de Sites",
        text: "Modernização de sites desatualizados para criar uma experiência mais limpa, rápida e profissional.",
      },
      {
        name: "Presença no Google",
        text: "Suporte para melhorar a presença digital e ajudar clientes a encontrar e confiar no negócio com mais facilidade.",
      },
      {
        name: "Branding & Identidade Digital",
        text: "Consistência visual e apresentação profissional nos canais digitais da empresa.",
      },
      {
        name: "Conteúdo Digital",
        text: "Conteúdo visual e estratégico criado para fortalecer a presença da marca online.",
      },
    ],
  },
  how: {
    title: "Como funciona",
    subtitle: "Um processo simples e curto — da primeira mensagem a uma recomendação clara.",
    steps: [
      {
        name: "Conte sobre seu negócio",
        text: "O visitante preenche um formulário curto explicando o que precisa.",
      },
      {
        name: "Analisamos sua necessidade",
        text: "A DL Digital analisa o negócio e identifica a solução digital mais adequada.",
      },
      {
        name: "Entramos em contato",
        text: "O cliente recebe uma resposta personalizada por e-mail com os próximos passos.",
      },
    ],
    note: "Sem compromisso e sem ligações inesperadas. Todo o primeiro contato é feito por e-mail.",
  },
  portfolio: {
    title: "Projetos",
    subtitle: "Trabalhos selecionados, criados para negócios reais.",
    view: "Ver projeto",
    items: [
      {
        name: "Lopes Clean Services",
        meta: "Limpeza profissional • Estados Unidos",
        text: "Desenvolvimento de presença digital para uma empresa de limpeza profissional nos Estados Unidos, incluindo website responsivo, estrutura de serviços, identidade visual e experiência de contato com clientes.",
      },
    ],
  },
  lead: {
    title: "Vamos melhorar sua presença digital?",
    text: "Conte um pouco sobre seu negócio. A análise inicial é gratuita e leva apenas alguns minutos.",
    name: "Nome",
    email: "E-mail",
    business: "Nome da empresa",
    businessType: "Qual é o seu tipo de negócio?",
    businessTypes: [
      "Limpeza",
      "Construção",
      "Paisagismo",
      "Beleza",
      "Restaurante",
      "Serviços de manutenção",
      "Serviços profissionais",
      "Outro",
    ],
    service: "Qual serviço você procura?",
    serviceHint: "Selecione uma ou mais opções.",
    services: [
      "Site novo",
      "Melhorar site atual",
      "Presença no Google",
      "Branding / identidade visual",
      "Conteúdo digital",
      "Ainda não sei",
    ],
    hasSite: "Você já possui um site?",
    yes: "Sim",
    no: "Não",
    siteUrl: "Qual é o endereço do seu site?",
    message: "Conte brevemente o que você gostaria de criar ou melhorar",
    submit: "ENVIAR MINHA SOLICITAÇÃO",
    sending: "Enviando…",
    privacy: "Suas informações serão utilizadas apenas para responder à sua solicitação.",
    select: "Selecione uma opção",
    errors: {
      name: "Por favor, informe seu nome.",
      email: "Por favor, informe um e-mail válido.",
      business: "Por favor, informe o nome da empresa.",
      businessType: "Por favor, selecione o tipo de negócio.",
      service: "Por favor, selecione pelo menos um serviço.",
      hasSite: "Por favor, informe se você já possui um site.",
      siteUrl: "Por favor, informe um endereço de site válido.",
      message: "Conte brevemente o que você precisa.",
      generic: "Algo deu errado. Por favor, tente novamente.",
    },
    successTitle: "Solicitação recebida!",
    successText:
      "Obrigada por entrar em contato com a DL Digital. Vamos analisar suas informações e responder pelo e-mail informado.",
  },
  whatsapp: {
    cta: "Falar pelo WhatsApp",
    floating: "Fale com a DL Digital",
    contactPrompt: "Prefere conversar? Fale conosco pelo WhatsApp.",
    footer: "WhatsApp",
    message:
      "Olá! Encontrei a DL Digital pelo site e gostaria de saber mais sobre os serviços digitais.",
  },
  final: {
    title: "Seu negócio já faz um ótimo trabalho. Vamos fazer sua presença digital mostrar isso.",
  },

  footer: {
    rights: "© 2026 DL Digital. Todos os direitos reservados.",
    contact: "Contato",
  },
  meta: {
    title: "DL Digital — Sites e presença digital para pequenos negócios",
    description:
      "A DL Digital cria sites profissionais, redesign, branding e presença digital para pequenos negócios. Solicite uma análise gratuita.",
  },
};

const es: Dict = {
  htmlLang: "es",
  nav: {
    home: "Inicio",
    services: "Servicios",
    how: "Cómo funciona",
    portfolio: "Proyectos",
    contact: "Contacto",
    menu: "Menú",
    language: "Idioma",
  },
  cta: "Solicitar análisis gratuito",
  tagline: "Estrategia • Creatividad • Resultados",
  hero: {
    eyebrow: "Agencia digital boutique para negocios locales",
    title: "Tu negocio es profesional. Tu presencia digital también debería serlo.",
    text: "Creamos sitios web y soluciones digitales que ayudan a pequeñas empresas a transmitir más confianza, profesionalismo y credibilidad online.",
    secondary: "Conocer nuestros servicios",
    imageAlt: "Portátil y teléfono mostrando un sitio web profesional y responsivo",
  },
  services: {
    title: "Soluciones digitales para tu negocio",
    subtitle:
      "Todo lo que un pequeño negocio necesita para verse sólido, confiable y fácil de elegir.",
    items: [
      {
        name: "Creación de Sitios Web",
        text: "Sitios web profesionales, modernos y responsivos creados para fortalecer la presencia digital del negocio y convertir visitantes en potenciales clientes.",
      },
      {
        name: "Rediseño de Sitios Web",
        text: "Modernización de sitios web desactualizados para crear una experiencia más limpia, rápida y profesional.",
      },
      {
        name: "Presencia en Google",
        text: "Soporte para mejorar la presencia digital y ayudar a los clientes a encontrar y confiar en el negocio con mayor facilidad.",
      },
      {
        name: "Branding e Identidad Digital",
        text: "Consistencia visual y presentación profesional en los canales digitales del negocio.",
      },
      {
        name: "Contenido Digital",
        text: "Contenido visual y estratégico creado para fortalecer la presencia de la marca online.",
      },
    ],
  },
  how: {
    title: "Cómo funciona",
    subtitle: "Un proceso corto y simple — del primer mensaje a una recomendación clara.",
    steps: [
      {
        name: "Cuéntanos sobre tu negocio",
        text: "El visitante completa un formulario corto explicando lo que necesita.",
      },
      {
        name: "Analizamos tu necesidad",
        text: "DL Digital revisa el negocio e identifica la solución digital más adecuada.",
      },
      {
        name: "Nos ponemos en contacto",
        text: "El cliente recibe una respuesta personalizada por correo con los próximos pasos.",
      },
    ],
    note: "Sin compromiso y sin llamadas inesperadas. El primer contacto se realiza por correo electrónico.",
  },
  portfolio: {
    title: "Proyectos",
    subtitle: "Trabajos seleccionados, creados para negocios reales.",
    view: "Ver proyecto",
    items: [
      {
        name: "Lopes Clean Services",
        meta: "Limpieza profesional • Estados Unidos",
        text: "Desarrollo de presencia digital para una empresa profesional de limpieza en Estados Unidos, incluyendo sitio web responsivo, estructura de servicios, identidad visual y experiencia de contacto con clientes.",
      },
    ],
  },
  lead: {
    title: "¿Mejoramos tu presencia digital?",
    text: "Cuéntanos un poco sobre tu negocio. El análisis inicial es gratuito y solo toma unos minutos.",
    name: "Nombre",
    email: "Correo electrónico",
    business: "Nombre de la empresa",
    businessType: "¿Qué tipo de negocio tienes?",
    businessTypes: [
      "Limpieza",
      "Construcción",
      "Paisajismo",
      "Belleza",
      "Restaurante",
      "Servicios de mantenimiento",
      "Servicios profesionales",
      "Otro",
    ],
    service: "¿Qué servicio estás buscando?",
    serviceHint: "Selecciona una o más opciones.",
    services: [
      "Sitio web nuevo",
      "Mejorar el sitio actual",
      "Presencia en Google",
      "Branding / identidad visual",
      "Contenido digital",
      "Aún no lo sé",
    ],
    hasSite: "¿Ya tienes un sitio web?",
    yes: "Sí",
    no: "No",
    siteUrl: "¿Cuál es la dirección de tu sitio web?",
    message: "Cuéntanos brevemente qué te gustaría crear o mejorar",
    submit: "ENVIAR MI SOLICITUD",
    sending: "Enviando…",
    privacy: "Tu información será utilizada únicamente para responder a tu solicitud.",
    select: "Selecciona una opción",
    errors: {
      name: "Por favor, ingresa tu nombre.",
      email: "Por favor, ingresa un correo electrónico válido.",
      business: "Por favor, ingresa el nombre de la empresa.",
      businessType: "Por favor, selecciona tu tipo de negocio.",
      service: "Por favor, selecciona al menos un servicio.",
      hasSite: "Por favor, indícanos si ya tienes un sitio web.",
      siteUrl: "Por favor, ingresa una dirección de sitio web válida.",
      message: "Cuéntanos brevemente qué necesitas.",
      generic: "Algo salió mal. Por favor, inténtalo de nuevo.",
    },
    successTitle: "¡Solicitud recibida!",
    successText:
      "Gracias por contactar a DL Digital. Revisaremos tu información y responderemos al correo electrónico proporcionado.",
  },
  whatsapp: {
    cta: "Hablar por WhatsApp",
    floating: "Habla con DL Digital",
    contactPrompt: "¿Prefieres conversar? Contáctanos por WhatsApp.",
    footer: "WhatsApp",
    message:
      "¡Hola! Encontré DL Digital a través del sitio web y me gustaría saber más sobre sus servicios digitales.",
  },
  final: {
    title: "Tu negocio ya hace un gran trabajo. Hagamos que tu presencia digital lo demuestre.",
  },

  footer: {
    rights: "© 2026 DL Digital. Todos los derechos reservados.",
    contact: "Contacto",
  },
  meta: {
    title: "DL Digital — Sitios web y presencia digital para pequeños negocios",
    description:
      "DL Digital crea sitios web profesionales, rediseños, branding y presencia digital para pequeños negocios. Solicita un análisis gratuito.",
  },
};

export const dictionaries: Record<Lang, Dict> = { en, pt, es };

type I18nValue = { lang: Lang; setLang: (l: Lang) => void; t: Dict };

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (stored && LANGS.includes(stored)) setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = dictionaries[lang].htmlLang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
