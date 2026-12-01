"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Leaf, Layers3, Ruler,
  ShieldCheck, Instagram, MessageCircle, ChevronDown
} from "lucide-react";

const solutions = [
  {
    number: "01",
    title: "Fachadas",
    text: "Texturas e acabamentos que valorizam volumes e reforçam a identidade arquitetônica.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85",
    alt: "Fachada contemporânea com materiais naturais"
  },
  {
    number: "02",
    title: "Decks",
    text: "Superfícies para áreas externas que equilibram conforto, estética e funcionalidade.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",
    alt: "Terraço contemporâneo com deck"
  },
  {
    number: "03",
    title: "Ripados e revestimentos",
    text: "Ritmo, profundidade e personalidade para espaços internos e externos.",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1100&q=85",
    alt: "Interior contemporâneo com revestimentos em madeira"
  },
  {
    number: "04",
    title: "Sistemas HPL e WPC",
    text: "Materiais e sistemas para projetos que pedem especificação técnica e acabamento cuidadoso.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=85",
    alt: "Arquitetura residencial moderna"
  }
];

const benefits = [
  { icon: Leaf, title: "Escolhas conscientes", text: "Materiais selecionados considerando aplicação, uso e especificações de cada projeto." },
  { icon: Ruler, title: "Orientação técnica", text: "Apoio para avaliar soluções, acabamentos e necessidades de instalação." },
  { icon: Layers3, title: "Estética integrada", text: "Soluções que conversam com a arquitetura e a identidade de cada ambiente." },
  { icon: ShieldCheck, title: "Atenção aos detalhes", text: "Cuidado com especificação, planejamento e qualidade de execução." }
];

