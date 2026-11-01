import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 040 · Esse erro faz quem assiste sair antes do seu vídeo acabar.
// Enrolar no final ("bom, gente, é isso, então tá, beijo, tchau"): quem assiste percebe que acabou e passa, e o que fica é a enrolação.
// Abertura (o vídeo chegando ao fim com a enrolação e o dedo rolando) → o porquê (a barra do vídeo ganha um rabo vermelho
// a cada "bom, gente…"; passou; o que ficou na cabeça) → dica 1: termina na frase mais forte e corta ali → dica 2: escreve a
// última frase antes de gravar → o vídeo acaba no ponto alto → ponte: o Digo Social é um site; acessa o Digo → CTA de seguir.
// Sem crédito extra: tudo animação (código-base: 039 fundo bagunçado).

const T = TRECHOS;
const M = {
  assiste: em('assiste'),
  sair: em('sair'),
  video: em('vídeo'),
  acabar: em('acabar'),
  erro2: em('erro', T.meio),
  enrolar: em('enrolar'),
  final: em('final'),
  dica0: em('dica', T.meio),
  acabou: em('acabou'),
  continua: em('continua'),
  bom: em('bom'),
  gente: em('gente'),
  isso: em('isso'),
  entao: em('então'),
  beijo: em('beijo'),
  tchau: em('tchau'),
  percebe: em('percebe'),
  acabou2: em('acabou', em('percebe')),
  passa: em('passa'),
  ultima: em('última'),
  enrolacao: em('enrolação'),
  dicaPerdida: em('dica', em('enrolação')),
  primeira: em('primeira', T.meio),
  termina: em('termina'),
  forte: em('forte'),
  principal: em('principal'),
  corta: em('corta'),
  segunda: em('segunda'),
  escreve: em('escreve'),
  gravar: em('gravar'),
  sabe: em('sabe'),
  terminar: em('terminar'),
  enrola: em('enrola'),
  pronto: em('pronto'),
  alto: em('alto'),
  cabeca: em('cabeça'),
  editar: em('editar'),
  postar: em('postar'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve2: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova', em('agenda')),
  acessa: em('acessa', em('agenda')),
  link: em('link'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 039) ----------

const Titulo: React.FC<{t: number; de: number; cor?: string; top?: number; tamanho?: number; children: React.ReactNode}> = ({t, de, cor = COR.branco, top = 440, tamanho = 60, children}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 200);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: tamanho, lineHeight: 1.08, color: cor, opacity: e, scale: String(0.7 + 0.3 * e), textShadow: '0 8px 30px rgba(0,0,0,.5)'}}>
      {children}
    </div>
  );
};

const Grade: React.FC<{t: number}> = ({t}) => {
  const o = prog(t, T.meio, 0.4) * (1 - prog(t, T.b - 0.3, 0.3));
  if (o <= 0) return null;
  return <AbsoluteFill style={{opacity: 0.22 * o, backgroundImage: 'radial-gradient(rgba(62,198,255,.9) 2px, transparent 2.5px)', backgroundSize: '54px 54px', backgroundPosition: `${(t * 8) % 54}px ${(t * 14) % 54}px`, maskImage: 'radial-gradient(circle at 50% 45%, black 20%, transparent 75%)'}} />;
};

const falando = (t: number) => PALAVRAS.some((p) => t >= p.s - 0.03 && t < p.e + 0.04);

const CardVoz: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  const entra = mola(t, T.meio + 0.15, 14, 180);
  const sai = prog(t, T.b - 0.35, 0.25);
  if (t < T.meio || entra * (1 - sai) <= 0.001) return null;
  const voz = falando(t) ? 1 : 0.15;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 262, height: 130, display: 'flex', alignItems: 'center', gap: 26, opacity: entra * (1 - sai), translate: `0px ${(1 - entra) * -60}px`, zIndex: 6}}>
      <div style={{position: 'relative', width: 124, height: 124, flexShrink: 0}}>
        <div style={{position: 'absolute', inset: -8, borderRadius: 99, border: `5px solid ${COR.ciano}`, opacity: 0.35 + 0.65 * voz, scale: String(1 + 0.06 * voz * Math.abs(Math.sin(t * 9)))}} />
        <Img src={ARQ.luisa} style={{width: 124, height: 124, borderRadius: 99, objectFit: 'cover', objectPosition: '50% 22%'}} />
      </div>
      <div style={{flex: 1}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: COR.branco}}>Luísa</div>
        <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 28, color: COR.cinza}}>@digo.social</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 9, height: 90}}>
        {Array.from({length: 9}, (_, i) => {
          const a = 0.35 + 0.65 * Math.abs(Math.sin(t * (7 + i * 1.7) + i * 1.3));
          return <div key={i} style={{width: 11, borderRadius: 99, height: 14 + 70 * a * voz, background: i % 2 ? COR.ciano : COR.azul}} />;
        })}
      </div>
    </div>
  );
};

