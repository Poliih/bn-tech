import React, { useState, useEffect } from 'react';
import './App.css';

const WHATSAPP_NUMBER = '556298518412';

const Icon = ({ path, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    {path}
  </svg>
);

const Icons = {
  code: <Icon path={<><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>} />,
  globe: <Icon path={<><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>} />,
  smartphone: <Icon path={<><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></>} />,
  zap: <Icon path={<><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>} />,
  check: <Icon path={<><polyline points="20 6 9 17 4 12" /></>} />,
  arrowRight: <Icon path={<><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>} />,
  monitor: <Icon path={<><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></>} />,
  layers: <Icon path={<><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>} />,
  database: <Icon path={<><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></>} />,
  message: <Icon path={<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>} />,
  menu: <Icon path={<><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>} />,
  close: <Icon path={<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>} />,
  star: <Icon path={<><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></>} />,
  clock: <Icon path={<><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>} />,
  shield: <Icon path={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>} />,
  trending: <Icon path={<><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></>} />,
  chevron: <Icon path={<><polyline points="6 9 12 15 18 9" /></>} />,
  layout: <Icon path={<><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></>} />,
  cpu: <Icon path={<><rect x="4" y="4" width="16" height="16" rx="2" ry="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" /></>} />,
  cart: <Icon path={<><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>} />,
  whatsapp: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  ),
};

const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Vi o site da BN Tech e quero fazer um orçamento.')}`;


