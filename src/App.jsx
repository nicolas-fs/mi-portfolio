import { useEffect, useCallback } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import {
  FiShield, FiCode, FiHexagon, FiCpu,
  FiMail, FiPhone, FiMapPin, FiArrowRight,
  FiCheckCircle, FiStar, FiAward, FiUsers
} from "react-icons/fi";
import Logotipo from "./components/Logotipo";

// ----------------- Componente para secciones animadas -----------------
const AnimatedSection = ({ children, className }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: "easeOut" },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ----------------- Componente de Tarjeta de Servicio -----------------
const ServiceCard = ({ icon: Icon, title, description, benefits }) => (
  <motion.div
    whileHover={{
      scale: 1.03,
      boxShadow: "0 0 30px rgba(212, 175, 55, 0.25)",
    }}
    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col items-start gap-4 transition-all"
  >
    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
      <Icon size={28} />
    </div>
    <h3 className="text-2xl font-bold">{title}</h3>
    <p className="text-white/70 leading-relaxed">{description}</p>
    <ul className="mt-2 space-y-2">
      {benefits.map((b, idx) => (
        <li key={idx} className="flex items-center gap-2 text-sm text-white/60">
          <FiCheckCircle className="text-gold shrink-0" />
          {b}
        </li>
      ))}
    </ul>
  </motion.div>
);

// ----------------- Componente de Línea de Tiempo -----------------
const TimelineItem = ({ year, title, subtitle, description }) => (
  <div className="relative pl-10 pb-10 border-l-2 border-gold/50 last:border-l-0 last:pb-0">
    <div className="absolute w-4 h-4 bg-gold rounded-full -left-[9px] top-1 ring-4 ring-dark" />
    <span className="text-gold text-sm font-semibold tracking-wider">{year}</span>
    <h4 className="text-lg font-bold mt-1">{title}</h4>
    <p className="text-white/60 text-sm">{subtitle}</p>
    {description && <p className="text-white/40 text-xs mt-1">{description}</p>}
  </div>
);

// ----------------- Componente de Proyecto Destacado -----------------
const ProjectCard = ({ img, title, desc, tags, link }) => (
  <motion.div
    whileHover={{ y: -8 }}
    className="bg-white/5 rounded-2xl overflow-hidden group border border-white/5 hover:border-gold/30 transition-all"
  >
    <img
      src={img}
      alt={title}
      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <div className="p-6">
      <h4 className="text-xl font-bold mb-2">{title}</h4>
      <p className="text-white/70 text-sm mb-4">{desc}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="px-3 py-1 text-xs rounded-full bg-gold/10 text-gold border border-gold/20"
          >
            {tag}
          </span>
        ))}
      </div>
      <a
        href={link}
        className="inline-flex items-center gap-2 text-gold font-semibold text-sm hover:underline"
      >
        Ver proyecto <FiArrowRight />
      </a>
    </div>
  </motion.div>
);

