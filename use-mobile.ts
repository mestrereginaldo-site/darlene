import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, Users, TrendingUp, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const diferenciais = [
  {
    icon: Award,
    title: 'Expertise Comprovada',
    description: 'Mais de 15 anos de experiência exclusiva em Direito Previdenciário e Trabalhista',
  },
  {
    icon: BookOpen,
    title: 'Conhecimento Aprofundado',
    description: 'Domínio técnico das legislações e jurisprudências mais recentes',
  },
  {
    icon: Users,
    title: 'Atendimento Humanizado',
    description: 'Cada caso é único. Escuta ativa e estratégia personalizada para cada cliente',
  },
  {
    icon: TrendingUp,
    title: 'Resultados que Transformam',
    description: 'Milhares de famílias beneficiadas com conquistas de direitos',
  },
];

export default function Sobre() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#0a1628] overflow-hidden"
    >
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #c8a96e 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Gold accent line top */}
      <div className="gold-divider absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-[#c8a96e] origin-center" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div ref={imageRef} className="relative">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-[rgba(200,169,110,0.2)] rounded-sm" />

              <div className="relative overflow-hidden rounded-sm">
                <img
                  src="/about-portrait.jpg"
                  alt="Darlene em seu escritório"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-[#0a1628] to-transparent" />
              </div>

              {/* Quote badge */}
              <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-[#0f1d32] border border-[rgba(200,169,110,0.3)] px-6 py-4 rounded-sm shadow-xl max-w-[260px]">
                <Quote className="w-5 h-5 text-[#c8a96e] mb-2" />
                <p className="text-sm text-[rgba(240,235,224,0.8)] font-body italic leading-relaxed">
                  Cada cliente é uma história que merece ser ouvida e defendida com
                  excelência.
                </p>
                <p className="text-xs text-[#c8a96e] mt-2 font-display">Darlene</p>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div ref={contentRef}>
            <span className="text-[#c8a96e] text-sm tracking-[0.2em] uppercase font-body">
              Sobre Mim
            </span>
            <h2 className="font-display text-4xl lg:text-5xl text-[#f0ebe0] mt-4 mb-6 leading-tight">
              Advocacia com propósito e excelência
            </h2>

            <div className="space-y-4 text-[rgba(240,235,224,0.7)] font-body leading-relaxed mb-10">
              <p>
                Com mais de 15 anos de atuação exclusiva em Direito Previdenciário e
                Trabalhista, construí uma carreira pautada na defesa incansável dos
                direitos dos trabalhadores e suas famílias.
              </p>
              <p>
                Meu compromisso vai além da técnica jurídica. Acredito que cada caso
                representa uma vida, uma história e um sonho que precisa ser
                protegido. Por isso, ofereço um atendimento humanizado, onde cada
                cliente é ouvido e tratado com a atenção que merece.
              </p>
              <p>
                Ao longo da minha trajetória, ajudei milhares de pessoas a
                conquistarem seus direitos previdenciários e trabalhistas,
                transformando realidades e garantindo dignidade a famílias em todo
                o estado da Bahia.
              </p>
            </div>

            {/* Diferenciais */}
            <div className="grid sm:grid-cols-2 gap-5">
              {diferenciais.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-4 p-4 bg-[rgba(200,169,110,0.05)] border border-[rgba(200,169,110,0.1)] rounded-sm hover:border-[rgba(200,169,110,0.3)] transition-colors duration-300"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-[rgba(200,169,110,0.1)] rounded-sm flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#c8a96e]" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm text-[#f0ebe0] mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[rgba(240,235,224,0.5)] font-body leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