const Nav = () => {
  const [open, setOpen] = useState(false);
  const links = [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Processo', href: '#processo' },
    { label: 'Investimento', href: '#investimento' },
    { label: 'Dúvidas', href: '#faq' },
  ];

  return (
    <nav className="bn-nav">
      <a href="#" className="bn-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <img src="/bn.svg" alt="Ícone BN Tech" style={{ width: '55px', height: '55px', borderRadius: '8px' }} />
        <span>Tech</span>
      </a>

      <button className="bn-menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
        {open ? Icons.close : Icons.menu}
      </button>

      <ul className={`bn-nav-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
        ))}
        <li><a href={waLink} target="_blank" rel="noreferrer" className="bn-nav-cta">Fazer orçamento</a></li>
      </ul>
    </nav>
  );
};

const Hero = () => (
  <section className="bn-hero">
    <div className="bn-hero-badge">
      <span className="bn-pulse" /> Sites e sistemas que convertem
    </div>
    <h1 className="bn-hero-title">
      Sua empresa online<br />
      <span>para vender mais</span>
    </h1>
    <p className="bn-hero-sub">
      Landing pages de alta conversão, sites institucionais com design premium e software personalizado sob medida. Da ideia ao ar, sem enrolação.
    </p>
    <div className="bn-hero-actions">
      <a href={waLink} target="_blank" rel="noreferrer" className="bn-btn bn-btn-primary bn-btn-lg">
        {Icons.whatsapp} Fazer orçamento
      </a>
      <a href="#projetos" className="bn-btn bn-btn-ghost bn-btn-lg">
        Ver projetos entregues
      </a>
    </div>

    <div className="bn-hero-trust">
      <div className="bn-trust-item">{Icons.check} Entrega ágil</div>
      <div className="bn-trust-item">{Icons.check} Design Exclusivo</div>
      <div className="bn-trust-item">{Icons.check} Alta Performance</div>
    </div>
  </section>
);

const Services = () => {
  const items = [
    { icon: Icons.layout, title: 'Landing Pages', desc: 'Página única, rápida e otimizada para campanhas. Foco total em converter visitantes em leads ou vendas.' },
    { icon: Icons.monitor, title: 'Sites Institucionais', desc: 'Presença digital profissional que transmite credibilidade. Design exclusivo, responsivo e preparado para SEO.' },
    { icon: Icons.cpu, title: 'Software Personalizado', desc: 'Sistemas web sob medida para automatizar processos, gerenciar dados e escalar sua operação.' },
    // { icon: Icons.cart, title: 'E-commerce', desc: 'Loja virtual completa com painel administrativo, controle de estoque e integração com meios de pagamento.' },
  ];

  return (
    <section id="servicos" className="bn-section">
      <div className="bn-section-label">O que fazemos</div>
      <h2 className="bn-section-title">Soluções digitais que geram resultado</h2>
      <div className="bn-services-grid">
        {items.map((s, i) => (
          <div className="bn-card-base" key={i}>
            <div className="bn-service-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Differentials = () => {
  const items = [
    { icon: Icons.clock, title: 'Entrega ágil', desc: 'Prazos realistas e cumpridos. Você acompanha cada etapa do desenvolvimento.' },
    { icon: Icons.code, title: 'Código limpo', desc: 'Sem templates genéricos nem construtores engessados. Performance e flexibilidade totais.' },
    { icon: Icons.trending, title: 'Foco em conversão', desc: 'Cada elemento é pensado para guiar o usuário até a ação: comprar, ligar ou preencher.' },
    { icon: Icons.shield, title: 'Suporte pós-entrega', desc: 'Não te abandonamos no ar. Ajustes, treinamento e manutenção quando precisar.' },
  ];

  return (
    <section id="diferenciais" className="bn-section">
      <div className="bn-section-label">Diferenciais</div>
      <h2 className="bn-section-title">Por que escolher a BN Tech?</h2>
      <div className="bn-diff-grid">
        {items.map((d, i) => (
          <div className="bn-card-base" key={i}>
            <div className="bn-diff-icon">{d.icon}</div>
            <h3>{d.title}</h3>
            <p>{d.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { num: '01', title: 'Briefing', desc: 'Entendemos seu negócio, público e objetivos em uma conversa rápida e direta.' },
    { num: '02', title: 'Proposta', desc: 'Você recebe o escopo, prazo e investimento bem definidos. Sem surpresas.' },
    { num: '03', title: 'Desenvolvimento', desc: 'Criamos a UI e programamos tudo, com atualizações semanais do progresso.' },
    { num: '04', title: 'Deploy', desc: 'Colocamos no ar, otimizamos o SEO técnico e liberamos seu painel de controle.' },
  ];

  return (
    <section id="processo" className="bn-section">
      <div className="bn-section-label">Como funciona</div>
      <h2 className="bn-section-title">Do zero ao ar em 4 passos</h2>
      <div className="bn-process-list">
        {steps.map((s, i) => (
          <div className="bn-process-step" key={i}>
            <span className="bn-process-num">{s.num}</span>
            <div className="bn-process-body">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Portfolio = () => {
  const cases = [
    { cat: 'Landing Page', title: 'Escritório de Advocacia', desc: 'Página focada em captura de leads com formulário otimizado e design imersivo.', tags: ['React', 'Framer Motion', 'SEO'] },
    { cat: 'Site Institucional', title: 'Clínica Odontológica', desc: 'Site corporativo com agendamento direto e prova social em alta resolução.', tags: ['Vue.js', 'Tailwind', 'API'] },
    { cat: 'Dashboard', title: 'Plataforma de Gestão', desc: 'Interface de usuário customizada para visualização de dados do setor de energia.', tags: ['Vue.js', 'UI/UX', 'Charts'] },
    { cat: 'Landing Page', title: 'Lançamento Imobiliário', desc: 'Captação agressiva com tour virtual e formulários multietapa inteligentes.', tags: ['Conversão', 'Performance'] },
    { cat: 'Site Institucional', title: 'Escritório de Arquitetura', desc: 'Portfólio visual de altíssimo padrão com navegação fluida e galeria moderna.', tags: ['Next.js', 'Minimalismo'] },
    { cat: 'Software', title: 'Sistema de Logística', desc: 'Painel administrativo e infraestrutura backend para controle de rotas em tempo real.', tags: ['Laravel', 'Microserviços'] },
  ];

  return (
    <section id="projetos" className="bn-section">
      <div className="bn-section-label">Portfólio</div>
      <h2 className="bn-section-title">Projetos em destaque</h2>
      <div className="bn-portfolio-grid">
        {cases.map((c, i) => (
          <div className="bn-card-base" key={i}>
            <span className="bn-case-cat">{c.cat}</span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <div className="bn-case-tags">
              {c.tags.map(t => <span key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: 'Landing Page',
      tagline: 'Para lançamentos e captura rápida',
      features: [
        'Design limpo e focado em conversão',
        'Estrutura em página única (One-Page)',
        '100% Responsivo e Alta Velocidade',
        'Botão do WhatsApp flutuante',
        'Formulário inteligente',
        'Hospedagem e certificado de segurança',
      ],
      note: 'Ideal para validar ofertas e escalar tráfego.',
      cta: 'Quero minha Landing Page',
      highlight: false,
    },
    {
      name: 'Institucional',
      tagline: 'Presença digital completa e robusta',
      features: [
        'Todas as vantagens da Landing Page',
        'Até 6 páginas internas estruturadas',
        'Animações premium sob medida',
        'Integração com Google Meu Negócio',
        'Formulários personalizados para captação de leads',
        'Envio automático das mensagens para seu e-mail',
        'Otimização avançada de SEO on-page',
      ],
      note: 'O padrão ouro para empresas se destacarem.',
      cta: 'Quero meu Site Institucional',
      highlight: true,
    },
    {
      name: 'Sob Medida',
      tagline: 'Sistemas e regras de negócio exclusivas',
      features: [
        'Desenvolvimento do zero',
        'Painel administrativo completo',
        'Integração com APIs e CRMs',
        'Níveis de acesso e autenticação',
        'Arquitetura em nuvem escalável',
      ],
      note: 'Análise de escopo detalhada antes do orçamento.',
      cta: 'Falar com especialista',
      highlight: false,
    },
  ];

  return (
    <section id="investimento" className="bn-section">
      <div className="bn-section-label">Investimento</div>
      <h2 className="bn-section-title">Soluções na medida para sua escala</h2>
      <div className="bn-pricing-grid">
        {plans.map((p, i) => (
          <div className={`bn-card-base bn-pricing-card ${p.highlight ? 'highlight' : ''}`} key={i}>
            {p.highlight && <div className="bn-pricing-badge">Mais escolhido</div>}
            <h3>{p.name}</h3>
            <p className="bn-pricing-tagline">{p.tagline}</p>
            <ul>
              {p.features.map((f, j) => (
                <li key={j}>{Icons.check} {f}</li>
              ))}
            </ul>
            <p className="bn-pricing-note">{p.note}</p>
            <a href={waLink} target="_blank" rel="noreferrer" className={`bn-btn bn-btn-block ${p.highlight ? 'bn-btn-primary' : 'bn-btn-ghost'}`}>
              {p.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
const FAQ = () => {

  const [open, setOpen] = useState(0);

  const items = [

    {
      q: 'Quanto tempo leva para ficar pronto?',
      a: 'Landing pages geralmente levam de 7 a 15 dias úteis. Sites institucionais levam em média de 15 a 30 dias úteis. Projetos sob medida possuem prazo definido de acordo com o escopo e a complexidade.'
    },

    {
      q: 'O que preciso fornecer para começar o projeto?',
      a: 'Precisaremos das informações da empresa, textos, imagens, logotipo, serviços, contatos e outros materiais necessários. Após o briefing, orientamos você sobre tudo o que precisa ser enviado.'
    },

    {
      q: 'Vocês cuidam da hospedagem e domínio?',
      a: 'Sim. Podemos cuidar de toda a configuração necessária para colocar o projeto no ar, incluindo hospedagem, domínio, certificado SSL e DNS. O domínio e a hospedagem são contratados e pagos pelo cliente, garantindo que tudo fique registrado em seu próprio nome.'
    },

    {
      q: 'Consigo editar textos e imagens depois?',
      a: 'Os sites dos planos padrão não possuem painel administrativo. Caso precise alterar textos, imagens ou outras informações, as alterações podem ser solicitadas após a entrega.'
    },

    {
      q: 'Posso solicitar alterações durante o desenvolvimento?',
      a: 'Sim. O projeto passa por etapas de revisão e aprovação. Alterações que estejam dentro do escopo contratado são realizadas normalmente. Novas funcionalidades ou mudanças que alterem significativamente o projeto podem gerar custos adicionais.'
    },

    {
      q: 'As páginas são otimizadas para o Google?',
      a: 'Sim. Os projetos incluem uma estrutura inicial de SEO, com boas práticas de títulos, descrições, hierarquia de conteúdo, desempenho e estrutura técnica. Otimizações avançadas de SEO podem ser contratadas separadamente.'
    },

    {
      q: 'O site funciona em celulares e tablets?',
      a: 'Sim. Todos os projetos são desenvolvidos com layout responsivo, adaptando a experiência para celulares, tablets e computadores.'
    },

    {
      q: 'Vocês oferecem manutenção depois da entrega?',
      a: 'Sim. Podemos realizar alterações, atualizações, correções e melhorias após a entrega. Para necessidades recorrentes, também podemos oferecer um plano de manutenção e evolução do projeto.'
    },

  ];

  return (
    <section id="faq" className="bn-section">
      <div className="bn-section-label">Dúvidas</div>
      <h2 className="bn-section-title">Perguntas frequentes</h2>
      <div className="bn-faq-list">
        {items.map((item, i) => (
          <div className={`bn-faq-item ${open === i ? 'open' : ''}`} key={i}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>
              {item.q}
              <span className="bn-faq-icon">{Icons.chevron}</span>
            </button>
            <div className="bn-faq-answer"><br/>{item.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="bn-section bn-cta-final">
    <h2>Pronto para elevar o nível da sua marca?</h2>
    <p>Agende um bate-papo sem compromisso. Entregamos design de alto padrão e código que performa.</p>
    <a href={waLink} target="_blank" rel="noreferrer" className="bn-btn bn-btn-primary bn-btn-lg">
      {Icons.whatsapp} Iniciar meu projeto
    </a>
  </section>
);

const Footer = () => (
  <footer className="bn-footer">
    <div className="bn-footer-top">
      <div className="bn-footer-brand">
        <div className="bn-logo">BN<span>Tech</span></div>
        <p>Interfaces premium. Engenharia robusta. O parceiro digital que sua empresa merece.</p>
      </div>
      <div className="bn-footer-links">
        <a href="#servicos">Serviços</a>
        <a href="#projetos">Portfólio</a>
        <a href="#investimento">Investimento</a>
        <a href={waLink} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </div>
    <div className="bn-footer-bottom">
      <span>© {new Date().getFullYear()} BN Tech. Todos os direitos reservados.</span>
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <a href={waLink} target="_blank" rel="noreferrer" className="bn-float-wa" aria-label="WhatsApp" title="Iniciar conversa">
    {Icons.whatsapp}
  </a>
);

export default function BNTech() {
  useEffect(() => { document.title = 'BN Tech — Design & Desenvolvimento'; }, []);
  return (
    <>
      <div className="bn-noise" />
      <div className="bn-glow-blob blob-1" />
      <div className="bn-glow-blob blob-2" />
      <Nav />
      <Hero />
      <Services />
      <Differentials />
      <Process />
      <Portfolio />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}