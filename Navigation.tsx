import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contato() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contato-content',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ nome: '', email: '', telefone: '', assunto: '', mensagem: '' });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#faf8f4]"
    >
      {/* Gold accent line top */}
      <div className="gold-divider absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-[#c8a96e] origin-center" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 contato-content">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#c8a96e] text-sm tracking-[0.2em] uppercase font-body">
            Fale Comigo
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#0a1628] mt-4 mb-6">
            Entre em Contato
          </h2>
          <p className="text-lg text-[rgba(10,22,40,0.65)] max-w-2xl mx-auto font-body font-light leading-relaxed">
            Estou pronta para ouvir você e avaliar seu caso. Entre em contato para uma
            consulta inicial sem compromisso.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-display text-2xl text-[#0a1628] mb-6">
                Informações de Contato
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 bg-[rgba(200,169,110,0.1)] border border-[rgba(200,169,110,0.2)] rounded-sm flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#c8a96e]" />
                  </div>
                  <div>
                    <p className="text-sm text-[rgba(10,22,40,0.5)] font-body mb-0.5">
                      Telefone / WhatsApp
                    </p>
                    <a
                      href="https://wa.me/5571999999999"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0a1628] font-body hover:text-[#a6884d] transition-colors"
                    >
                      (71) 99999-9999
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 bg-[rgba(200,169,110,0.1)] border border-[rgba(200,169,110,0.2)] rounded-sm flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#c8a96e]" />
                  </div>
                  <div>
                    <p className="text-sm text-[rgba(10,22,40,0.5)] font-body mb-0.5">
                      E-mail
                    </p>
                    <a
                      href="mailto:contato@darleneadvocacia.com.br"
                      className="text-[#0a1628] font-body hover:text-[#a6884d] transition-colors"
                    >
                      contato@darleneadvocacia.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 bg-[rgba(200,169,110,0.1)] border border-[rgba(200,169,110,0.2)] rounded-sm flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#c8a96e]" />
                  </div>
                  <div>
                    <p className="text-sm text-[rgba(10,22,40,0.5)] font-body mb-0.5">
                      Endereço
                    </p>
                    <p className="text-[#0a1628] font-body">
                      Salvador, BA - Brasil
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 bg-[rgba(200,169,110,0.1)] border border-[rgba(200,169,110,0.2)] rounded-sm flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[#c8a96e]" />
                  </div>
                  <div>
                    <p className="text-sm text-[rgba(10,22,40,0.5)] font-body mb-0.5">
                      Horário de Atendimento
                    </p>
                    <p className="text-[#0a1628] font-body">
                      Segunda a Sexta: 8h às 18h
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5571999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-[#25d366]/10 border border-[#25d366]/30 rounded-sm hover:bg-[#25d366]/15 transition-colors duration-300 group"
            >
              <MessageCircle className="w-8 h-8 text-[#25d366] group-hover:scale-110 transition-transform" />
              <div>
                <p className="font-display text-[#0a1628] font-medium">
                  Prefere pelo WhatsApp?
                </p>
                <p className="text-sm text-[rgba(10,22,40,0.6)] font-body">
                  Clique aqui e fale diretamente comigo
                </p>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-[#0a1628] p-8 lg:p-10 rounded-sm">
              <h3 className="font-display text-2xl text-[#f0ebe0] mb-2">
                Envie uma Mensagem
              </h3>
              <p className="text-sm text-[rgba(240,235,224,0.5)] font-body mb-8">
                Preencha o formulário abaixo e retornarei o mais breve possível.
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[rgba(200,169,110,0.1)] border border-[rgba(200,169,110,0.3)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7 text-[#c8a96e]" />
                  </div>
                  <h4 className="font-display text-xl text-[#f0ebe0] mb-2">
                    Mensagem Enviada!
                  </h4>
                  <p className="text-sm text-[rgba(240,235,224,0.6)] font-body">
                    Obrigada pelo contato. Retornarei em breve.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-[#c8a96e] text-sm font-body hover:underline"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-[rgba(240,235,224,0.6)] mb-2 font-body">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        name="nome"
                        value={formData.nome}
                        onChange={handleChange}
                        required
                        className="input-field rounded-sm"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[rgba(240,235,224,0.6)] mb-2 font-body">
                        E-mail
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-field rounded-sm"
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-[rgba(240,235,224,0.6)] mb-2 font-body">
                        Telefone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="telefone"
                        value={formData.telefone}
                        onChange={handleChange}
                        required
                        className="input-field rounded-sm"
                        placeholder="(71) 99999-9999"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[rgba(240,235,224,0.6)] mb-2 font-body">
                        Assunto
                      </label>
                      <select
                        name="assunto"
                        value={formData.assunto}
                        onChange={handleChange}
                        required
                        className="input-field rounded-sm appearance-none cursor-pointer"
                      >
                        <option value="">Selecione...</option>
                        <option value="aposentadoria">Aposentadoria</option>
                        <option value="trabalhista">Direito Trabalhista</option>
                        <option value="revisao">Revisão de Benefício</option>
                        <option value="pensao">Pensão por Morte</option>
                        <option value="bpc">BPC/LOAS</option>
                        <option value="auxilio">Auxílio-Doença</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-[rgba(240,235,224,0.6)] mb-2 font-body">
                      Mensagem
                    </label>
                    <textarea
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="input-field rounded-sm resize-none"
                      placeholder="Descreva brevemente seu caso..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0a1628] border-t-transparent rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Enviar Mensagem
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
