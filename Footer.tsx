import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Landmark,
  HardHat,
  SearchCheck,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  ArrowRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const areas = [
  {
    icon: Landmark,
    title: 'Aposentadoria e Previdência Social',
    description:
      'Aposentadoria por tempo de contribuição, idade, invalidez e especial. Análise do melhor momento para requerer seu benefício com o valor mais vantajoso.',
    image: '/area-previdencia.jpg',
  },
  {
    icon: HardHat,
    title: 'Direito Trabalhista',
    description:
      'Rescisão indireta, reconhecimento de vínculo empregatício, horas extras, adicional de insalubridade e periculosidade. Defesa completa dos direitos do trabalhador.',
    image: '/area-trabalhista.jpg',
  },
  {
    icon: SearchCheck,
    title: 'Revisão de Benefícios',
    description:
      'Revisão da vida toda, revisão do art. 29, benefício majorado e cálculo de RMI. Verificamos se você tem direito a receber valores maiores do que está recebendo.',
    image: '/area-revisao.jpg',
  },
  {
    icon: HeartHandshake,
    title: 'Pensão por Morte',
    description:
      'Concessão e manutenção de pensão por morte urbana e rural. Amparo ao segurado e seus dependentes nos momentos mais difíceis.',
    image: '/area-pensao.jpg',
  },
  {
    icon: ShieldCheck,
    title: 'BPC/LOAS',
    description:
      'Benefício de Prestação Continuada para idosos a partir de 65 anos e pessoas com deficiência de baixa renda. Acompanhamento completo do requerimento.',
    image: '/area-bpc.jpg',
  },
  {
    icon: Stethoscope,
    title: 'Auxílio-Doença e Aposentadoria por Invalidez',
    description:
      'Auxílio-doença comum e acidentário, aposentadoria por invalidez e auxílio-acidente. Garantia de seus direitos quando a saúde não permite mais o trabalho.',
    image: '/area-invalidez.jpg',
  },
];

export default function AreasAtuacao() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger animation for cards
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="areas"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#faf8f4]"
    >
      {/* Gold accent line top */}
      <div className="gold-divider absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-[#c8a96e] origin-center" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20 animate-section">
          <span className="text-[#c8a96e] text-sm tracking-[0.2em] uppercase font-body">
            Especialidades
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#0a1628] mt-4 mb-6">
            Áreas de Atuação
          </h2>
          <p className="text-lg text-[rgba(10,22,40,0.65)] max-w-2xl mx-auto font-body font-light leading-relaxed">
            Atuação especializada e dedicada nas áreas do Direito que mais impactam
            a vida dos trabalhadores e suas famílias
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="group relative bg-white rounded-sm overflow-hidden card-hover border border-[rgba(10,22,40,0.08)]"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 via-[#0a1628]/20 to-transparent" />
                  {/* Icon badge */}
                  <div className="absolute top-4 left-4 w-10 h-10 bg-[#0a1628]/80 backdrop-blur-sm border border-[rgba(200,169,110,0.4)] rounded-sm flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#c8a96e]" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl text-[#0a1628] mb-3 group-hover:text-[#a6884d] transition-colors duration-300">
                    {area.title}
                  </h3>
                  <p className="text-sm text-[rgba(10,22,40,0.6)] leading-relaxed font-body">
                    {area.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[#c8a96e] text-sm font-body opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Saiba mais</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