const SeloDica: React.FC<{t: number; de: number; n: number}> = ({t, de, n}) => {
  const mola = useMola();
  const e = mola(t, de, 10, 230);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 430, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.8, 1])), rotate: `${-4 + (1 - e) * 10}deg`}}>
      <Pilula cor={COR.ciano} tamanho={54} fundo="linear-gradient(135deg, #2F7BFF, #1FB5E8)">DICA {n}</Pilula>
    </div>
  );
};

const Carimbo: React.FC<{t: number; de: number; cor: string; tamanho?: number; rot?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({t, de, cor, tamanho = 56, rot = -8, children, style}) => {
  const mola = useMola();
  const e = mola(t, de, 9, 260);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', opacity: Math.min(1, e * 1.5), scale: String(interpolate(e, [0, 1], [2.4, 1])), rotate: `${rot + (1 - e) * 14}deg`, zIndex: 5, ...style}}>
      <div style={{padding: `${tamanho * 0.2}px ${tamanho * 0.5}px`, border: `${tamanho * 0.1}px solid ${cor}`, borderRadius: 14, fontFamily: MONT, fontWeight: 900, fontSize: tamanho, color: cor, background: 'rgba(10,10,20,.82)', letterSpacing: 2, whiteSpace: 'nowrap', boxShadow: `0 0 40px ${cor}66`}}>{children}</div>
    </div>
  );
};

const Etiqueta: React.FC<{t: number; de: number; cor: string; children: React.ReactNode; style?: React.CSSProperties}> = ({t, de, cor, children, style}) => {
  const mola = useMola();
  const e = mola(t, de, 10, 240);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', opacity: e, scale: String(interpolate(e, [0, 1], [1.6, 1])), zIndex: 4, ...style}}>
      <div style={{padding: '12px 20px', borderRadius: 18, background: 'rgba(8,16,44,.95)', border: `4px solid ${cor}`, fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.branco, whiteSpace: 'nowrap', boxShadow: `0 0 30px ${cor}55`}}>{children}</div>
    </div>
  );
};

const digitar = (t: number, de: number, ate: number, texto: string) => {
  const L = Array.from(texto);
  return L.slice(0, Math.round(interpolate(t, [de, ate], [0, L.length], clamp))).join('');
};
const Cursor: React.FC<{t: number}> = ({t}) => <span style={{opacity: Math.round(t * 4) % 2 ? 1 : 0}}>▍</span>;

// ---------- A pessoa de frente (mesmo traço do 039) ----------

