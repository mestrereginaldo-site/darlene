import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Scale, Phone } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          imageRef.current,
          { opacity: 0, scale: 1.05 },
          { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
          '-=0.8'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-screen bg-[#0a1628] overflow-hidden"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0f1d32] to-[#0a1628]" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #c8a96e 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Gold accent line top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#c8a96e] to-transparent opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center pt-24 pb-16 w-full">
          {/* Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div ref={taglineRef} className="mb-6">
              <span className="inline-flex items-center gap-3 text-[#c8a96e] text-sm tracking-[0.2em] uppercase font-body">
                <Scale className="w-4 h-4" />
                OAB/BA
              </span>
            </div>

            <h1
              ref={titleRef}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#f0ebe0] leading-[1.1] mb-8"
            >
              Defender seus
              <span className="block text-[#c8a96e] italic">direitos</span>
              <span className="block">é a minha missão</span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-lg lg:text-xl text-[rgba(240,235,224,0.7)] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10 font-body font-light"
            >
              Especialista em Direito Previdenciário e Trabalhista. Mais de 15
              anos transformando a vida de pessoas que precisam fazer valer seus
              direitos com excelência e dedicação.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/5571999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center gap-3"
              >
                <Phone className="w-5 h-5" />
                Fale Comigo Agora
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#areas"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#areas')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-outline inline-flex items-center justify-center gap-2"
              >
                Conheça Minhas Áreas
              </a>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto lg:mx-0">
              {[
                { value: '15+', label: 'Anos de\nExperiência' },
                { value: '2.500+', label: 'Casos\nResolvidos' },
                { value: '98%', label: 'Taxa de\nSucesso' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-display text-2xl lg:text-3xl text-[#c8a96e] font-semibold">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[rgba(240,235,224,0.5)] mt-1 font-body whitespace-pre-line leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Portrait */}
          <div ref={imageRef} className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Gold border frame */}
              <div className="absolute -inset-3 border border-[rgba(200,169,110,0.25)] rounded-sm" />
              <div className="absolute -inset-6 border border-[rgba(200,169,110,0.1)] rounded-sm" />

              {/* Portrait image */}
              <div className="relative w-[280px] sm:w-[340px] lg:w-[400px] xl:w-[450px] overflow-hidden rounded-sm">
                <img
                  src="/hero-portrait.jpg"
                  alt="Darlene - Advogada Especialista"
                  className="w-full h-auto object-cover"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a1628] to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 lg:-left-8 bg-[#0f1d32] border border-[rgba(200,169,110,0.3)] px-5 py-3 rounded-sm shadow-xl">
                <div className="font-display text-[#c8a96e] text-sm font-semibold tracking-wide">
                  OAB/BA
                </div>
                <div className="text-[10px] text-[rgba(240,235,224,0.5)] font-body uppercase tracking-wider">
                  Inscrita
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[rgba(240,235,224,0.5)] font-body">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#c8a96e] to-transparent" />
      </div>
    </section>
  );
}