// ----------------- APP PRINCIPAL -----------------
export default function App() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <div className="bg-dark text-white font-sans antialiased scroll-smooth">
      {/* ==================== NAVBAR ==================== */}
      <nav className="fixed top-0 w-full z-50 bg-dark/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <Logotipo />
            <span className="text-gold font-bold text-xl tracking-tight">
              Soluciones<span className="text-white/50">Digitales</span>
            </span>
          </a>
          <div className="hidden md:flex gap-8 text-sm text-white/70">
            <Link to="inicio" smooth duration={500} className="cursor-pointer hover:text-gold transition-colors">Inicio</Link>
            <Link to="sobre-mi" smooth duration={500} className="cursor-pointer hover:text-gold transition-colors">Sobre mí</Link>
            <Link to="servicios" smooth duration={500} className="cursor-pointer hover:text-gold transition-colors">Servicios</Link>
            <Link to="experiencia" smooth duration={500} className="cursor-pointer hover:text-gold transition-colors">Experiencia</Link>
            <Link to="proyectos" smooth duration={500} className="cursor-pointer hover:text-gold transition-colors">Proyectos</Link>
            <Link to="contacto" smooth duration={500} className="cursor-pointer hover:text-gold transition-colors">Contacto</Link>
          </div>
          <Link to="contacto" smooth duration={500} className="bg-gold text-dark px-5 py-2 rounded-full text-sm font-semibold hover:bg-yellow-500 transition-all cursor-pointer">Hablemos</Link>
        </div>
      </nav>

      {/* ==================== HERO CON PARTÍCULAS ==================== */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Particles
          id="tsparticles"
          init={particlesInit}
          className="absolute inset-0"
          options={{
            fullScreen: false,
            fpsLimit: 60,
            particles: {
              number: { value: 40, density: { enable: true } },
              color: { value: "#d4af37" },
              opacity: { value: 0.2, random: true },
              size: { value: 2, random: true },
              links: { enable: true, distance: 150, color: "#d4af37", opacity: 0.1 },
              move: { enable: true, speed: 1, random: true },
            },
            interactivity: {
              events: { onHover: { enable: true, mode: "grab" } },
              modes: { grab: { distance: 140, links: { opacity: 0.4 } } },
            },
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              <span className="text-white">Convertí tu idea en </span><br />
              <span className="text-gold">
                <TypeAnimation
                  sequence={[
                    "tecnología de punta.",
                    2000,
                    "seguridad digital.",
                    2000,
                    "una Web3 innovadora.",
                    2000,
                    "inteligencia artificial.",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
              Soluciones Digitales Studio · Nicolás Luciano Márquez
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <Link to="servicios" smooth duration={500} className="bg-gold text-dark px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition-all cursor-pointer shadow-lg hover:shadow-gold/20">
                Descubrí mis servicios
              </Link>
              <a href="https://wa.me/5493541626222" target="_blank" rel="noopener" className="border border-gold text-gold px-8 py-3 rounded-full font-semibold hover:bg-gold hover:text-dark transition-all">
                WhatsApp directo
              </a>
            </div>
          </motion.div>
        </div>
        {/* Curva decorativa inferior */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-20">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#0a0f1e"></path>
          </svg>
        </div>
      </section>

      {/* ==================== SOBRE MÍ ==================== */}
      <AnimatedSection id="sobre-mi" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent rounded-3xl blur-3xl -z-10"></div>
            <img
              src="https://ui-avatars.com/api/?name=Nicolás+Márquez&size=400&background=d4af37&color=0a0f1e&bold=true&rounded=true"
              alt="Nicolás Márquez"
              className="w-72 h-72 lg:w-96 lg:h-96 object-cover rounded-3xl shadow-2xl border-2 border-gold/30 mx-auto"
            />
          </motion.div>
          <div>
            <span className="text-gold text-sm tracking-[0.2em] uppercase">
              Desarrollador Full‑Stack & Consultor Tecnológico
            </span>
            <h2 className="text-4xl font-bold mt-3 mb-6">Nicolás Luciano Márquez</h2>
            <p className="text-white/70 leading-relaxed mb-6 text-lg">
              Soy un profesional apasionado por la tecnología de vanguardia. Durante más de 5 años, he ayudado a empresas y emprendedores a transformar desafíos complejos en soluciones digitales robustas, seguras y escalables.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              Mi enfoque combina creatividad, rigor técnico y comunicación transparente. Cada proyecto recibe una arquitectura personalizada, pensada para crecer y adaptarse a los cambios del mercado. Trabajo con tecnologías modernas, metodologías ágiles y un compromiso absoluto con la calidad.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-white/5 rounded-xl p-4">
                <FiAward className="text-gold mx-auto mb-2" size={24} />
                <span className="text-2xl font-bold text-gold">+5</span>
                <p className="text-xs text-white/50">Años exp.</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <FiUsers className="text-gold mx-auto mb-2" size={24} />
                <span className="text-2xl font-bold text-gold">50+</span>
                <p className="text-xs text-white/50">Clientes</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <FiStar className="text-gold mx-auto mb-2" size={24} />
                <span className="text-2xl font-bold text-gold">100%</span>
                <p className="text-xs text-white/50">Satisfacción</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <FiCheckCircle className="text-gold mx-auto mb-2" size={24} />
                <span className="text-2xl font-bold text-gold">+30</span>
                <p className="text-xs text-white/50">Proyectos</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ==================== SERVICIOS (4 HABILIDADES) ==================== */}
      <section id="servicios" className="py-24 bg-darker">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">
              Servicios de <span className="text-gold">Alto Impacto</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Cuatro pilares tecnológicos que cubren cada necesidad digital de tu empresa, desde la protección de datos hasta la inteligencia artificial más avanzada.
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard
              icon={FiShield}
              title="Ciberseguridad"
              description="Protección integral de sistemas, análisis de vulnerabilidades, hardening y cumplimiento normativo (ISO 27001, GDPR)."
              benefits={["Pentesting & auditorías", "Gestión de incidentes", "Zero Trust Architecture"]}
            />
            <ServiceCard
              icon={FiCode}
              title="Fullstack WEB/APP"
              description="Desarrollo end‑to‑end con React, Node.js, Python, bases de datos SQL/NoSQL, cloud AWS/Azure y DevOps."
              benefits={["SPA & PWA", "APIs REST/GraphQL", "CI/CD automatizado"]}
            />
            <ServiceCard
              icon={FiHexagon}
              title="Web3 / Blockchain"
              description="Smart contracts, dApps, tokenización, NFTs y soluciones descentralizadas con Ethereum, Polygon y Solana."
              benefits={["Solidity & Rust", "Auditorías de seguridad", "Integración DeFi"]}
            />
            <ServiceCard
              icon={FiCpu}
              title="IA Engineering"
              description="Modelos de machine learning, NLP, computer vision, chatbots inteligentes y automatización con IA generativa."
              benefits={["LLMs & RAG", "MLOps", "Predicción avanzada"]}
            />
          </div>
        </div>
      </section>

      {/* ==================== EXPERIENCIA & EDUCACIÓN ==================== */}
      <section id="experiencia" className="py-24 px-6 max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-gold">Experiencia</span> & Formación
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Una trayectoria sólida que respalda cada línea de código y cada decisión estratégica.
          </p>
        </AnimatedSection>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
              <FiAward className="text-gold" /> Formación Académica
            </h3>
            <TimelineItem
              year="2023 – Actualidad"
              title="Ingeniería en Sistemas"
              subtitle="Universidad Tecnológica Nacional"
              description="Especialización en arquitectura de software y gestión de proyectos."
            />
            <TimelineItem
              year="2022"
              title="Certificación en Ciberseguridad"
              subtitle="CompTIA Security+ (en curso)"
              description="Fundamentos de seguridad de redes, criptografía y gestión de riesgos."
            />
            <TimelineItem
              year="2021"
              title="Blockchain Developer Program"
              subtitle="Platzi & Ethereum Foundation"
              description="Desarrollo de smart contracts con Solidity y herramientas del ecosistema."
            />
            <TimelineItem
              year="2020"
              title="Machine Learning Engineer"
              subtitle="Coursera – DeepLearning.AI"
              description="Especialización en ML, redes neuronales y deployment de modelos."
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
              <FiStar className="text-gold" /> Experiencia Profesional
            </h3>
            <TimelineItem
              year="2022 – Presente"
              title="Fundador – Soluciones Digitales Studio"
              subtitle="Consultoría & desarrollo de software a medida"
              description="Lideré 30+ proyectos para clientes de LATAM y Europa."
            />
            <TimelineItem
              year="2021 – 2022"
              title="Consultor Independiente"
              subtitle="Ciberseguridad & Automatización"
              description="Implementación de SIEM, migración a cloud y hardening de infraestructuras."
            />
            <TimelineItem
              year="2019 – 2021"
              title="Desarrollador Fullstack"
              subtitle="Startup tecnológica local"
              description="Creación de plataformas SaaS con React, Node.js y PostgreSQL."
            />
          </div>
        </div>
      </section>

      {/* ==================== PROYECTOS DESTACADOS ==================== */}
      <section id="proyectos" className="py-24 bg-darker">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">
              Proyectos <span className="text-gold">Innovadores</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Casos reales donde la tecnología se convirtió en una ventaja competitiva para mis clientes.
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              img="https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&h=350&fit=crop"
              title="EcoChain Nexus"
              desc="Plataforma descentralizada de turismo ecológico con IA y blockchain. Tokenización de experiencias y trazabilidad total."
              tags={["Web3", "AI", "React", "Solidity"]}
              link="#"
            />
            <ProjectCard
              img="https://images.unsplash.com/photo-1639322537228-f710d846310a?w=600&h=350&fit=crop"
              title="SentinelAuth Hub"
              desc="Sistema de autenticación con zero‑knowledge proofs para fintech. Auditorías de seguridad automatizadas."
              tags={["Ciberseguridad", "Node.js", "ZK Proofs"]}
              link="#"
            />
            <ProjectCard
              img="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=350&fit=crop"
              title="IntelliBot Suite"
              desc="Suite de chatbots inteligentes con IA generativa, integración RAG y análisis de sentimiento para comercio electrónico."
              tags={["IA", "Python", "LLMs", "FastAPI"]}
              link="#"
            />
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIOS ==================== */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">
            Lo que <span className="text-gold">dicen</span> los clientes
          </h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/5 p-10 rounded-2xl relative"
          >
            <div className="text-gold text-5xl mb-6">“</div>
            <p className="text-white/80 italic leading-relaxed">
              Nicolas entendió nuestra visión desde el primer minuto. Su capacidad para integrar blockchain y IA en un solo producto fue impresionante. El proyecto se entregó antes de lo previsto, con una calidad excepcional.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                CR
              </div>
              <div>
                <p className="font-semibold">Carlos Ramírez</p>
                <p className="text-sm text-white/50">CEO, TurismoTech</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/5 p-10 rounded-2xl relative"
          >
            <div className="text-gold text-5xl mb-6">“</div>
            <p className="text-white/80 italic leading-relaxed">
              Buscábamos alguien que realmente entendiera de ciberseguridad y no solo de teoría. Nicolás implementó un sistema Zero Trust que blindó nuestra infraestructura. Profesionalismo y conocimiento de primer nivel.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                MG
              </div>
              <div>
                <p className="font-semibold">María Gutiérrez</p>
                <p className="text-sm text-white/50">Directora de Innovación, FinCloud</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== CONTACTO ==================== */}
      <section id="contacto" className="py-24 bg-darker">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Conversemos sobre <span className="text-gold">tu proyecto</span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Estoy listo para ayudarte a construir la solución digital que necesitás. Escribime por WhatsApp, correo electrónico o completá el formulario.
            </p>
          </AnimatedSection>
          <div className="grid lg:grid-cols-3 gap-10 mb-12">
            <motion.a
              href="https://wa.me/5493541626222"
              target="_blank"
              rel="noopener"
              whileHover={{ scale: 1.05 }}
              className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-2xl flex items-center gap-4 transition-all shadow-lg"
            >
              <FiPhone size={28} />
              <div>
                <p className="font-semibold">WhatsApp</p>
                <p className="text-sm opacity-80">+54 9 3541 62-6222</p>
              </div>
            </motion.a>
            <motion.a
              href="mailto:n.l.marquez@email.com"
              whileHover={{ scale: 1.05 }}
              className="bg-gold/10 border border-gold/30 p-6 rounded-2xl flex items-center gap-4 transition-all"
            >
              <FiMail size={28} className="text-gold" />
              <div>
                <p className="font-semibold text-gold">Email</p>
                <p className="text-sm text-white/70">n.l.marquez@email.com</p>
              </div>
            </motion.a>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center gap-4"
            >
              <FiMapPin size={28} className="text-gold" />
              <div>
                <p className="font-semibold">Ubicación</p>
                <p className="text-sm text-white/60">Villa Carlos Paz, Córdoba, Argentina</p>
              </div>
            </motion.div>
          </div>
          {/* Formulario (podés conectar con Formspree) */}
          <motion.form
            action="https://formspree.io/f/tu-id" // reemplazá con tu endpoint
            method="POST"
            className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <input
              type="text"
              name="nombre"
              placeholder="Nombre completo"
              required
              className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold text-white placeholder:text-white/30"
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              required
              className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold text-white placeholder:text-white/30"
            />
            <textarea
              name="mensaje"
              rows="5"
              placeholder="Contame sobre tu proyecto, objetivos y plazos..."
              className="md:col-span-2 bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold text-white placeholder:text-white/30"
            />
            <button
              type="submit"
              className="md:col-span-2 bg-gold text-dark font-bold py-4 rounded-xl hover:bg-yellow-500 transition-all text-lg"
            >
              Enviar mensaje
            </button>
          </motion.form>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="border-t border-white/5 py-8 text-center text-white/40 text-sm">
        <p>© 2025 Soluciones Digitales Studio · Nicolás Luciano Márquez. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}