const Rosto: React.FC<{sorriso?: number; w?: number}> = ({sorriso = 0, w = 540}) => {
  const s = Math.max(0, sorriso);
  const olho = (cx: number) => (
    <g key={cx}>
      <ellipse cx={cx} cy={108} rx={14} ry={10 + 1.5 * s} fill="#fff" />
      <circle cx={cx} cy={109} r={6.5} fill="#1C1210" />
      <circle cx={cx + 3} cy={106} r={2.6} fill="#fff" />
    </g>
  );
  const b = 90 - 3 * s;
  return (
    <svg width={w} height={w * 1.1} viewBox="0 0 200 220">
      <circle cx={100} cy={82} r={86} fill="#1C1210" />
      <circle cx={34} cy={66} r={34} fill="#1C1210" />
      <circle cx={166} cy={66} r={34} fill="#1C1210" />
      <path d="M 10 220 Q 20 170 100 166 Q 180 170 190 220 Z" fill={COR.azul} />
      <rect x={84} y={150} width={32} height={30} fill="#6B3F26" />
      <ellipse cx={100} cy={112} rx={58} ry={66} fill="#7A4A2E" />
      <path d={`M 62 ${b + 2} Q 76 ${b - 4} 90 ${b}`} stroke="#1C1210" strokeWidth={5.5} fill="none" strokeLinecap="round" />
      <path d={`M 110 ${b} Q 124 ${b - 4} 138 ${b + 2}`} stroke="#1C1210" strokeWidth={5.5} fill="none" strokeLinecap="round" />
      {olho(76)}
      {olho(124)}
      <path d="M 96 120 Q 100 134 106 130" stroke="#5A3220" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M ${82 - 4 * s} 150 Q 100 ${150 + 16 * sorriso} ${118 + 4 * s} 150`} stroke="#3A1E12" strokeWidth={5} fill={sorriso > 0.5 ? '#3A1E12' : 'none'} strokeLinecap="round" />
    </svg>
  );
};

// ---------- O vídeo que alguém está assistindo: barra verde (a dica) e rabo vermelho (a enrolação) ----------

type Balao = {txt: string; de: number};
const BALOES = (b: number, i: number, e: number, tc: number): Balao[] => [
  {txt: 'bom, gente…', de: b},
  {txt: 'é isso…', de: i},
  {txt: 'então tá…', de: e},
  {txt: 'beijo, tchau 👋', de: tc},
];

// `conteudo` (0→1) enche a parte verde; `rabo` (0→1) estica a vermelha; `cabeca` é onde o vídeo está (0→1 da barra);
// `estrela` acende a frase mais forte; `corte` derruba o rabo; `cheio` faz o verde ocupar a barra toda (acaba no ponto alto).
const Player: React.FC<{
  t: number; w?: number; style?: React.CSSProperties; conteudo?: number; rabo?: number; cabeca?: number;
  estrela?: number; corte?: number; cheio?: number; baloes?: Balao[]; apagada?: number; verde?: number;
}> = ({t, w = 380, style, conteudo = 1, rabo = 0, cabeca = 0, estrela = 0, corte = 0, cheio = 0, baloes = [], apagada = 0, verde = 0}) => {
  const mola = useMola();
  const h = (w * 16) / 9;
  const f = w / 440;
  const G = 0.6 + 0.4 * cheio;
  const barraW = w - 60 * f;
  const brilhoV = verde * (0.6 + 0.4 * Math.abs(Math.sin(t * 4)));
  const fala = baloes.some((b) => t >= b.de && t < b.de + 0.5) || conteudo < 1;
  return (
    <div style={{position: 'absolute', width: w, height: h, borderRadius: 44 * f, border: `${10 * f}px solid ${verde > 0.01 ? COR.verde : '#1B2238'}`, background: 'linear-gradient(180deg, #F3C9A8, #E3A27F)', overflow: 'hidden', boxShadow: `0 40px 90px rgba(0,0,0,.55), 0 0 ${70 * brilhoV}px rgba(46,229,157,${0.7 * brilhoV})`, ...style}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.66, bottom: 0, background: '#C98763'}} />
      <div style={{position: 'absolute', left: w * 0.15, top: h * 0.4}}>
        <Rosto sorriso={fala ? 0.3 + 0.5 * Math.abs(Math.sin(t * 11)) : 0.6} w={w * 0.7} />
      </div>
      {baloes.map((b, i) => {
        const e = mola(t, b.de, 12, 220) * (1 - corte);
        if (e <= 0.01) return null;
        return (
          <div key={b.txt} style={{position: 'absolute', top: h * (0.06 + 0.085 * i), left: i % 2 ? w * 0.3 : w * 0.06, padding: `${10 * f}px ${18 * f}px`, borderRadius: 22 * f, background: 'rgba(255,255,255,.95)', border: `${4 * f}px solid ${COR.vermelho}`, fontFamily: MONT, fontWeight: 900, fontSize: 30 * f, color: COR.marinho, whiteSpace: 'nowrap', opacity: e, scale: String(0.6 + 0.4 * e), translate: `0px ${corte * h * 0.3}px`, rotate: `${(i % 2 ? 3 : -3) + corte * 25}deg`}}>
            💬 {b.txt}
          </div>
        );
      })}
      {apagada > 0.01 && <AbsoluteFill style={{background: `rgba(8,12,30,${0.5 * apagada})`}} />}
      {/* barra de progresso do vídeo */}
      <div style={{position: 'absolute', left: 30 * f, bottom: 44 * f, width: barraW, height: 16 * f, borderRadius: 99, background: 'rgba(255,255,255,.35)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: barraW * G * conteudo, borderRadius: 99, background: COR.verde}} />
        {rabo > 0.01 && (
          <div style={{position: 'absolute', left: barraW * G, top: 0, bottom: 0, width: barraW * 0.4 * rabo, borderRadius: 99, background: COR.vermelho, opacity: 1 - corte, translate: `${corte * 30 * f}px ${corte * 160 * f}px`, rotate: `${corte * 20}deg`}} />
        )}
        <div style={{position: 'absolute', left: barraW * cabeca - 14 * f, top: -6 * f, width: 28 * f, height: 28 * f, borderRadius: 99, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,.4)'}} />
        {estrela > 0.01 && (
          <div style={{position: 'absolute', left: barraW * G - 30 * f, top: -74 * f, fontSize: 56 * f, opacity: estrela, scale: String(interpolate(estrela, [0, 1], [2, 1]))}}>⭐</div>
        )}
        {corte > 0.01 && corte < 0.9 && <div style={{position: 'absolute', left: barraW * G - 26 * f, top: -26 * f, fontSize: 52 * f, rotate: `${-90 + 40 * Math.sin(corte * 12)}deg`}}>✂️</div>}
      </div>
    </div>
  );
};

const PALCO = {left: 350, top: 560};
const centro = (top: number): React.CSSProperties => ({left: 0, right: 0, top, display: 'flex', justifyContent: 'center'});

// ---------- Abertura: o vídeo chega no fim enrolando, e o dedo rola antes de acabar ----------

// Até a Luísa entrar, a abertura cobre o começo do clipe.
const A0 = M.assiste - 0.05;

const Abertura: React.FC<{t: number}> = ({t}) => {
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const rola = prog(t, A0 - 0.3, 0.3, suave);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: '#05091A', overflow: 'hidden'}}>
      <div style={{translate: `0px ${-900 * rola}px`}}>
        <Player t={t} w={600} rabo={prog(t, 0, 0.8)} cabeca={0.55 + 0.4 * prog(t, 0, 1)} baloes={BALOES(0.05, 0.3, 0.55, 0.75).slice(0, 4)} style={{left: 240, top: 330}} />
      </div>
      <Etiqueta t={t} de={0.15} cor={COR.vermelho} style={{left: 380, top: 1420}}>⏭️ PULOU!</Etiqueta>
    </AbsoluteFill>
  );
};

const Alerta: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0, 12, 200) * (1 - prog(t, T.meio - 0.15, 0.3));
  const pulso = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
  const texto = mola(t, M.sair - 0.1, 11, 220);
  return (
    <>
      <AbsoluteFill style={{pointerEvents: 'none', boxShadow: `inset 0 0 ${140 * pulso}px rgba(255,40,60,${0.7 * e})`, border: `${8 * e}px solid rgba(255,77,94,${0.8 * pulso * e})`}} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 270, textAlign: 'center', opacity: texto * (1 - prog(t, T.meio - 0.15, 0.3)), scale: String(interpolate(texto, [0, 1], [1.6, 1])), zIndex: 7}}>
        <div style={{display: 'inline-block', padding: '14px 26px', borderRadius: 24, background: 'rgba(20,4,8,.88)', border: `4px solid ${COR.vermelho}`, boxShadow: `0 0 ${40 * pulso}px rgba(255,77,94,.6)`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: COR.branco}}>
            <span style={{scale: String(1 + 0.12 * pulso), display: 'inline-block'}}>⏭️</span> SAIU ANTES<br /><span style={{color: COR.vermelho}}>DO FIM</span>
          </div>
        </div>
      </div>
    </>
  );
};

const Flagra: React.FC<{t: number}> = ({t}) => {
  if (t < A0 || t >= T.meio + 0.1) return null;
  const e = 1 - prog(t, T.meio - 0.15, 0.25);
  return (
    <div style={{opacity: e}}>
      <Carimbo t={t} de={M.acabar - 0.1} cor={COR.vermelho} tamanho={52} rot={-6} style={centro(1290)}>😵 PULOU NO FINAL</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['✂️ FIM NO MAIS FORTE', '📝 ÚLTIMA FRASE PRONTA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): a dica acabou, e você continua: cada "bom, gente…" estica o rabo vermelho ----------

const RABO = [M.bom, M.isso - 0.2, M.entao, M.beijo];
const rabo = (t: number) => RABO.reduce((s, m) => s + 0.25 * prog(t, m - 0.05, 0.3, saida), 0);
const baloesDaFala = () => BALOES(M.bom - 0.05, M.isso - 0.25, M.entao - 0.05, M.beijo - 0.05);

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.meio, M.percebe - 0.3);
  if (!st) return null;
  const conteudo = prog(t, T.meio, M.acabou - T.meio + 0.2);
  const r = rabo(t);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.erro2 - 0.1} top={440} tamanho={50}>O ERRO: <span style={{color: COR.vermelho}}>ENROLAR NO FINAL</span></Titulo>
      <Player t={t} conteudo={conteudo} rabo={r} cabeca={0.6 * conteudo + 0.4 * r} baloes={baloesDaFala()} style={PALCO} />
      <Etiqueta t={t} de={M.dica0 - 0.1} cor={COR.verde} style={{left: 40, top: 640}}>💡 a dica<br />acabou ✓</Etiqueta>
      <Etiqueta t={t} de={M.continua - 0.1} cor={COR.amarelo} style={{left: 770, top: 640}}>…e você<br />continua</Etiqueta>
      <Etiqueta t={t} de={M.bom - 0.1} cor={COR.vermelho} style={{left: 770, top: 1000}}>🔴 enrolação</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): quem assiste percebe que acabou e passa ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.percebe - 0.3, M.ultima - 0.2);
  if (!st) return null;
  const sobe = prog(t, M.passa - 0.05, 0.45, suave);
  const acabou = prog(t, M.acabou2 - 0.1, 0.2);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.percebe - 0.1} top={440} tamanho={52}>PERCEBEU QUE <span style={{color: COR.vermelho, opacity: acabou}}>ACABOU…</span></Titulo>
      <div style={{translate: `0px ${-1400 * sobe}px`}}>
        <Player t={t} rabo={1} cabeca={0.6 + 0.25 * prog(t, M.percebe - 0.3, 1.2)} baloes={baloesDaFala()} apagada={acabou} style={PALCO} />
      </div>
      {t >= M.passa - 0.1 && <Carimbo t={t} de={M.passa - 0.05} cor={COR.vermelho} tamanho={60} rot={-4} style={centro(860)}>⏭️ PASSOU</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- O porquê (3): a última coisa que fica é a enrolação, não a sua dica ----------

const Porque3: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ultima - 0.2, M.primeira - 0.15);
  if (!st) return null;
  const tchau = mola(t, M.enrolacao - 0.1, 11, 220);
  const dica = mola(t, M.dicaPerdida - 0.25, 12, 200);
  const risco = prog(t, M.dicaPerdida, 0.3, saida);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.ultima - 0.1} top={440} tamanho={50}>A ÚLTIMA COISA <span style={{color: COR.amarelo}}>QUE FICA</span></Titulo>
      <div style={{position: 'absolute', left: 90, right: 90, top: 620, padding: '34px 40px', borderRadius: 40, ...caixa}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.cinza, letterSpacing: 2}}>💭 NA CABEÇA DE QUEM VIU</div>
        <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 20, padding: '24px 28px', borderRadius: 26, background: 'rgba(255,77,94,.16)', border: `4px solid ${COR.vermelho}`, opacity: tchau, scale: String(interpolate(tchau, [0, 1], [1.4, 1]))}}>
          <div style={{fontSize: 70}}>👋</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 54, color: COR.branco}}>beijo, tchau…</div>
        </div>
        <div style={{position: 'relative', marginTop: 22, display: 'flex', alignItems: 'center', gap: 20, padding: '20px 28px', borderRadius: 26, background: 'rgba(255,255,255,.06)', border: '3px solid rgba(255,255,255,.2)', opacity: dica * (1 - 0.45 * risco)}}>
          <div style={{fontSize: 56}}>💡</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: COR.cinza}}>a sua dica</div>
          <div style={{position: 'absolute', left: 20, top: '50%', height: 8, width: `${92 * risco}%`, borderRadius: 99, background: COR.vermelho}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: termina na frase mais forte; falou o principal, corta ali ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const corte = prog(t, M.corta - 0.05, 0.5, suave);
  const cheio = prog(t, M.corta + 0.45, 0.4, saida);
  const estrela = prog(t, M.forte - 0.1, 0.3, saida);
  const cabeca = interpolate(t, [M.primeira, M.forte], [0.3, 0.6], clamp) + 0.4 * cheio;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Player t={t} rabo={1} corte={corte} cheio={cheio} estrela={estrela} cabeca={cabeca} baloes={BALOES(-1, -1, -1, -1)} verde={cheio} style={PALCO} />
      <Etiqueta t={t} de={M.termina - 0.1} cor={COR.amarelo} style={{left: 40, top: 640}}>🏁 termina na<br />frase mais forte</Etiqueta>
      <Etiqueta t={t} de={M.principal - 0.15} cor={COR.ciano} style={{left: 770, top: 760}}>🎯 falou o<br />principal?</Etiqueta>
      <Carimbo t={t} de={M.corta - 0.1} cor={COR.verde} tamanho={52} rot={-4} style={centro(1170)}>✂️ CORTA ALI</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: escreve a última frase antes de gravar; quem sabe onde termina não enrola ----------

const ULTIMA = '“Faz isso hoje e vê a diferença.”';

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const nota = mola(t, M.escreve - 0.15, 12, 200);
  const gravar = mola(t, M.gravar - 0.1, 10, 230);
  const barra = mola(t, M.sabe - 0.1, 12, 200);
  const anda = prog(t, M.sabe, M.terminar - M.sabe + 0.3, suave);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 110, right: 110, top: 560, padding: '30px 36px', borderRadius: 30, background: '#FFF6D6', boxShadow: '0 30px 80px rgba(0,0,0,.5)', opacity: nota, scale: String(0.85 + 0.15 * nota), rotate: '-2deg'}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: '#B8860B', letterSpacing: 1}}>📝 ÚLTIMA FRASE</div>
        <div style={{marginTop: 14, minHeight: 120, fontFamily: MONT, fontWeight: 800, fontSize: 46, lineHeight: 1.2, color: COR.marinho}}>
          {digitar(t, M.escreve, M.gravar - 0.2, ULTIMA)}
          {t >= M.escreve && t < M.gravar - 0.2 && <Cursor t={t} />}
        </div>
      </div>
      {gravar > 0.01 && (
        <div style={{position: 'absolute', ...centro(880), opacity: gravar, scale: String(interpolate(gravar, [0, 1], [1.6, 1]))}}>
          <Pilula cor={COR.ciano} tamanho={40}>🎬 ANTES DE GRAVAR</Pilula>
        </div>
      )}
      {barra > 0.01 && (
        <div style={{position: 'absolute', left: 130, right: 130, top: 1030, height: 22, borderRadius: 99, background: 'rgba(255,255,255,.18)', opacity: barra}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${100 * anda}%`, borderRadius: 99, background: COR.verde}} />
          <div style={{position: 'absolute', right: -24, top: -64, fontSize: 60}}>🏁</div>
          <div style={{position: 'absolute', left: `calc(${100 * anda}% - 18px)`, top: -8, width: 38, height: 38, borderRadius: 99, background: '#fff'}} />
        </div>
      )}
      <Carimbo t={t} de={M.enrola - 0.1} cor={COR.verde} tamanho={52} rot={-4} style={centro(1150)}>NÃO ENROLA ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Fecho: o vídeo acaba no ponto alto, e a dica fica na cabeça ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.editar - 0.15);
  if (!st) return null;
  const ok = mola(t, M.pronto - 0.05, 10, 230) * (1 - prog(t, M.video - 0.2, 0.2));
  const alto = prog(t, M.alto - 0.15, 0.2);
  return (
    <AbsoluteFill style={st}>
      {ok > 0.01 && (
        <div style={{position: 'absolute', ...centro(440), opacity: ok, scale: String(interpolate(ok, [0, 1], [1.6, 1]))}}>
          <Pilula cor={COR.verde} tamanho={54}>PRONTO ✓</Pilula>
        </div>
      )}
      {t >= M.video - 0.2 && (
        <Titulo t={t} de={M.video - 0.1} top={430} tamanho={46}>O VÍDEO ACABA NO <span style={{color: COR.verde, opacity: alto}}>PONTO ALTO</span></Titulo>
      )}
      <Player t={t} rabo={0} cheio={1} estrela={1} cabeca={0.5 + 0.5 * prog(t, M.pronto, M.alto - M.pronto + 0.2, suave)} verde={alto} w={300} style={{left: 390, top: 540}} />
      <Carimbo t={t} de={M.cabeca - 0.1} cor={COR.verde} tamanho={40} rot={-4} style={centro(1150)}>💡 A DICA FICA NA CABEÇA ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: editar dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.editar - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.editar - 0.1, 11, 220);
  const b = mola(t, M.postar - 0.1, 11, 220);
  const linha = (e: number, cor: string, icone: string, verbo: string, resto: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 36px', borderRadius: 32, ...caixa, border: `4px solid ${cor}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
      <div style={{fontSize: 90}}>{icone}</div>
      <div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '✂️', 'EDITAR', 'já dá trabalho 😮‍💨')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar ✓')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o Reels da receita nova na terça, 18h.';
