import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calculator, ChevronDown, RotateCcw, Info } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────── Types ──────────────── */
interface AccordionItemProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

/* ──────────────── Accordion Item ──────────────── */
function AccordionItem({ title, isOpen, onToggle, children }: AccordionItemProps) {
  return (
    <div className="border border-[rgba(200,169,110,0.2)] rounded-sm overflow-hidden bg-[#0f1d32]">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 lg:p-6 text-left hover:bg-[rgba(200,169,110,0.05)] transition-colors duration-300"
      >
        <div className="flex items-center gap-4">
          <Calculator className="w-5 h-5 text-[#c8a96e] flex-shrink-0" />
          <span className="font-display text-lg text-[#f0ebe0]">{title}</span>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-[#c8a96e] transition-transform duration-300 flex-shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-5 lg:p-6 pt-0 border-t border-[rgba(200,169,110,0.1)]">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ──────────────── Simulador Aposentadoria por Pontos ──────────────── */
function SimuladorPontos() {
  const [idade, setIdade] = useState('');
  const [tempoContribuicao, setTempoContribuicao] = useState('');
  const [genero, setGenero] = useState<'M' | 'F'>('F');
  const [resultado, setResultado] = useState<{
    pontos: number;
    pontosNecessarios: number;
    falta: number;
    podeAposentar: boolean;
    tempoMinimo: boolean;
    pontuacaoMinima: boolean;
  } | null>(null);

  const calcular = () => {
    const id = parseInt(idade) || 0;
    const tc = parseInt(tempoContribuicao) || 0;
    const pontos = id + tc;
    const pontosNecessarios = genero === 'F' ? 93 : 103;
    const tempoMinimoGenero = genero === 'F' ? 30 : 35;
    const podeAposentar = pontos >= pontosNecessarios && tc >= tempoMinimoGenero;
    const falta = Math.max(0, pontosNecessarios - pontos);

    setResultado({
      pontos,
      pontosNecessarios,
      falta,
      podeAposentar,
      tempoMinimo: tc >= tempoMinimoGenero,
      pontuacaoMinima: pontos >= pontosNecessarios,
    });
  };

  const resetar = () => {
    setIdade('');
    setTempoContribuicao('');
    setResultado(null);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-[rgba(240,235,224,0.6)] font-body mb-4">
        A Regra dos Pontos é uma das regras de transição da Reforma da Previdência (EC 103/2019). 
        Em 2026, são necessários 93 pontos para mulheres e 103 para homens, além do tempo mínimo de contribuição.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Gênero
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setGenero('F')}
              className={`flex-1 py-3 px-4 text-sm font-body rounded-sm border transition-all duration-300 ${
                genero === 'F'
                  ? 'border-[#c8a96e] bg-[rgba(200,169,110,0.1)] text-[#c8a96e]'
                  : 'border-[rgba(200,169,110,0.2)] text-[rgba(240,235,224,0.5)] hover:border-[rgba(200,169,110,0.4)]'
              }`}
            >
              Feminino
            </button>
            <button
              onClick={() => setGenero('M')}
              className={`flex-1 py-3 px-4 text-sm font-body rounded-sm border transition-all duration-300 ${
                genero === 'M'
                  ? 'border-[#c8a96e] bg-[rgba(200,169,110,0.1)] text-[#c8a96e]'
                  : 'border-[rgba(200,169,110,0.2)] text-[rgba(240,235,224,0.5)] hover:border-[rgba(200,169,110,0.4)]'
              }`}
            >
              Masculino
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Idade (anos)
          </label>
          <input
            type="number"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            placeholder="Ex: 58"
            className="input-field rounded-sm"
          />
        </div>

        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Tempo de Contribuição (anos)
          </label>
          <input
            type="number"
            value={tempoContribuicao}
            onChange={(e) => setTempoContribuicao(e.target.value)}
            placeholder="Ex: 35"
            className="input-field rounded-sm"
          />
        </div>

        <div className="flex items-end gap-3">
          <button onClick={calcular} className="btn-primary flex-1">
            Calcular
          </button>
          <button
            onClick={resetar}
            className="p-3 border border-[rgba(200,169,110,0.3)] rounded-sm text-[#c8a96e] hover:bg-[rgba(200,169,110,0.1)] transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {resultado && (
        <div
          className={`mt-6 p-5 rounded-sm border ${
            resultado.podeAposentar
              ? 'bg-[rgba(34,197,94,0.1)] border-[rgba(34,197,94,0.3)]'
              : 'bg-[rgba(200,169,110,0.05)] border-[rgba(200,169,110,0.2)]'
          }`}
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#c8a96e] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display text-lg mb-2">
                {resultado.podeAposentar
                  ? 'Você pode se aposentar!'
                  : 'Ainda não atingiu os requisitos'}
              </h4>
              <div className="space-y-2 text-sm text-[rgba(240,235,224,0.7)] font-body">
                <p>
                  Sua pontuação:{' '}
                  <strong className="text-[#c8a96e]">{resultado.pontos} pontos</strong>
                </p>
                <p>
                  Pontuação necessária: {resultado.pontosNecessarios} pontos
                </p>
                {!resultado.pontuacaoMinima && (
                  <p>Faltam {resultado.falta} pontos</p>
                )}
                {!resultado.tempoMinimo && (
                  <p className="text-red-400">
                    Tempo mínimo de contribuição não atingido ({genero === 'F' ? '30' : '35'} anos)
                  </p>
                )}
                {resultado.podeAposentar && (
                  <p className="text-green-400 mt-2">
                    Você preenche todos os requisitos para a aposentadoria por pontos em 2026!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────── Simulador Tempo de Contribuição ──────────────── */
function SimuladorTempoContribuicao() {
  const [idadeAtual, setIdadeAtual] = useState('');
  const [tempoAtual, setTempoAtual] = useState('');
  const [genero, setGenero] = useState<'M' | 'F'>('F');
  const [resultado, setResultado] = useState<{
    idadeNecessaria: number;
    tempoNecessario: number;
    anosFaltantes: number;
    podeNovaRegra: boolean;
  } | null>(null);

  const calcular = () => {
    const idade = parseInt(idadeAtual) || 0;
    const tempo = parseInt(tempoAtual) || 0;
    const idadeMin = genero === 'F' ? 62 : 65;
    const tempoMin = genero === 'F' ? 15 : 20;
    const anosFaltantes = Math.max(0, idadeMin - idade);
    const podeNovaRegra = idade >= idadeMin && tempo >= tempoMin;

    setResultado({
      idadeNecessaria: idadeMin,
      tempoNecessario: tempoMin,
      anosFaltantes,
      podeNovaRegra,
    });
  };

  const resetar = () => {
    setIdadeAtual('');
    setTempoAtual('');
    setResultado(null);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-[rgba(240,235,224,0.6)] font-body mb-4">
        Simule quando você poderá se aposentar pela nova regra permanente (EC 103/2019), 
        que exige idade mínima e tempo de contribuição.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Gênero
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setGenero('F')}
              className={`flex-1 py-3 px-4 text-sm font-body rounded-sm border transition-all duration-300 ${
                genero === 'F'
                  ? 'border-[#c8a96e] bg-[rgba(200,169,110,0.1)] text-[#c8a96e]'
                  : 'border-[rgba(200,169,110,0.2)] text-[rgba(240,235,224,0.5)] hover:border-[rgba(200,169,110,0.4)]'
              }`}
            >
              Feminino
            </button>
            <button
              onClick={() => setGenero('M')}
              className={`flex-1 py-3 px-4 text-sm font-body rounded-sm border transition-all duration-300 ${
                genero === 'M'
                  ? 'border-[#c8a96e] bg-[rgba(200,169,110,0.1)] text-[#c8a96e]'
                  : 'border-[rgba(200,169,110,0.2)] text-[rgba(240,235,224,0.5)] hover:border-[rgba(200,169,110,0.4)]'
              }`}
            >
              Masculino
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Idade Atual (anos)
          </label>
          <input
            type="number"
            value={idadeAtual}
            onChange={(e) => setIdadeAtual(e.target.value)}
            placeholder="Ex: 50"
            className="input-field rounded-sm"
          />
        </div>

        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Tempo de Contribuição Atual (anos)
          </label>
          <input
            type="number"
            value={tempoAtual}
            onChange={(e) => setTempoAtual(e.target.value)}
            placeholder="Ex: 25"
            className="input-field rounded-sm"
          />
        </div>

        <div className="flex items-end gap-3">
          <button onClick={calcular} className="btn-primary flex-1">
            Calcular
          </button>
          <button
            onClick={resetar}
            className="p-3 border border-[rgba(200,169,110,0.3)] rounded-sm text-[#c8a96e] hover:bg-[rgba(200,169,110,0.1)] transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {resultado && (
        <div className="mt-6 p-5 rounded-sm border bg-[rgba(200,169,110,0.05)] border-[rgba(200,169,110,0.2)]">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#c8a96e] flex-shrink-0 mt-0.5" />
            <div className="space-y-2 text-sm text-[rgba(240,235,224,0.7)] font-body">
              <p>
                Idade mínima necessária:{' '}
                <strong className="text-[#c8a96e]">{resultado.idadeNecessaria} anos</strong>
              </p>
              <p>
                Tempo mínimo de contribuição:{' '}
                <strong className="text-[#c8a96e]">{resultado.tempoNecessario} anos</strong>
              </p>
              {resultado.anosFaltantes > 0 ? (
                <p>Faltam {resultado.anosFaltantes} anos para atingir a idade mínima</p>
              ) : (
                <p className="text-green-400">
                  Você já atingiu a idade mínima!
                </p>
              )}
              <p className="mt-2 text-xs text-[rgba(240,235,224,0.4)]">
                * Esta é uma simulação simplificada. Consulte um advogado para uma análise completa do seu caso.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────── Calculadora de Férias e Rescisão ──────────────── */
function CalculadoraFeriasRescisao() {
  const [salario, setSalario] = useState('');
  const [mesesTrabalhados, setMesesTrabalhados] = useState('');
  const [tipo, setTipo] = useState<'ferias' | 'rescisao'>('ferias');
  const [resultado, setResultado] = useState<{
    valorFerias: number;
    valorTerco: number;
    valorTotal: number;
    detalhes: string[];
  } | null>(null);

  const calcular = () => {
    const sal = parseFloat(salario.replace(',', '.')) || 0;
    const meses = parseInt(mesesTrabalhados) || 0;
    let detalhes: string[] = [];
    let valorFerias = 0;
    let valorTerco = 0;
    let valorTotal = 0;

    if (tipo === 'ferias') {
      // Cálculo de férias proporcionais
      const proporcional = (sal / 12) * meses;
      const terco = proporcional / 3;
      valorFerias = proporcional;
      valorTerco = terco;
      valorTotal = proporcional + terco;
      detalhes = [
        `Férias proporcionais (${meses} meses): R$ ${proporcional.toFixed(2)}`,
        `1/3 constitucional: R$ ${terco.toFixed(2)}`,
        `Total: R$ ${valorTotal.toFixed(2)}`,
      ];
    } else {
      // Cálculo de rescisão simplificado
      const avisoPrevio = sal;
      const feriasProporcional = (sal / 12) * meses;
      const tercoFerias = feriasProporcional / 3;
      const decimoTerceiro = (sal / 12) * meses;
      const multaFGTS = sal * 0.4;
      valorFerias = feriasProporcional;
      valorTerco = tercoFerias;
      valorTotal = avisoPrevio + feriasProporcional + tercoFerias + decimoTerceiro + multaFGTS;
      detalhes = [
        `Aviso prévio: R$ ${avisoPrevio.toFixed(2)}`,
        `Férias proporcionais: R$ ${feriasProporcional.toFixed(2)}`,
        `1/3 férias: R$ ${tercoFerias.toFixed(2)}`,
        `13º proporcional: R$ ${decimoTerceiro.toFixed(2)}`,
        `Multa FGTS (40%): R$ ${multaFGTS.toFixed(2)}`,
        `Total rescisão: R$ ${valorTotal.toFixed(2)}`,
      ];
    }

    setResultado({ valorFerias, valorTerco, valorTotal, detalhes });
  };

  const resetar = () => {
    setSalario('');
    setMesesTrabalhados('');
    setResultado(null);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-[rgba(240,235,224,0.6)] font-body mb-4">
        Calcule o valor das suas férias proporcionais ou uma estimativa de rescisão trabalhista.
        Valores aproximados para referência.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Tipo de Cálculo
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setTipo('ferias')}
              className={`flex-1 py-3 px-4 text-sm font-body rounded-sm border transition-all duration-300 ${
                tipo === 'ferias'
                  ? 'border-[#c8a96e] bg-[rgba(200,169,110,0.1)] text-[#c8a96e]'
                  : 'border-[rgba(200,169,110,0.2)] text-[rgba(240,235,224,0.5)] hover:border-[rgba(200,169,110,0.4)]'
              }`}
            >
              Férias
            </button>
            <button
              onClick={() => setTipo('rescisao')}
              className={`flex-1 py-3 px-4 text-sm font-body rounded-sm border transition-all duration-300 ${
                tipo === 'rescisao'
                  ? 'border-[#c8a96e] bg-[rgba(200,169,110,0.1)] text-[#c8a96e]'
                  : 'border-[rgba(200,169,110,0.2)] text-[rgba(240,235,224,0.5)] hover:border-[rgba(200,169,110,0.4)]'
              }`}
            >
              Rescisão
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Último Salário (R$)
          </label>
          <input
            type="text"
            value={salario}
            onChange={(e) => setSalario(e.target.value)}
            placeholder="Ex: 3000,00"
            className="input-field rounded-sm"
          />
        </div>

        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Meses Trabalhados no Ano
          </label>
          <input
            type="number"
            value={mesesTrabalhados}
            onChange={(e) => setMesesTrabalhados(e.target.value)}
            placeholder="Ex: 8"
            className="input-field rounded-sm"
          />
        </div>

        <div className="flex items-end gap-3">
          <button onClick={calcular} className="btn-primary flex-1">
            Calcular
          </button>
          <button
            onClick={resetar}
            className="p-3 border border-[rgba(200,169,110,0.3)] rounded-sm text-[#c8a96e] hover:bg-[rgba(200,169,110,0.1)] transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {resultado && (
        <div className="mt-6 p-5 rounded-sm border bg-[rgba(200,169,110,0.05)] border-[rgba(200,169,110,0.2)]">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#c8a96e] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display text-lg mb-3">Resultado do Cálculo</h4>
              <div className="space-y-1.5 text-sm text-[rgba(240,235,224,0.7)] font-body">
                {resultado.detalhes.map((d, i) => (
                  <p key={i}>{d}</p>
                ))}
              </div>
              <p className="mt-3 text-xs text-[rgba(240,235,224,0.4)]">
                * Valores estimados sem descontos. Consulte um advogado para cálculo preciso.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────── Cálculo de FGTS e Multa ──────────────── */
function CalculadoraFGTS() {
  const [saldoFGTS, setSaldoFGTS] = useState('');
  const [salarioAtual, setSalarioAtual] = useState('');
  const [mesesTrabalhados, setMesesTrabalhados] = useState('');
  const [resultado, setResultado] = useState<{
    depositosAcumulados: number;
    saldoAtual: number;
    multa40: number;
    totalDisponivel: number;
  } | null>(null);

  const calcular = () => {
    const saldo = parseFloat(saldoFGTS.replace(',', '.')) || 0;
    const sal = parseFloat(salarioAtual.replace(',', '.')) || 0;
    const meses = parseInt(mesesTrabalhados) || 0;

    const depositosAcumulados = sal * 0.08 * meses;
    const saldoTotal = saldo + depositosAcumulados;
    const multa40 = saldoTotal * 0.4;
    const totalDisponivel = saldoTotal + multa40;

    setResultado({
      depositosAcumulados,
      saldoAtual: saldoTotal,
      multa40,
      totalDisponivel,
    });
  };

  const resetar = () => {
    setSaldoFGTS('');
    setSalarioAtual('');
    setMesesTrabalhados('');
    setResultado(null);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-[rgba(240,235,224,0.6)] font-body mb-4">
        Calcule o valor estimado da multa de 40% do FGTS em caso de rescisão 
        sem justa causa e projeção de depósitos futuros.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Saldo Atual do FGTS (R$)
          </label>
          <input
            type="text"
            value={saldoFGTS}
            onChange={(e) => setSaldoFGTS(e.target.value)}
            placeholder="Ex: 15000,00"
            className="input-field rounded-sm"
          />
        </div>

        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Salário Bruto Atual (R$)
          </label>
          <input
            type="text"
            value={salarioAtual}
            onChange={(e) => setSalarioAtual(e.target.value)}
            placeholder="Ex: 3000,00"
            className="input-field rounded-sm"
          />
        </div>

        <div>
          <label className="block text-sm text-[rgba(240,235,224,0.7)] mb-2 font-body">
            Meses a Projetar
          </label>
          <input
            type="number"
            value={mesesTrabalhados}
            onChange={(e) => setMesesTrabalhados(e.target.value)}
            placeholder="Ex: 12"
            className="input-field rounded-sm"
          />
        </div>

        <div className="flex items-end gap-3">
          <button onClick={calcular} className="btn-primary flex-1">
            Calcular
          </button>
          <button
            onClick={resetar}
            className="p-3 border border-[rgba(200,169,110,0.3)] rounded-sm text-[#c8a96e] hover:bg-[rgba(200,169,110,0.1)] transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {resultado && (
        <div className="mt-6 p-5 rounded-sm border bg-[rgba(200,169,110,0.05)] border-[rgba(200,169,110,0.2)]">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#c8a96e] flex-shrink-0 mt-0.5" />
            <div className="space-y-2 text-sm text-[rgba(240,235,224,0.7)] font-body">
              <p>
                Depósitos projetados:{' '}
                <strong className="text-[#c8a96e]">
                  R$ {resultado.depositosAcumulados.toFixed(2)}
                </strong>
              </p>
              <p>
                Saldo total estimado:{' '}
                <strong className="text-[#c8a96e]">
                  R$ {resultado.saldoAtual.toFixed(2)}
                </strong>
              </p>
              <p>
                Multa de 40% (rescisão):{' '}
                <strong className="text-[#c8a96e]">
                  R$ {resultado.multa40.toFixed(2)}
                </strong>
              </p>
              <p className="pt-2 border-t border-[rgba(200,169,110,0.15)]">
                Total disponível em rescisão:{' '}
                <strong className="text-[#c8a96e] text-base">
                  R$ {resultado.totalDisponivel.toFixed(2)}
                </strong>
              </p>
              <p className="mt-2 text-xs text-[rgba(240,235,224,0.4)]">
                * Valores estimados. A multa de 40% aplica-se em rescisão sem justa causa.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────── Main Component ──────────────── */
export default function Calculadoras() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.calculadoras-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const items = [
    { title: 'Simulador de Aposentadoria por Pontos', component: <SimuladorPontos /> },
    { title: 'Simulador de Tempo de Contribuição', component: <SimuladorTempoContribuicao /> },
    { title: 'Calculadora de Férias e Rescisão', component: <CalculadoraFeriasRescisao /> },
    { title: 'Cálculo de FGTS e Multa (40%)', component: <CalculadoraFGTS /> },
  ];

  return (
    <section
      id="calculadoras"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#0f1d32]"
    >
      {/* Gold accent line top */}
      <div className="gold-divider absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-[#c8a96e] origin-center" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 calculadoras-header">
          <span className="text-[#c8a96e] text-sm tracking-[0.2em] uppercase font-body">
            Ferramentas
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#f0ebe0] mt-4 mb-6">
            Calculadoras Jurídicas
          </h2>
          <p className="text-lg text-[rgba(240,235,224,0.65)] max-w-2xl mx-auto font-body font-light leading-relaxed">
            Simule seus direitos previdenciários e trabalhistas de forma rápida e prática. 
            Obtenha uma estimativa real para se planejar melhor.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {items.map((item, index) => (
            <AccordionItem
              key={item.title}
              title={item.title}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            >
              {item.component}
            </AccordionItem>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-10 p-5 bg-[rgba(200,169,110,0.05)] border border-[rgba(200,169,110,0.15)] rounded-sm">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#c8a96e] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[rgba(240,235,224,0.5)] font-body leading-relaxed">
              <strong className="text-[rgba(240,235,224,0.7)]">Importante:</strong> Os valores 
              apresentados são estimativas para fins informativos e não substituem uma 
              consulta jurídica personalizada. Cada caso possui particularidades que podem 
              alterar os cálculos. Entre em contato para uma análise completa do seu caso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