function whatsappUrl(message: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (!number) return "#contato";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const project = String(data.get("project") || "");
    const message = `Olá! Meu nome é ${name}. E-mail: ${email}. Meu projeto: ${project}`;
    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    if (number) {
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      setFormSent(true);
    } else {
      setFormSent(true);
    }
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a href="#inicio" className="brand" aria-label="Eco Wood Soul - início" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /><b /></span>
          <span className="brand-copy"><strong>ECO WOOD SOUL</strong><small>SOLUÇÕES ARQUITETÔNICAS</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
          <a href="#inicio" onClick={closeMenu}>Início</a>
          <a href="#solucoes" onClick={closeMenu}>Soluções</a>
          <a href="#diferenciais" onClick={closeMenu}>Diferenciais</a>
          <a href="#projetos" onClick={closeMenu}>Projetos</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
          <a className="nav-cta" href={whatsappUrl("Olá! Gostaria de conversar sobre um projeto.")}> <MessageCircle size={16} /> Solicitar orçamento</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" role="img" aria-label="Casa contemporânea integrada à paisagem natural" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">NATUREZA · DESIGN · DURABILIDADE</p>
          <h1>A beleza da madeira.<br /><em>A inteligência da tecnologia.</em></h1>
          <p className="hero-description">Soluções arquitetônicas em WPC, HPL e revestimentos para projetos que valorizam estética, funcionalidade e personalidade.</p>
          <a className="button button-sand" href="#contato">Vamos conversar sobre seu projeto <ArrowRight size={17} /></a>
          <div className="hero-tags"><span>Fachadas</span><span>Decks</span><span>Ripados</span><span>Revestimentos</span></div>
        </div>
        <span className="hero-index">01 / 04</span>
      </section>

      <section className="intro section-wrap">
        <div className="intro-heading">
          <p className="eyebrow">A ECO WOOD SOUL</p>
          <h2>Projetos exigem mais do que bons materiais. <em>Exigem boas escolhas.</em></h2>
        </div>
        <div className="intro-copy">
          <p>Conectamos materiais, tecnologia e conhecimento técnico para ajudar a transformar fachadas, decks e ambientes com soluções alinhadas à arquitetura de cada projeto.</p>
          <a className="text-link" href="#diferenciais">Conheça nossa abordagem <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="solutions section-wrap" id="solucoes">
        <div className="section-heading">
          <div><p className="eyebrow">MATÉRIA, FORMA E FUNÇÃO</p><h2>Materiais que dão forma <em>à arquitetura.</em></h2></div>
          <p>Explore soluções para diferentes linguagens, ambientes e necessidades de projeto.</p>
        </div>
        <div className="solution-grid">
          {solutions.map((item) => (
            <article className="solution-card" key={item.number}>
              <a className="solution-image" href="#contato" style={{ backgroundImage: `url("${item.image}")` }} aria-label={`Conversar sobre ${item.title}`}>
                <span className="card-number">{item.number}</span><span className="card-arrow"><ArrowUpRight size={20} /></span>
              </a>
              <div className="solution-card-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto" id="diferenciais">
        <div className="manifesto-photo" role="img" aria-label="Detalhe de ripado de madeira em projeto arquitetônico" />
        <div className="manifesto-content">
          <p className="eyebrow light">NOSSA ESSÊNCIA</p>
          <h2>Arquitetura que se conecta <em>com a natureza.</em></h2>
          <p>Mais do que escolher um acabamento, cada projeto pede uma solução coerente com seu uso, sua estética e suas exigências técnicas.</p>
          <a className="button button-outline-light" href="#contato">Fale com nossa equipe <ArrowRight size={17} /></a>
        </div>
      </section>

      <section className="benefits section-wrap">
        <div className="section-heading">
          <div><p className="eyebrow">DO CONCEITO À APLICAÇÃO</p><h2>Boas escolhas em <em>cada etapa.</em></h2></div>
          <p>Uma abordagem cuidadosa para aproximar intenção arquitetônica e solução material.</p>
        </div>
        <div className="benefit-grid">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article className="benefit" key={title}><span className="benefit-icon"><Icon size={23} strokeWidth={1.5} /></span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="projects section-wrap" id="projetos">
        <div className="section-heading">
          <div><p className="eyebrow">INSPIRAÇÃO PARA SEU PROJETO</p><h2>Texturas que criam <em>atmosferas.</em></h2></div>
          <p>Uma seleção visual conceitual para apresentar possibilidades de aplicação.</p>
        </div>
        <div className="project-mosaic">
          <div className="project-large" />
          <div className="project-small project-small-one" />
          <div className="project-small project-small-two" />
        </div>
        <p className="image-note">Imagens conceituais ilustrativas. Serão substituídas por fotografias de projetos e materiais reais da Eco Wood Soul.</p>
      </section>

      <section className="process">
        <div className="section-wrap process-inner">
          <div><p className="eyebrow light">UM PROCESSO CLARO</p><h2>Do primeiro contato <em>à escolha certa.</em></h2></div>
          <ol className="process-list">
            <li><span>01</span><div><h3>Entendemos o projeto</h3><p>Conversamos sobre ambiente, dimensões, referências e expectativas.</p></div></li>
            <li><span>02</span><div><h3>Avaliamos as soluções</h3><p>Consideramos materiais, aplicações e requisitos técnicos.</p></div></li>
            <li><span>03</span><div><h3>Planejamos os próximos passos</h3><p>Alinhamos escopo, especificações e encaminhamento da proposta.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="contact section-wrap" id="contato">
        <div className="contact-copy">
          <p className="eyebrow">SEU PROJETO COMEÇA AQUI</p>
          <h2>Vamos transformar <em>sua ideia em espaço.</em></h2>
          <p>Conte um pouco sobre o que você está planejando. Nossa equipe poderá orientar os próximos passos.</p>
          <a className="contact-whatsapp" href={whatsappUrl("Olá! Gostaria de conversar sobre uma solução arquitetônica.")}><MessageCircle size={19} /> Conversar pelo WhatsApp <ArrowUpRight size={17} /></a>
          <p className="contact-small">Configure o número oficial de atendimento no arquivo .env.local antes de publicar.</p>
        </div>
        <form className="contact-form" onSubmit={submitForm}>
          <label>Seu nome<input name="name" required placeholder="Como podemos chamar você?" /></label>
          <label>Seu e-mail<input name="email" type="email" required placeholder="voce@email.com" /></label>
          <label>Conte sobre seu projeto<textarea name="project" rows={4} required placeholder="Ex.: fachada residencial, deck, revestimento..." /></label>
          <button className="button button-green" type="submit">Enviar informações <ArrowRight size={17} /></button>
          {formSent && <p className="form-feedback" role="status">Obrigado! Se o WhatsApp ainda não estiver configurado, fale com a equipe pelo canal oficial do site.</p>}
          <small>Ao enviar, você concorda em ser contatado sobre sua solicitação.</small>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a href="#inicio" className="brand brand-footer">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /><b /></span>
            <span className="brand-copy"><strong>ECO WOOD SOUL</strong><small>SOLUÇÕES ARQUITETÔNICAS</small></span>
          </a>
          <p>A beleza da madeira.<br /><em>A inteligência da tecnologia.</em></p>
          <div className="footer-links"><a href="#solucoes">Soluções</a><a href="#projetos">Projetos</a><a href="#contato">Contato</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Eco Wood Soul. Todos os direitos reservados.</span><span>Design, natureza e tecnologia.</span></div>
      </footer>
    </main>
  );
}
