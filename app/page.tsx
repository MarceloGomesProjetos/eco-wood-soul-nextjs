"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Leaf, Layers3, Ruler,
  ShieldCheck, Instagram, Facebook, Mail, MapPin, MessageCircle
} from "lucide-react";
import { contato, whatsappUrl, enderecoCompleto } from "./site-config";

const solutions = [
  {
    number: "01",
    title: "Fachadas",
    text: "Texturas e acabamentos que valorizam volumes e reforçam a identidade arquitetônica.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85",
    href: "#materiais",
  },
  {
    number: "02",
    title: "Decks",
    text: "Superfícies para áreas externas que equilibram conforto, estética e funcionalidade.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",
    href: "#materiais",
  },
  {
    number: "03",
    title: "Ripados e revestimentos",
    text: "Ritmo, profundidade e personalidade para espaços internos e externos.",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1100&q=85",
    href: "#materiais",
  },
  {
    number: "04",
    title: "Portas, portões e fachada ventilada",
    text: "Sistemas sob medida revestidos com o mesmo material do projeto, com instalação da nossa equipe.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=85",
    href: "#sistemas",
  }
];

const materials = [
  { code: "WPC", name: "Wood Plastic Composite", text: "Compósito de madeira e polímero para decks, fachadas e ripados, em áreas internas e externas." },
  { code: "APC", name: "Alumínio Plástico Composite", text: "Alumínio revestido com lâmina de madeira ecológica: a leveza e a precisão do alumínio com o visual da madeira." },
  { code: "HPL", name: "High Pressure Laminate", text: "Laminado de alta pressão para fachadas e revestimentos que pedem acabamento uniforme." }
];

const systems = [
  { title: "Porta camarão", text: "Folhas articuladas que se recolhem e liberam o vão inteiro." },
  { title: "Porta de correr", text: "Folhas deslizantes que integram ambientes sem ocupar área de abertura." },
  { title: "Porta pivotante e de giro externo", text: "Portas de grande formato, com eixo pivotante ou abertura para fora." },
  { title: "Portões", text: "Portões revestidos que seguem a mesma linguagem da fachada." },
  { title: "Fachada ventilada", text: "Revestimento fixado com afastamento da parede, formando uma câmara de ar." }
];

const labor = ["Usinagem", "Instalação na obra", "Montagem dos sistemas", "Aplicação dos revestimentos"];

const benefits = [
  { icon: Leaf, title: "Escolhas conscientes", text: "Materiais selecionados considerando aplicação, uso e especificações de cada projeto." },
  { icon: Ruler, title: "Orientação técnica", text: "Apoio para avaliar soluções, acabamentos e necessidades de instalação." },
  { icon: Layers3, title: "Estética integrada", text: "Soluções que conversam com a arquitetura e a identidade de cada ambiente." },
  { icon: ShieldCheck, title: "Atenção aos detalhes", text: "Cuidado com especificação, planejamento e qualidade de execução." }
];

