// Mock data for Áurea Dental Integral
// Este archivo contiene todos los datos placeholder que luego se conectarán al backend

export const CLINIC_INFO = {
  name: "Áurea Dental Integral",
  tagline: "Odontología estética y clínica con agenda digital para pacientes exigentes",
  phone: "+52 81 1234 5678",
  whatsapp: "5281123456789",
  email: "contacto@aureadental.mx",
  address: "Av. Ejemplo 123, Colonia Centro, Monterrey, N.L.",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.0833675477384!2d-100.31973932467865!3d25.67206787744492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662be4f!2sMonterrey%2C%20Nuevo%20Le%C3%B3n!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx",
  calendlyUrl: "https://calendly.com/aureadental", // Placeholder URL
  hours: {
    weekdays: "Lunes a Viernes: 9:00 - 19:00",
    saturday: "Sábados: 9:00 - 14:00",
    sunday: "Domingos: Cerrado"
  }
};

export const SERVICES = [
  {
    id: "evaluacion",
    title: "Evaluación Inicial y Limpieza",
    shortDescription: "Diagnóstico completo con tecnología digital para conocer el estado de tu salud bucal.",
    fullDescription: "Tu primera visita incluye una revisión exhaustiva con radiografías digitales de baja radiación, evaluación de encías, detección temprana de caries y una limpieza profesional que dejará tus dientes impecables.",
    benefits: [
      "Diagnóstico preciso con tecnología de punta",
      "Radiografías digitales con mínima exposición",
      "Plan de tratamiento personalizado",
      "Limpieza profunda incluida"
    ],
    recommendedFor: "Ideal para pacientes nuevos o quienes no han visitado al dentista en más de 6 meses.",
    icon: "Stethoscope"
  },
  {
    id: "ortodoncia",
    title: "Ortodoncia para Adultos y Adolescentes",
    shortDescription: "Alinea tu sonrisa con opciones discretas y efectivas adaptadas a tu estilo de vida.",
    fullDescription: "Ofrecemos diversas opciones de ortodoncia: brackets tradicionales, brackets estéticos de cerámica y alineadores transparentes. Cada tratamiento es diseñado considerando tus necesidades funcionales y estéticas.",
    benefits: [
      "Opciones discretas para adultos profesionales",
      "Tecnología 3D para planificación precisa",
      "Seguimiento personalizado cada mes",
      "Resultados predecibles desde el inicio"
    ],
    recommendedFor: "Para corregir apiñamiento, espacios, mordida cruzada o desalineación dental.",
    icon: "Smile"
  },
  {
    id: "estetica",
    title: "Estética Dental",
    shortDescription: "Blanqueamiento, carillas y diseño de sonrisa para transformar tu imagen.",
    fullDescription: "Desde blanqueamientos profesionales hasta carillas de porcelana y diseños de sonrisa completos. Utilizamos materiales de la más alta calidad para lograr resultados naturales y duraderos.",
    benefits: [
      "Blanqueamiento seguro y efectivo",
      "Carillas de porcelana de alta durabilidad",
      "Diseño digital de sonrisa previo al tratamiento",
      "Resultados naturales que respetan tu fisonomía"
    ],
    recommendedFor: "Ideal para quienes desean mejorar el color, forma o tamaño de sus dientes.",
    icon: "Sparkles"
  },
  {
    id: "urgencias",
    title: "Atención de Urgencias",
    shortDescription: "Respuesta rápida para dolor dental, fracturas o emergencias bucales.",
    fullDescription: "Entendemos que las emergencias dentales no avisan. Contamos con espacios reservados para atender urgencias el mismo día: dolor intenso, dientes fracturados, infecciones o traumatismos.",
    benefits: [
      "Atención el mismo día para casos urgentes",
      "Alivio inmediato del dolor",
      "Tratamiento provisional o definitivo según el caso",
      "Seguimiento post-emergencia incluido"
    ],
    recommendedFor: "Dolor dental agudo, diente roto, absceso o cualquier emergencia bucal.",
    icon: "AlertCircle"
  },
  {
    id: "infantil",
    title: "Odontología Infantil",
    shortDescription: "Cuidado dental especializado para los más pequeños en un ambiente amigable.",
    fullDescription: "Nuestro equipo está capacitado para atender a niños desde su primer diente. Creamos experiencias positivas que fomentan buenos hábitos de higiene bucal desde temprana edad.",
    benefits: [
      "Ambiente diseñado para niños",
      "Técnicas de manejo de conducta",
      "Selladores y fluoruro preventivo",
      "Educación en higiene para padres e hijos"
    ],
    recommendedFor: "Niños desde los 6 meses hasta adolescentes.",
    icon: "Baby"
  },
  {
    id: "implantes",
    title: "Implantes Dentales",
    shortDescription: "Recupera piezas perdidas con soluciones permanentes y de aspecto natural.",
    fullDescription: "Los implantes dentales son la solución más avanzada para reemplazar dientes perdidos. Utilizamos implantes de titanio de grado médico con coronas personalizadas que se integran perfectamente con tu sonrisa.",
    benefits: [
      "Solución permanente y duradera",
      "Aspecto y función como un diente natural",
      "Preserva el hueso maxilar",
      "No afecta a los dientes adyacentes"
    ],
    recommendedFor: "Pacientes con uno o más dientes perdidos que buscan una solución fija.",
    icon: "CircleDot"
  }
];

