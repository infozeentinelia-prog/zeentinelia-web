const divisions = {
  radar: {
    kicker: "Predicción y prevención",
    title: "Zeentinelia <span>RADAR</span>",
    lead: "Anticipamos el riesgo acuático con datos, observación y protocolos de respuesta integrados.",
    introTitle: "De la alerta a la decisión",
    intro: "RADAR convierte variables ambientales y operativas en información útil para la prevención, el despliegue de recursos y la coordinación institucional.",
    features: ["Vigilancia preventiva","Modelos de riesgo","Mapas operativos","Protocolos de respuesta"],
    statTitle: "Estado del sistema",
    stats: [["03","Fuentes integradas"],["24/7","Vigilancia continua"],["5","Áreas de cobertura"]],
    image: "assets/ecosystem.webp"
  },
  yacare: {
    kicker: "Formación profesional",
    title: "YACARE · <span>Care</span>",
    lead: "Formación técnica, práctica real y preparación profesional para entornos acuáticos exigentes.",
    introTitle: "Competencias que protegen",
    intro: "YACARE conecta itinerarios formativos con situaciones reales, tecnología operativa y orientación profesional.",
    features: ["Itinerarios profesionales","Práctica acuática real","Emergencias","Seguridad y mantenimiento"],
    statTitle: "Catálogo formativo",
    stats: [["10","Itinerarios"],["4","Ámbitos profesionales"],["100%","Práctica aplicada"]],
    image: "assets/academia.webp"
  },
  energy: {
    kicker: "Infraestructura sostenible",
    title: "Zeentinelia <span>ENERGY</span>",
    lead: "Tecnología eficiente y soluciones sostenibles para instalaciones acuáticas y servicios costeros.",
    introTitle: "Eficiencia con propósito",
    intro: "ENERGY diseña la infraestructura invisible que mejora el rendimiento, reduce consumo y aporta resiliencia a los espacios acuáticos.",
    features: ["Monitoreo energético","Infraestructura eficiente","Operación remota","Soluciones sostenibles"],
    statTitle: "Capacidad técnica",
    stats: [["IoT","Sensores conectados"],["24/7","Operación remota"],["3","Pilotos previstos"]],
    image: "assets/ecosystem.webp"
  }
};

const params = new URLSearchParams(location.search);
const host = location.hostname.split(".")[0];
const pathKey = location.pathname.match(/\/(radar|yacare|energy)\//)?.[1];
const key = ["radar","yacare","energy"].includes(params.get("division"))
  ? params.get("division")
  : (["radar","yacare","energy"].includes(host) ? host : (pathKey || "radar"));
const d = divisions[key];
const $ = (s) => document.querySelector(s);
document.title = d.title.replace(/<[^>]+>/g,"") + " | Zeentinelia";
$(".kicker").textContent = d.kicker;
$(".division-title").innerHTML = d.title;
$(".division-lead").textContent = d.lead;
$(".intro-title").textContent = d.introTitle;
$(".intro-copy").textContent = d.intro;
$(".feature-list").innerHTML = d.features.map((v,i) => `<div class="feature"><b>0${i+1}</b><span>${v}</span></div>`).join("");
$(".stat-title").textContent = d.statTitle;
$(".stats").innerHTML = d.stats.map(([n,l]) => `<div class="stat"><strong>${n}</strong><span>${l}</span></div>`).join("");
document.documentElement.style.setProperty("--division-image", `url("${d.image}")`);
