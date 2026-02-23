import sSocial from "../assets/services/maquillaje-social.png";
import sNovia from "../assets/services/maquillaje-novia.png";
import sXV from "../assets/services/xv.png";
import sGraduaciones from "../assets/services/graduaciones.png";
import sPromos from "../assets/services/promociones.png";
import proMaria from "../assets/pros/maria.png";
import proAurora from "../assets/pros/aurora.png";

export const brand = {
  name: "María & Aurora",
  tagline: "Maquillaje profesional a domicilio",
  subtagline: "Agenda fácil, rápido y sin complicaciones.",
  whatsapp: "5218180942690", // cámbialo: 52 + tu número (sin +, sin espacios)
};

export const services = [
  {
    title: "Maquillaje Social",
    desc: "Ideal para eventos, fiestas y cenas.",
    img: sSocial,
  },
  {
    title: "Maquillaje de Novia",
    desc: "Prueba + look final con larga duración.",
    img: sNovia,
  },
  {
    title: "XV Años",
    desc: "Look juvenil, elegante y fotogénico.",
    img: sXV,
  },
  {
    title: "Graduaciones",
    desc: "Acabado glow / matte según tu estilo.",
    img: sGraduaciones,
  },

  {
    title: "Promociones",
    desc: "Paquetes por temporada y combos.",
    img: sPromos,
  },
];

export const pros = [
  {
    name: "María Cordova",
    city: "Villa Benito",
    bio: "Especialista en maquillaje social y novias. Enfoque en piel luminosa.",
    img: proMaria,
  },
  {
    name: "Aurora Cordova",
    city: "Villa Benito",
    bio: "Maquillaje editorial y eventos. Técnicas de corrección y larga duración.",
    img: proAurora,
  },
];

export const testimonials = [
  {
    name: "Alejandra Escalona",
    text: "Excelente servicio, súper puntuales y el maquillaje duró toda la noche.",
    stars: 5,
  },
  {
    name: "Karen Méndez",
    text: "Me encantó el acabado, se veía increíble en fotos. 100% recomendadas.",
    stars: 5,
  },
  {
    name: "Diana Flores",
    text: "Muy profesionales y limpias. Me asesoraron según mi tipo de piel.",
    stars: 5,
  },
];