export const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Dra. Mariana Villarreal",
    role: "Directora Médica y Especialista en Estética Dental",
    specialty: "Prostodoncia y Estética",
    experience: "15 años de experiencia",
    bio: "La Dra. Villarreal fundó Áurea Dental con la visión de ofrecer odontología de excelencia en un ambiente cálido y profesional. Su enfoque combina la precisión técnica con un trato humano excepcional, asegurándose de que cada paciente comprenda su tratamiento y se sienta cómodo durante todo el proceso.",
    education: "Universidad Autónoma de Nuevo León, Especialidad en Prostodoncia UNAM",
    image: "https://images.unsplash.com/photo-1670191247079-f9713ae06dcf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxkZW50aXN0JTIwcG9ydHJhaXR8ZW58MHx8fHwxNzY1NzU0NDg0fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 2,
    name: "Dr. Roberto Garza Treviño",
    role: "Especialista en Ortodoncia",
    specialty: "Ortodoncia y Ortopedia Maxilofacial",
    experience: "12 años de experiencia",
    bio: "El Dr. Garza es reconocido por su habilidad para lograr sonrisas perfectamente alineadas con las técnicas más avanzadas. Su paciencia y dedicación lo han convertido en el favorito de pacientes adolescentes y adultos que buscan mejorar su sonrisa de manera discreta.",
    education: "Universidad de Monterrey, Especialidad en Ortodoncia Universidad de Guadalajara",
    image: "https://images.unsplash.com/photo-1674775372058-c4c8813c6611?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxkZW50aXN0JTIwcG9ydHJhaXR8ZW58MHx8fHwxNzY1NzU0NDg0fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 3,
    name: "Dra. Ana Sofía Mendoza",
    role: "Odontóloga General y Especialista Infantil",
    specialty: "Odontopediatría",
    experience: "8 años de experiencia",
    bio: "La Dra. Mendoza tiene un don especial para conectar con los pacientes más pequeños. Su consultorio está diseñado para que los niños se sientan seguros y sus técnicas de manejo de conducta transforman las visitas dentales en experiencias positivas.",
    education: "Tecnológico de Monterrey, Especialidad en Odontopediatría UANL",
    image: "https://images.unsplash.com/photo-1670190057256-076461959142?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwzfHxkZW50aXN0JTIwcG9ydHJhaXR8ZW58MHx8fHwxNzY1NzU0NDg0fDA&ixlib=rb-4.1.0&q=85"
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Carolina Martínez",
    treatment: "Diseño de Sonrisa",
    quote: "Después de años sintiéndome insegura con mi sonrisa, el equipo de Áurea transformó completamente mi confianza. El resultado superó todas mis expectativas y el proceso fue mucho más cómodo de lo que imaginaba.",
    rating: 5,
    placeholder: true
  },
  {
    id: 2,
    name: "Fernando Rodríguez",
    treatment: "Ortodoncia con Alineadores",
    quote: "Como ejecutivo, necesitaba una opción discreta. Los alineadores transparentes fueron perfectos. El Dr. Garza explicó todo el proceso desde el inicio y los resultados llegaron incluso antes de lo esperado.",
    rating: 5,
    placeholder: true
  },
  {
    id: 3,
    name: "María Elena Sánchez",
    treatment: "Odontología Infantil",
    quote: "Mi hijo le tenía pánico al dentista hasta que conoció a la Dra. Mendoza. Ahora pregunta cuándo es su próxima cita. El ambiente y el trato son excepcionales.",
    rating: 5,
    placeholder: true
  },
  {
    id: 4,
    name: "Jorge Luis Cantú",
    treatment: "Implante Dental",
    quote: "Perdí un diente en un accidente y pensé que sería muy complicado reemplazarlo. La Dra. Villarreal me explicó todo con calma y el implante quedó perfecto, no se distingue de mis dientes naturales.",
    rating: 5,
    placeholder: true
  },
  {
    id: 5,
    name: "Alejandra Torres",
    treatment: "Blanqueamiento",
    quote: "Siempre quise un blanqueamiento pero tenía miedo a la sensibilidad. El equipo de Áurea usó un método que fue completamente indoloro y mis dientes quedaron varios tonos más blancos.",
    rating: 5,
    placeholder: true
  },
  {
    id: 6,
    name: "Ricardo Peña",
    treatment: "Urgencia Dental",
    quote: "Se me fracturó un diente un viernes por la noche. Llamé el sábado temprano y me atendieron de inmediato. La atención fue rápida, profesional y me solucionaron el problema el mismo día.",
    rating: 5,
    placeholder: true
  }
];

