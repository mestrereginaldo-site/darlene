import { Scale, ArrowUp, Phone, Mail } from 'lucide-react';

const footerLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Calculadoras', href: '#calculadoras' },
  { label: 'Contato', href: '#contato' },
];

const areasLinks = [
  'Aposentadoria',
  'Direito Trabalhista',
  'Revisão de Benefícios',
  'Pensão por Morte',
  'BPC/LOAS',
  'Auxílio-Doença',
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0a1628] border-t border-[rgba(200,169,110,0.15)]">
      {/* Gold accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-[#c8a96e]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Scale className="w-6 h-6 text-[#c8a96e]" />
              <span className="font-display text-2xl text-[#c8a96e] tracking-wide">
                Darlene
              </span>
            </div>
            <p className="text-sm text-[rgba(240,235,224,0.5)] font-body leading-relaxed mb-6">
              Advocacia especializada em Direito Previdenciário e Trabalhista. 
              Compromisso com a justiça e a transformação de vidas há mais de 15 anos.
            </p>
            <div className="space-y-2">
              <a
                href="https://wa.me/5571999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[rgba(240,235,224,0.5)] hover:text-[#c8a96e] transition-colors font-body"
              >
                <Phone className="w-4 h-4" />
                (71) 99999-9999
              </a>
              <a
                href="mailto:contato@darleneadvocacia.com.br"
                className="flex items-center gap-2 text-sm text-[rgba(240,235,224,0.5)] hover:text-[#c8a96e] transition-colors font-body"
              >
                <Mail className="w-4 h-4" />
                contato@darleneadvocacia.com.br
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-display text-sm text-[#c8a96e] uppercase tracking-[0.15em] mb-6">
              Navegação
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-[rgba(240,235,224,0.5)] hover:text-[#c8a96e] transition-colors font-body"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas Links */}
          <div>
            <h4 className="font-display text-sm text-[#c8a96e] uppercase tracking-[0.15em] mb-6">
              Áreas de Atuação
            </h4>
            <ul className="space-y-3">
              {areasLinks.map((area) => (
                <li key={area}>
                  <a
                    href="#areas"
                    onClick={(e) => handleLinkClick(e, '#areas')}
                    className="text-sm text-[rgba(240,235,224,0.5)] hover:text-[#c8a96e] transition-colors font-body"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Column */}
          <div>
            <h4 className="font-display text-sm text-[#c8a96e] uppercase tracking-[0.15em] mb-6">
              Precisa de Ajuda?
            </h4>
            <p className="text-sm text-[rgba(240,235,224,0.5)] font-body leading-relaxed mb-6">
              Não espere mais para fazer valer seus direitos. Entre em contato agora 
              para uma consulta inicial.
            </p>
            <a
              href="https://wa.me/5571999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              <Phone className="w-4 h-4" />
              Fale Comigo
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[rgba(200,169,110,0.1)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[rgba(240,235,224,0.35)] font-body text-center sm:text-left">
            &copy; {new Date().getFullYear()} Darlene Advocacia. Todos os direitos reservados. 
            OAB/BA. Site informativo, não constitui advice jurídico.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-[rgba(240,235,224,0.35)] hover:text-[#c8a96e] transition-colors font-body group"
          >
            Voltar ao topo
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