const partners = ["Yardcom", "Rushil"];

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
    if (contato.whatsapp) {
      window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    }
    setFormSent(true);
  }

  const closeMenu = () => setMenuOpen(false);
  const endereco = enderecoCompleto();

  return (
    <main>
      <header className="site-header">
        <a href="#inicio" className="brand" aria-label="Eco Wood Soul - início" onClick={closeMenu}>
          <img className="brand-symbol" src="/brand/simbolo-eco-wood-soul.png" alt="" width={192} height={191} />
          <span className="brand-copy"><strong>ECO WOOD SOUL</strong></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
          <a href="#inicio" onClick={closeMenu}>Início</a>
          <a href="#solucoes" onClick={closeMenu}>Soluções</a>
          <a href="#materiais" onClick={closeMenu}>Materiais</a>
          <a href="#sistemas" onClick={closeMenu}>Sistemas</a>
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
          <p className="hero-description">Soluções arquitetônicas em WPC, APC e HPL, com sistemas de portas, portões e fachada ventilada e instalação em todo o Brasil.</p>
          <a className="button button-sand" href="#contato">Vamos conversar sobre seu projeto <ArrowRight size={17} /></a>
          <div className="hero-tags"><span>Fachadas</span><span>Decks</span><span>Revestimentos</span><span>Portas e portões</span></div>
        </div>
        <span className="hero-index">01 / 04</span>
      </section>

      <section className="intro section-wrap">
        <div className="intro-heading">
          <p className="eyebrow">A ECO WOOD SOUL</p>
          <h2>Projetos exigem mais do que bons materiais. <em>Exigem boas escolhas.</em></h2>
        </div>
        <div className="intro-copy">
          <p>Conectamos materiais, sistemas e mão de obra própria para transformar fachadas, decks e ambientes com soluções alinhadas à arquitetura de cada projeto.</p>
          <a className="text-link" href="#diferenciais">Conheça nossa abordagem <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="solutions section-wrap" id="solucoes">
        <div className="section-heading">
          <div><p className="eyebrow">MATÉRIA, FORMA E FUNÇÃO</p><h2>Soluções que dão forma <em>à arquitetura.</em></h2></div>
          <p>Revestimentos e sistemas para diferentes linguagens, ambientes e necessidades de projeto.</p>
        </div>
        <div className="solution-grid">
          {solutions.map((item) => (
            <article className="solution-card" key={item.number}>
              <a className="solution-image" href={item.href} style={{ backgroundImage: `url("${item.image}")` }} aria-label={`Saiba mais sobre ${item.title}`}>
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

      <section className="materials section-wrap" id="materiais">
        <div className="section-heading">
          <div><p className="eyebrow">MATERIAIS</p><h2>Três revestimentos, <em>uma mesma linguagem.</em></h2></div>
          <p>A estética da madeira com materiais pensados para durar e exigir pouca manutenção.</p>
        </div>
        <div className="material-grid">
          {materials.map((item) => (
            <article className="material" key={item.code}>
              <span className="material-code">{item.code}</span>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="systems" id="sistemas">
        <div className="section-wrap systems-inner">
          <div className="systems-copy">
            <p className="eyebrow light">SISTEMAS E INSTALAÇÃO</p>
            <h2>Sistemas que <em>completam o projeto.</em></h2>
            <div className="labor">
              <h3>Mão de obra própria</h3>
              <ul>{labor.map((item) => <li key={item}>{item}</li>)}</ul>
              <p>Atendemos em todo o Brasil.</p>
              <a className="button button-sand" href={whatsappUrl("Olá! Gostaria de um orçamento de sistema e instalação.")}>Solicitar orçamento de instalação <ArrowRight size={17} /></a>
            </div>
          </div>
          <ol className="process-list">
            {systems.map((item, index) => (
              <li key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>
            ))}
          </ol>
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

      <section className="partners section-wrap" aria-label="Marcas parceiras">
        <p className="eyebrow">MARCAS PARCEIRAS</p>
        <div className="partner-row">
          {partners.map((name) => <span className="partner-name" key={name}>{name}</span>)}
        </div>
        <p className="partner-note">Somos distribuidores exclusivos das marcas Yardcom e Rushil.</p>
      </section>

      <section className="process">
        <div className="section-wrap process-inner">
          <div><p className="eyebrow light">UM PROCESSO CLARO</p><h2>Do primeiro contato <em>à escolha certa.</em></h2></div>
          <ol className="process-list">
            <li><span>01</span><div><h3>Entendemos o projeto</h3><p>Conversamos sobre ambiente, dimensões, referências e expectativas.</p></div></li>
            <li><span>02</span><div><h3>Avaliamos as soluções</h3><p>Consideramos materiais, sistemas, aplicações e requisitos técnicos.</p></div></li>
            <li><span>03</span><div><h3>Executamos com equipe própria</h3><p>Usinagem, montagem e instalação na obra, em todo o Brasil.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="contact section-wrap" id="contato">
        <div className="contact-copy">
          <p className="eyebrow">SEU PROJETO COMEÇA AQUI</p>
          <h2>Vamos transformar <em>sua ideia em espaço.</em></h2>
          <p>Conte um pouco sobre o que você está planejando. Nossa equipe poderá orientar os próximos passos.</p>
          {contato.whatsapp && <a className="contact-whatsapp" href={whatsappUrl("Olá! Gostaria de conversar sobre uma solução arquitetônica.")}><MessageCircle size={19} /> Conversar pelo WhatsApp <ArrowUpRight size={17} /></a>}
          <ul className="contact-list">
            {contato.email && <li><Mail size={16} /><a href={`mailto:${contato.email}`}>{contato.email}</a></li>}
            {endereco && <li><MapPin size={16} /><span>{endereco}</span></li>}
            {contato.instagram && <li><Instagram size={16} /><a href={contato.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>}
            {contato.facebook && <li><Facebook size={16} /><a href={contato.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>}
          </ul>
        </div>
        <form className="contact-form" onSubmit={submitForm}>
          <label>Seu nome<input name="name" required placeholder="Como podemos chamar você?" /></label>
          <label>Seu e-mail<input name="email" type="email" required placeholder="voce@email.com" /></label>
          <label>Conte sobre seu projeto<textarea name="project" rows={4} required placeholder="Ex.: fachada ventilada, deck, porta camarão..." /></label>
          <button className="button button-green" type="submit">Enviar informações <ArrowRight size={17} /></button>
          {formSent && <p className="form-feedback" role="status">{contato.whatsapp ? "Obrigado! Abrimos o WhatsApp com a sua mensagem." : `Obrigado! Fale com a equipe pelo e-mail ${contato.email}.`}</p>}
          <small>Ao enviar, você concorda em ser contatado sobre sua solicitação.</small>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a href="#inicio" className="brand brand-footer" aria-label="Eco Wood Soul - início">
            <img className="brand-logo-full" src="/brand/logo-eco-wood-soul-claro.png" alt="Eco Wood Soul" width={192} height={214} />
          </a>
          <p>A beleza da madeira.<br /><em>A inteligência da tecnologia.</em></p>
          <div className="footer-links">
            <a href="#solucoes">Soluções</a><a href="#materiais">Materiais</a><a href="#sistemas">Sistemas</a><a href="#contato">Contato</a>
            {contato.instagram && <a href={contato.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={16} /></a>}
            {contato.facebook && <a href={contato.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={16} /></a>}
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Eco Wood Soul. Todos os direitos reservados.</span>{endereco && <span>{endereco}</span>}</div>
      </footer>
    </main>
  );
}