export const BEFORE_AFTER_CASES = [
  {
    id: 1,
    title: "Transformación con Carillas",
    description: "Paciente con dientes manchados y desalineados. Se realizó diseño de sonrisa con 8 carillas de porcelana logrando una sonrisa armónica y natural.",
    treatment: "Carillas de Porcelana",
    duration: "3 semanas",
    placeholder: true
  },
  {
    id: 2,
    title: "Corrección de Mordida",
    description: "Caso de mordida cruzada y apiñamiento severo corregido con ortodoncia. El tratamiento devolvió funcionalidad y estética a la sonrisa del paciente.",
    treatment: "Ortodoncia 18 meses",
    duration: "18 meses",
    placeholder: true
  },
  {
    id: 3,
    title: "Rehabilitación con Implantes",
    description: "Paciente que perdió varias piezas posteriores. Se colocaron 3 implantes que restauraron completamente la función masticatoria.",
    treatment: "Implantes Dentales",
    duration: "4 meses",
    placeholder: true
  }
];

export const CONSULTATION_REASONS = [
  "Evaluación general / Primera consulta",
  "Dolor o molestia dental",
  "Limpieza dental",
  "Blanqueamiento",
  "Ortodoncia / Alineadores",
  "Carillas / Estética dental",
  "Implantes dentales",
  "Urgencia dental",
  "Consulta para mi hijo/a",
  "Otro"
];

export const TIME_PREFERENCES = [
  "Mañana (9:00 - 12:00)",
  "Mediodía (12:00 - 15:00)",
  "Tarde (15:00 - 19:00)",
  "Sábado",
  "Cualquier horario disponible"
];

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzY1NzU0NDc5fDA&ixlib=rb-4.1.0&q=85",
  clinic1: "https://images.unsplash.com/photo-1643660526741-094639fbe53a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzY1NzU0NDc5fDA&ixlib=rb-4.1.0&q=85",
  clinic2: "https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg",
  patient: "https://images.unsplash.com/photo-1611690061822-b707a67bfebb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHxwYXRpZW50JTIwc21pbGluZ3xlbnwwfHx8fDE3NjU3NTQ0ODl8MA&ixlib=rb-4.1.0&q=85",
  consultation: "https://images.pexels.com/photos/5215017/pexels-photo-5215017.jpeg"
};