const LEGENDA_POST = 'Receita nova no ar! Salva pra fazer no domingo 🍰';

const Ponte2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.digo1 - 0.15, T.b - 0.1);
  if (!st) return null;
  const logo = mola(t, M.digo1 - 0.1, 11, 190);
  const sug = mola(t, M.sugere - 0.1, 12, 200);
  const pronto = mola(t, M.escreve2 - 0.1, 12, 200);
  const agenda = mola(t, M.agenda - 0.1, 10, 230);
  const aprovado = t >= M.aprova + 0.12;
  const site = mola(t, M.site - 0.1, 10, 230);
  const acessa = mola(t, M.acessa - 0.12, 10, 230);
  const bio = mola(t, M.link - 0.15, 10, 230);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, opacity: logo, scale: String(0.6 + 0.4 * logo)}}>
        <Img src={ARQ.logo} style={{width: 90, height: 90, borderRadius: 22}} />
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 60, color: COR.branco}}>Digo Social</div>
        {site > 0.01 && <div style={{padding: '8px 18px', borderRadius: 16, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.ciano, opacity: site, scale: String(interpolate(site, [0, 1], [1.8, 1])), rotate: `${(1 - site) * 8}deg`}}>🌐 SITE</div>}
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 570, padding: 30, ...caixa, opacity: sug * (1 - 0.4 * pronto), scale: String((0.9 + 0.1 * sug) * (1 - 0.06 * pronto))}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.ciano, letterSpacing: 2}}>💡 O DIGO SUGERE</div>
        <div style={{marginTop: 12, fontFamily: MONT, fontWeight: 800, fontSize: 40, lineHeight: 1.2, color: COR.branco}}>
          {digitar(t, M.sugere, M.escreve2 - 0.15, SUGESTAO)}
          {t < M.escreve2 - 0.15 && <Cursor t={t} />}
        </div>
      </div>
      {pronto > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 790, padding: 30, ...caixa, border: `4px solid ${COR.verde}`, opacity: pronto * (1 - 0.5 * acessa), translate: `0px ${(1 - pronto) * 80}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.verde, letterSpacing: 2}}>POST PRONTO</div>
          <div style={{marginTop: 14, display: 'flex', gap: 20, alignItems: 'center'}}>
            <div style={{position: 'relative', width: 120, height: 190, borderRadius: 16, overflow: 'hidden', background: 'linear-gradient(180deg, #CDBB9F, #A8977E)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
              <Rosto sorriso={1} w={116} />
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,.6)'}}>▶</div>
            </div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 30, lineHeight: 1.3, color: COR.branco, minHeight: 80}}>
                {digitar(t, M.legenda - 0.1, M.agenda - 0.2, LEGENDA_POST)}
                {t >= M.legenda - 0.1 && t < M.agenda - 0.2 && <Cursor t={t} />}
              </div>
              {agenda > 0.01 && (
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 terça, 18h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ terça, 18h' : 'Aprovar'}
          </div>
        </div>
      )}
      <Toque t={t} de={M.agenda + 0.1} toque={M.aprova} x={540} y={1125} />
      {acessa > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1190, display: 'flex', justifyContent: 'center', opacity: acessa, scale: String(interpolate(acessa, [0, 1], [1.7, 1])), rotate: `${-3 + (1 - acessa) * 8}deg`, zIndex: 6}}>
          <Pilula cor={COR.verde} tamanho={56} fundo="linear-gradient(135deg, #18B37A, #2EE59D)">👉 ACESSA O DIGO</Pilula>
        </div>
      )}
      {bio > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', opacity: bio, scale: String(interpolate(bio, [0, 1], [1.7, 1])), rotate: `${3 - (1 - bio) * 8}deg`, zIndex: 6}}>
          <Pilula cor={COR.ciano} tamanho={56} fundo="linear-gradient(135deg, #2F7BFF, #1FB5E8 60%, #2EE59D)">🔗 LINK NA BIO</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fechamento: seguir (mesmo CTA e mesmo clipe do 015) ----------

const B1 = M.segue + 0.2;
const B2 = M.toda - 0.2;

const CartaoResumo: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.b, B1 - 0.02, 0);
  if (!st) return null;
  return (
    <AbsoluteFill style={{...st, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: 820, padding: '34px 40px', borderRadius: 36, ...caixa, marginTop: -260}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.ciano, marginBottom: 18}}>🏁 TERMINA NO PONTO ALTO</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>✂️ Termina na frase mais forte<br />📝 Última frase pronta antes de gravar</div>
      </div>
    </AbsoluteFill>
  );
};

const BotaoSeguir: React.FC<{seguindo: boolean; pop: number}> = ({seguindo, pop}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '24px 28px', borderRadius: 36, background: 'rgba(8,16,44,.94)', border: '3px solid rgba(62,198,255,.4)', boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
    <Img src={ARQ.logo} style={{width: 100, height: 100, borderRadius: 99, flexShrink: 0}} />
    <div style={{flex: 1}}>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 42, color: COR.branco}}>digo.social</div>
      <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 26, color: COR.cinza}}>dicas pra crescer no Instagram</div>
    </div>
    <div style={{padding: '20px 30px', borderRadius: 20, fontFamily: INTER, fontWeight: 800, fontSize: 36, color: COR.branco, background: seguindo ? 'rgba(255,255,255,.14)' : COR.azul, scale: String(seguindo ? 0.9 + 0.1 * pop : 1), whiteSpace: 'nowrap'}}>
      {seguindo ? 'Seguindo ✓' : 'Seguir'}
    </div>
  </div>
);

const SeguirSobre: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < B1 - 0.05 || t >= B2) return null;
  const e = mola(t, B1, 12, 200);
  return (
    <>
      <div style={{position: 'absolute', left: 70, right: 70, top: 1110, opacity: e, translate: `0px ${(1 - e) * 80}px`}}>
        <BotaoSeguir seguindo={t >= M.digo + 0.05} pop={mola(t, M.digo + 0.05, 9, 260)} />
      </div>
      <Toque t={t} de={B1 + 0.1} toque={M.digo} x={840} y={1170} />
    </>
  );
};

const TodaSemana: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, B2, T.fim + 0.2, 0);
  if (!st) return null;
  const e = mola(t, B2, 10, 220);
  return (
    <AbsoluteFill style={{...st, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{scale: String(interpolate(e, [0, 1], [1.6, 1])), rotate: `${-3 + (1 - e) * 8}deg`}}>
        <Pilula cor={COR.ciano} tamanho={60} fundo="linear-gradient(135deg, #2F7BFF, #1FB5E8 60%, #3EC6FF)">TODA SEMANA TEM MAIS</Pilula>
      </div>
    </AbsoluteFill>
  );
};

const Cena: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Grade t={t} />
      <Abertura t={t} />
      <Alerta t={t} />
      <Flagra t={t} />
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Porque3 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Fecho t={t} />
      <Ponte1 t={t} />
      <Ponte2 t={t} />
      <CardVoz t={t} />
      <Marcador t={t} />
      <CartaoResumo t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura
  {som: 'swoosh', em: 0, volume: 0.5},
  {som: 'pop', em: 0.15, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.sair - 0.1, volume: 0.4},
  {som: 'impacto', em: M.acabar - 0.1, volume: 0.65},
  // Porquê
  {som: 'pop', em: M.erro2 - 0.1, volume: 0.4},
  {som: 'ding', em: M.dica0 - 0.1, volume: 0.35},
  {som: 'pop', em: M.continua - 0.1, volume: 0.35},
  ...RABO.map((m) => ({som: 'risco' as const, em: m - 0.05, volume: 0.4})),
  {som: 'swoosh', em: M.percebe - 0.3, volume: 0.4},
  {som: 'whoosh_out', em: M.passa - 0.05, volume: 0.5},
  {som: 'impacto', em: M.passa, volume: 0.45},
  {som: 'swoosh', em: M.ultima - 0.2, volume: 0.35},
  {som: 'impacto', em: M.enrolacao - 0.1, volume: 0.45},
  {som: 'risco', em: M.dicaPerdida, volume: 0.45},
  // Dicas
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.termina - 0.1, volume: 0.35},
  {som: 'ding', em: M.forte - 0.1, volume: 0.45},
  {som: 'pop', em: M.principal - 0.15, volume: 0.35},
  {som: 'risco', em: M.corta - 0.05, volume: 0.5},
  {som: 'impacto', em: M.corta - 0.1, volume: 0.45},
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'tecla', em: M.escreve, volume: 0.35},
  {som: 'pop', em: M.gravar - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.sabe - 0.1, volume: 0.3},
  {som: 'ding', em: M.enrola - 0.1, volume: 0.5},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'ding', em: M.alto - 0.15, volume: 0.45},
  {som: 'ding', em: M.cabeca - 0.1, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.editar - 0.15, volume: 0.4},
  {som: 'pop', em: M.postar - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.digo1 - 0.1, volume: 0.45},
  {som: 'pop', em: M.site - 0.1, volume: 0.45},
  {som: 'tecla', em: M.sugere, volume: 0.35},
  {som: 'pop', em: M.escreve2 - 0.1, volume: 0.4},
  {som: 'tecla', em: M.legenda, volume: 0.35},
  {som: 'pop', em: M.agenda - 0.1, volume: 0.4},
  {som: 'toque', em: M.aprova, volume: 0.6},
  {som: 'ding', em: M.aprova + 0.12, volume: 0.55},
  {som: 'impacto', em: M.acessa - 0.12, volume: 0.5},
  {som: 'pop', em: M.link - 0.15, volume: 0.45},
  // CTA
  {som: 'pop', em: T.b + 0.1, volume: 0.4},
  {som: 'swoosh', em: B1, volume: 0.4},
  {som: 'toque', em: M.digo, volume: 0.7},
  {som: 'ding', em: M.digo + 0.05, volume: 0.5},
  {som: 'impacto', em: B2, volume: 0.5},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: [
    // Até "assiste" a abertura (o vídeo enrolando no fim) cobre a Luísa e o começo congelado do clipe.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.1, 1.14], punch: true},
    {de: M.video - 0.3, modo: 'cheia', escala: [1.2, 1.24], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acessa - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'final.': COR.vermelho, 'tchau.': COR.vermelho, 'passa.': COR.vermelho, 'enrolação,': COR.vermelho, 'forte.': COR.verde, 'mesmo.': COR.verde, 'enrola.': COR.verde, 'alto,': COR.verde, 'cabeça.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
