/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  MessageCircle, 
  Check, 
  Instagram, 
  MapPin, 
  Phone, 
  Brain, 
  Sparkles, 
  Smile, 
  ArrowRight,
  Menu,
  X,
  Star,
  Plus,
  Minus,
  Search
} from "lucide-react";
import { useState, useEffect, ReactNode } from "react";

const WHATSAPP_LINK = "https://wa.me/5500000000000"; // Placeholder
const CIDADE = "São Paulo"; // Placeholder para SEO Local

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-brand-white/95 backdrop-blur-md py-3 shadow-md" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-serif font-bold tracking-wider text-brand-gold">
          MULTCARE
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest font-medium">
          <a href="#sobre" className="hover:text-brand-gold transition-colors">Sobre</a>
          <a href="#servicos" className="hover:text-brand-gold transition-colors">Serviços</a>
          <a href="#equipe" className="hover:text-brand-gold transition-colors">Equipe</a>
          <a href="#faq" className="hover:text-brand-gold transition-colors">Dúvidas</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-brand-gold text-white px-6 py-2 rounded-full hover:bg-brand-ink transition-all duration-300 shadow-lg hover:shadow-brand-gold/20">
            Agendar Agora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-ink p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-white border-t border-brand-beige overflow-hidden shadow-xl"
          >
            <div className="p-6 flex flex-col space-y-5">
              <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="text-xl font-serif border-b border-brand-beige pb-2">Sobre a Clínica</a>
              <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="text-xl font-serif border-b border-brand-beige pb-2">Nossos Serviços</a>
              <a href="#equipe" onClick={() => setIsMenuOpen(false)} className="text-xl font-serif border-b border-brand-beige pb-2">Nossa Equipe</a>
              <a href="#faq" onClick={() => setIsMenuOpen(false)} className="text-xl font-serif border-b border-brand-beige pb-2">Perguntas Frequentes</a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-brand-gold text-white px-6 py-4 rounded-full text-center font-bold text-lg shadow-lg">
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CTAButton = ({ className = "", children, secondary = false }: { className?: string, children: ReactNode, secondary?: boolean }) => (
  <a 
    href={WHATSAPP_LINK} 
    target="_blank" 
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full transition-all duration-300 group shadow-xl hover:-translate-y-1 ${secondary ? "bg-white text-brand-ink border border-brand-gold/20 hover:bg-brand-beige" : "bg-brand-ink text-white hover:bg-brand-gold"} ${className}`}
  >
    <span className="font-bold uppercase tracking-wider text-sm">{children}</span>
    <MessageCircle size={20} className="group-hover:rotate-12 transition-transform" />
  </a>
);

const SectionTitle = ({ subtitle, title, light = false }: { subtitle: string, title: string, light?: boolean }) => (
  <div className="mb-12">
    <span className={`uppercase tracking-[0.3em] text-xs font-bold mb-4 block ${light ? "text-brand-gold-light" : "text-brand-gold"}`}>
      {subtitle}
    </span>
    <h2 className={`text-3xl md:text-5xl font-serif leading-tight ${light ? "text-white" : "text-brand-ink"}`}>
      {title}
    </h2>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-brand-gold/10 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left focus:outline-none group"
      >
        <span className="text-lg font-serif text-brand-ink group-hover:text-brand-gold transition-colors">{question}</span>
        <div className="text-brand-gold">
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="py-4 text-brand-muted leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"psico" | "estetica" | "odonto">("psico");

  return (
    <div className="min-h-screen selection:bg-brand-gold/20">
      <Navbar />

      {/* Hero Section - LP Style */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-brand-beige">
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
          <img 
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1000" 
            alt="Clínica Multidisciplinar em São Paulo" 
            className="w-full h-full object-cover opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-brand-beige/40 to-brand-beige" />
        </div>
        
        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2 mb-6"
            >
              <div className="w-8 h-[1px] bg-brand-gold" />
              <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold">
                Clínica Multidisciplinar em {CIDADE}
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-serif leading-[1.1] text-brand-ink mb-8"
            >
              Você não precisa cuidar só de uma parte da sua saúde. <br />
              <span className="italic text-brand-gold">Você merece um cuidado completo.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-brand-muted mb-10 max-w-xl leading-relaxed"
            >
              Psicoterapia, estética avançada e odontologia em um só lugar. Atendimento humano, técnico e focado no seu bem-estar em {CIDADE}.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <CTAButton className="w-full sm:w-auto">Agendar pelo WhatsApp</CTAButton>
              <a href="#servicos" className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-brand-gold/20 text-brand-ink font-bold uppercase tracking-wider text-sm hover:bg-brand-gold/5 transition-all">
                Ver nossos serviços
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex items-center space-x-6 text-brand-muted"
            >
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-brand-beige overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Paciente" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium">+500 pacientes satisfeitos em {CIDADE}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intenção de Busca - "Está procurando por..." */}
      <section className="py-16 bg-white border-y border-brand-beige">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-brand-gold/10 rounded-2xl text-brand-gold">
                <Search size={24} />
              </div>
              <h2 className="text-2xl font-serif text-brand-ink">Está procurando por...</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Psicólogo em " + CIDADE,
                "Botox com resultado natural",
                "Preenchimento labial seguro",
                "Tratamento para ansiedade",
                "Clínica estética confiável",
                "Harmonização facial em " + CIDADE
              ].map((text, idx) => (
                <span key={idx} className="bg-brand-beige px-5 py-2 rounded-full text-sm font-medium text-brand-muted border border-brand-gold/5">
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sobre a Multcare */}
      <section id="sobre" className="py-24 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                  alt="Ambiente Acolhedor Multcare Clínica" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-brand-gold text-white p-10 rounded-[40px] shadow-2xl hidden md:block max-w-[280px]">
                <p className="text-3xl font-serif mb-2">10+</p>
                <p className="text-sm uppercase tracking-widest font-bold">Anos de experiência cuidando de pessoas</p>
              </div>
            </div>
            
            <div>
              <SectionTitle 
                subtitle="Sobre a Multcare" 
                title="Cuidar de você vai além de um atendimento" 
              />
              <p className="text-lg text-brand-muted leading-relaxed mb-8">
                Na Multcare, acreditamos que saúde, autoestima e equilíbrio mental estão conectados. Por isso, criamos um espaço onde você encontra cuidado integral.
              </p>
              <p className="text-lg text-brand-muted leading-relaxed mb-10">
                Nossa clínica em {CIDADE} foi projetada para ser um refúgio de bem-estar, unindo tecnologia de ponta, profissionais altamente qualificados e um atendimento que entende suas necessidades reais.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {[
                  { title: "Atendimento Humano", desc: "Você não é apenas um prontuário." },
                  { title: "Tecnologia de Ponta", desc: "Equipamentos e técnicas modernas." },
                  { title: "Ambiente Seguro", desc: "Conforto e privacidade total." },
                  { title: "Foco em Resultados", desc: "Tratamentos baseados em evidências." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="mt-1 bg-brand-gold/10 p-1 rounded-full text-brand-gold">
                      <Check size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-ink text-sm uppercase tracking-wider">{item.title}</h4>
                      <p className="text-xs text-brand-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <CTAButton secondary>Conheça nossa história</CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Para Quem Section */}
      <section className="py-24 bg-brand-beige">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <SectionTitle 
              subtitle="Para Quem" 
              title="O cuidado ideal para cada momento da sua vida" 
            />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Brain className="w-8 h-8" />, 
                title: "Saúde Mental", 
                desc: "Para quem busca equilíbrio, superação de traumas ou simplesmente um espaço seguro para falar.",
                keywords: ["Ansiedade", "Depressão", "Autoconhecimento"]
              },
              { 
                icon: <Sparkles className="w-8 h-8" />, 
                title: "Autoestima", 
                desc: "Para quem deseja realçar sua beleza natural e se sentir bem ao olhar no espelho todos os dias.",
                keywords: ["Botox", "Preenchimento", "Harmonização"]
              },
              { 
                icon: <Smile className="w-8 h-8" />, 
                title: "Saúde Bucal", 
                desc: "Para quem entende que um sorriso saudável é a porta de entrada para uma vida melhor.",
                keywords: ["Clareamento", "Prevenção", "Estética Dental"]
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[40px] shadow-xl border border-brand-gold/5 flex flex-col items-center text-center"
              >
                <div className="mb-6 p-4 bg-brand-gold/10 rounded-2xl text-brand-gold">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-serif text-brand-ink mb-4">{item.title}</h3>
                <p className="text-brand-muted mb-8 leading-relaxed">{item.desc}</p>
                <div className="flex flex-wrap justify-center gap-2 mt-auto">
                  {item.keywords.map((kw, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-widest font-bold text-brand-gold bg-brand-gold/5 px-3 py-1 rounded-full">
                      {kw}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Local Section */}
      <section className="py-24 bg-brand-rose/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-serif text-brand-ink mb-8">Clínica Multcare em {CIDADE}</h2>
            <p className="text-xl text-brand-muted leading-relaxed mb-10">
              Se você está procurando uma clínica completa em {CIDADE}, a Multcare oferece atendimento especializado em psicologia, estética e odontologia. Nossa equipe multidisciplinar trabalha de forma integrada para garantir que você receba o melhor cuidado possível, unindo saúde mental, estética avançada e saúde bucal.
            </p>
            <CTAButton secondary>Falar com um especialista</CTAButton>
          </div>
        </div>
      </section>

      {/* Services Tabs - Estratégia para Campanhas Específicas */}
      <section id="servicos" className="py-24 bg-brand-white">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle="Estratégia & Resultados" title="Especialidades focadas na sua transformação" />
          
          <div className="flex flex-wrap gap-4 mb-12 border-b border-brand-beige pb-4">
            <button 
              onClick={() => setActiveTab("psico")}
              className={`px-6 py-3 rounded-t-2xl font-bold uppercase tracking-widest text-xs transition-all ${activeTab === "psico" ? "bg-brand-gold text-white shadow-lg" : "text-brand-muted hover:text-brand-gold"}`}
            >
              Psicologia
            </button>
            <button 
              onClick={() => setActiveTab("estetica")}
              className={`px-6 py-3 rounded-t-2xl font-bold uppercase tracking-widest text-xs transition-all ${activeTab === "estetica" ? "bg-brand-gold text-white shadow-lg" : "text-brand-muted hover:text-brand-gold"}`}
            >
              Estética Avançada
            </button>
            <button 
              onClick={() => setActiveTab("odonto")}
              className={`px-6 py-3 rounded-t-2xl font-bold uppercase tracking-widest text-xs transition-all ${activeTab === "odonto" ? "bg-brand-gold text-white shadow-lg" : "text-brand-muted hover:text-brand-gold"}`}
            >
              Odontologia
            </button>
          </div>

          <div className="bg-brand-beige rounded-[40px] p-8 md:p-16">
            <AnimatePresence mode="wait">
              {activeTab === "psico" && (
                <motion.div 
                  key="psico"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid lg:grid-cols-2 gap-12 items-center"
                >
                  <div>
                    <h3 className="text-3xl md:text-4xl font-serif text-brand-ink mb-6">Psicólogo em {CIDADE}: Equilíbrio emocional e autoconhecimento</h3>
                    <p className="text-brand-muted text-lg mb-8 leading-relaxed">
                      Oferecemos tratamento para ansiedade, depressão e gestão emocional através de abordagens modernas como a Terapia Cognitivo-Comportamental e Psicanálise. Nosso foco é ajudar você a viver com mais leveza e clareza mental.
                    </p>
                    <ul className="grid gap-4 mb-10">
                      {["Tratamento de ansiedade e estresse", "Psicoterapia individual", "Neuropsicologia e diagnósticos", "Acompanhamento emocional contínuo"].map((item, i) => (
                        <li key={i} className="flex items-center space-x-3">
                          <div className="bg-brand-gold/20 p-1 rounded-full text-brand-gold"><Check size={16} /></div>
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <CTAButton>Agendar Consulta</CTAButton>
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-2xl aspect-video lg:aspect-square">
                    <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800" alt="Psicologia em São Paulo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </motion.div>
              )}

              {activeTab === "estetica" && (
                <motion.div 
                  key="estetica"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid lg:grid-cols-2 gap-12 items-center"
                >
                  <div>
                    <h3 className="text-3xl md:text-4xl font-serif text-brand-ink mb-6">Harmonização Facial em {CIDADE} com resultados naturais</h3>
                    <p className="text-brand-muted text-lg mb-8 leading-relaxed">
                      Especialistas em Botox, Preenchimento Labial e Bioestimuladores de Colágeno. Utilizamos técnicas avançadas para realçar sua beleza natural sem exageros, focando no gerenciamento do envelhecimento da pele.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-10">
                      {["Botox", "Preenchimento Labial", "Bioestimuladores", "Lipo de Papada", "Fios de PDO", "Peeling Químico"].map((item, i) => (
                        <div key={i} className="flex items-center space-x-2 text-sm font-medium">
                          <div className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <CTAButton>Ver Procedimentos</CTAButton>
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-2xl aspect-video lg:aspect-square">
                    <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" alt="Estética em São Paulo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </motion.div>
              )}

              {activeTab === "odonto" && (
                <motion.div 
                  key="odonto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid lg:grid-cols-2 gap-12 items-center"
                >
                  <div>
                    <h3 className="text-3xl md:text-4xl font-serif text-brand-ink mb-6">Odontologia Estética e Saúde Bucal Completa</h3>
                    <p className="text-brand-muted text-lg mb-8 leading-relaxed">
                      Cuidamos do seu sorriso com excelência técnica. Da limpeza preventiva à estética dental, garantimos que sua saúde bucal esteja em dia para você sorrir com total confiança.
                    </p>
                    <ul className="grid gap-4 mb-10">
                      {["Clínico Geral e Prevenção", "Clareamento Dental", "Estética do Sorriso", "Atendimento Acolhedor"].map((item, i) => (
                        <li key={i} className="flex items-center space-x-3">
                          <div className="bg-brand-gold/20 p-1 rounded-full text-brand-gold"><Check size={16} /></div>
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <CTAButton>Agendar Avaliação</CTAButton>
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-2xl aspect-video lg:aspect-square">
                    <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" alt="Odontologia em São Paulo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Nossa Equipe - Profissionais */}
      <section id="equipe" className="py-24 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionTitle 
              subtitle="Nossa Equipe" 
              title="Especialistas que cuidam de você" 
            />
            <p className="text-brand-muted max-w-md mb-4 md:mb-12">
              Profissionais experientes, em constante atualização técnica e com um olhar humano para cada paciente em {CIDADE}.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                name: "Dra. Ana Beatriz", 
                role: "Psicóloga Clínica", 
                specialty: "Especialista em TCC e Ansiedade",
                img: "https://images.unsplash.com/photo-1559839734-2b71f1536780?auto=format&fit=crop&q=80&w=600"
              },
              { 
                name: "Dra. Letícia Rosa", 
                role: "Esteta Avançada", 
                specialty: "Especialista em Harmonização Facial",
                img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600"
              },
              { 
                name: "Dr. Marcos Vinícius", 
                role: "Cirurgião Dentista", 
                specialty: "Odontologia Estética e Reabilitação",
                img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600"
              }
            ].map((prof, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden mb-6 shadow-xl">
                  <img 
                    src={prof.img} 
                    alt={prof.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h4 className="text-2xl font-serif text-brand-ink mb-1">{prof.name}</h4>
                <p className="text-brand-gold font-bold text-xs uppercase tracking-widest mb-2">{prof.role}</p>
                <p className="text-brand-muted text-sm">{prof.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prova Social & Autoridade */}
      <section className="py-24 bg-brand-beige">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle="Depoimentos" title="O que dizem nossos pacientes" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Mariana Silva", text: "Atendimento acolhedor e profissional. Me senti segura desde o primeiro contato com a equipe de estética.", role: "Paciente de Estética" },
              { name: "Ricardo Oliveira", text: "O tratamento para ansiedade mudou minha vida. O psicólogo é extremamente técnico e humano.", role: "Paciente de Psicologia" },
              { name: "Ana Paula Costa", text: "Fiz harmonização facial e o resultado foi super natural, exatamente como eu queria. Recomendo muito!", role: "Paciente de Harmonização" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-lg border border-brand-gold/5">
                <div className="flex text-brand-gold mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-brand-ink italic mb-6 leading-relaxed">"{item.text}"</p>
                <div>
                  <p className="font-bold text-brand-ink">{item.name}</p>
                  <p className="text-xs text-brand-gold uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bloco de Conversão (Estilo LP) */}
      <section className="py-24 bg-brand-ink text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif mb-8">Agende seu atendimento de forma rápida e sem burocracia</h2>
            <p className="text-xl text-brand-gold-light mb-12 leading-relaxed">
              Fale agora com nossa equipe e descubra o melhor tratamento para você. Atendimento personalizado em {CIDADE}.
            </p>
            <div className="flex flex-col items-center space-y-4">
              <CTAButton className="bg-brand-gold hover:bg-white hover:text-brand-ink w-full sm:w-auto text-lg py-6">
                Falar no WhatsApp agora
              </CTAButton>
              <p className="text-sm text-brand-muted">Resposta imediata em horário comercial</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - SEO + Conversão */}
      <section id="faq" className="py-24 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionTitle subtitle="Dúvidas Frequentes" title="Tudo o que você precisa saber" />
              <p className="text-brand-muted text-lg mb-8 leading-relaxed">
                Separamos as principais perguntas que recebemos para ajudar você a tomar a melhor decisão para sua saúde e autoestima.
              </p>
              <div className="bg-brand-rose p-8 rounded-3xl border border-brand-gold/10">
                <h4 className="text-xl font-serif text-brand-ink mb-4">Ainda tem dúvidas?</h4>
                <p className="text-brand-muted mb-6">Nossa equipe está pronta para te atender e tirar qualquer dúvida específica.</p>
                <CTAButton secondary className="w-full">Chamar no WhatsApp</CTAButton>
              </div>
            </div>
            
            <div className="space-y-2">
              <FAQItem 
                question="Quanto custa o Botox?" 
                answer="O valor do Botox depende da quantidade de unidades necessárias para o seu caso específico. Realizamos uma avaliação detalhada para entender suas necessidades e garantir um resultado natural e seguro." 
              />
              <FAQItem 
                question="Psicólogo funciona mesmo?" 
                answer="Sim! A psicoterapia é baseada em evidências científicas e ajuda a desenvolver ferramentas para lidar com emoções, traumas e comportamentos, promovendo uma vida mais equilibrada e saudável." 
              />
              <FAQItem 
                question="Quanto tempo dura o preenchimento labial?" 
                answer="Em média, o preenchimento labial com ácido hialurônico dura de 6 a 12 meses, dependendo do metabolismo de cada paciente e do produto utilizado." 
              />
              <FAQItem 
                question="Precisa de avaliação antes dos procedimentos?" 
                answer="Sim, a avaliação é fundamental. Nela, nossos especialistas analisam seu histórico, expectativas e biotipo para indicar o tratamento mais seguro e eficaz para você." 
              />
              <FAQItem 
                question="A clínica aceita convênios?" 
                answer="Trabalhamos principalmente com atendimentos particulares e sistema de reembolso. Entre em contato para que possamos te orientar sobre como utilizar seu convênio através do reembolso." 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-beige pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="text-2xl font-serif font-bold tracking-wider text-brand-gold mb-6">
                MULTCARE
              </div>
              <p className="text-brand-muted text-sm leading-relaxed">
                Clínica Multidisciplinar em {CIDADE}. Especialistas em Psicologia, Estética Avançada e Odontologia. Cuidado completo para você.
              </p>
            </div>
            
            <div>
              <h5 className="font-serif text-lg mb-6">Contato</h5>
              <ul className="space-y-4 text-sm text-brand-muted">
                <li className="flex items-center space-x-3">
                  <Phone size={16} className="text-brand-gold" />
                  <span>(00) 00000-0000</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Instagram size={16} className="text-brand-gold" />
                  <span>@multcareclinica</span>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-serif text-lg mb-6">Onde Estamos</h5>
              <ul className="space-y-4 text-sm text-brand-muted">
                <li className="flex items-start space-x-3">
                  <MapPin size={16} className="text-brand-gold mt-1 shrink-0" />
                  <span>Rua Principal, 1000 - {CIDADE}<br />Bairro Nobre - CEP 00000-000</span>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-serif text-lg mb-6">Links Rápidos</h5>
              <ul className="space-y-2 text-sm text-brand-muted">
                <li><a href="#sobre" className="hover:text-brand-gold">Sobre Nós</a></li>
                <li><a href="#servicos" className="hover:text-brand-gold">Nossos Serviços</a></li>
                <li><a href="#faq" className="hover:text-brand-gold">Dúvidas Frequentes</a></li>
                <li><a href={WHATSAPP_LINK} className="hover:text-brand-gold">Agendar Consulta</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-brand-muted">
              © 2026 Multcare Clínica. Todos os direitos reservados. Clínica Estética e Psicologia em {CIDADE}.
            </p>
            <div className="flex space-x-6 text-xs text-brand-muted">
              <a href="#" className="hover:text-brand-gold">Política de Privacidade</a>
              <a href="#" className="hover:text-brand-gold">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed WhatsApp Button */}
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center whatsapp-float"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  );
}
