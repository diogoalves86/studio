import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 039 · Esse erro faz quem assiste prestar atenção em tudo, menos em você.
// Gravar com o fundo bagunçado: o olho de quem assiste vai pro que se mexe, pro que brilha, pra pilha de roupa, e a fala se perde.
// Abertura (o quarto bagunçado e o olho pulando) → o porquê (as coisas do fundo acendem, "não escutou" e passa)
// → dica 1: tira do fundo o que não conta a história, sobram três coisas → dica 2: dois passos longe da parede, some a sombra
// e o fundo suaviza → todo mundo olha pra você → ponte: o Digo Social é um site; acessa o Digo, tá no link da bio → CTA de seguir.
// Sem crédito extra: tudo animação (código-base: 038 contraluz).

const T = TRECHOS;
const M = {
  assiste: em('assiste'),
  tudo: em('tudo'),
  menos: em('menos'),
  voce: em('você'),
  erro2: em('erro', T.meio),
  fundo: em('fundo', T.meio),
  baguncado: em('bagunçado'),
  olho: em('olho'),
  mexe: em('mexe'),
  brilha: em('brilha'),
  roupa: em('roupa'),
  distrai: em('distrai'),
  escuta: em('escuta'),
  falou: em('falou'),
  passa: em('passa'),
  primeira: em('primeira', T.meio),
  tira: em('tira'),
  historia: em('história'),
  maximo: em('máximo'),
  tres: em('três'),
  segunda: em('segunda'),
  afasta: em('afasta'),
  parede: em('parede'),
  dois: em('dois'),
  passos: em('passos'),
  some: em('some'),
  sombra: em('sombra'),
  suave: em('suave'),
  pronto: em('pronto'),
  mesmo: em('mesmo'),
  olha: em('olha'),
  arrumar: em('arrumar'),
  postar: em('postar'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve'),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova', em('agenda')),
  acesse: em('acesse', em('agenda')),
  link: em('link'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 038) ----------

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

// ---------- A pessoa de frente (mesmo traço do 038) ----------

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

// ---------- O quarto atrás de quem grava: x, y em fração da tela do celular; s = tamanho em fração da largura ----------

type Item = {id: string; e: string; x: number; y: number; s: number; fica?: boolean};
const ITENS: Item[] = [
  {id: 'porta', e: '🚪', x: 0.02, y: 0.03, s: 0.22},
  {id: 'caixa', e: '📦', x: 0.25, y: 0.1, s: 0.15},
  {id: 'meia', e: '🧦', x: 0.56, y: 0.13, s: 0.12},
  {id: 'tv', e: '📺', x: 0.68, y: 0.03, s: 0.26},
  {id: 'roupa', e: '👕', x: 0.0, y: 0.42, s: 0.18},
  {id: 'gato', e: '🐈', x: 0.76, y: 0.4, s: 0.18},
  {id: 'planta', e: '🌿', x: 0.03, y: 0.24, s: 0.2, fica: true},
  {id: 'luz', e: '💡', x: 0.42, y: 0.04, s: 0.15, fica: true},
  {id: 'livros', e: '📚', x: 0.76, y: 0.24, s: 0.18, fica: true},
];
const SAEM = ITENS.filter((i) => !i.fica);

// `limpa` (0→1) tira um a um os itens que não ficam; `foco` acende um item com o olho; `sombra` e `desfoque` da dica 2;
// `passo` aproxima a pessoa da câmera (longe da parede).
const TelaFundo: React.FC<{t: number; limpa?: number; foco?: string | null; sombra?: number; desfoque?: number; passo?: number; verde?: number; apagada?: number; w?: number; style?: React.CSSProperties}> = ({t, limpa = 0, foco = null, sombra = 0, desfoque = 0, passo = 0, verde = 0, apagada = 0, w = 380, style}) => {
  const h = (w * 16) / 9;
  const f = w / 440;
  const brilhoV = verde * (0.6 + 0.4 * Math.abs(Math.sin(t * 4)));
  return (
    <div style={{position: 'absolute', width: w, height: h, borderRadius: 44 * f, border: `${10 * f}px solid ${verde > 0.01 ? COR.verde : '#1B2238'}`, background: 'linear-gradient(180deg, #CDBB9F, #A8977E)', overflow: 'hidden', boxShadow: `0 40px 90px rgba(0,0,0,.55), 0 0 ${70 * brilhoV}px rgba(46,229,157,${0.7 * brilhoV})`, ...style}}>
      <AbsoluteFill style={{filter: `blur(${desfoque * 6 * f}px)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.62, bottom: 0, background: '#8C7A62'}} />
        {ITENS.map((it) => {
          const i = SAEM.indexOf(it);
          const sai = it.fica ? 0 : interpolate(limpa * SAEM.length - i, [0, 1], [0, 1], clamp);
          if (sai >= 1) return null;
          const gato = it.id === 'gato' ? Math.sin(t * 2.2) * 0.05 * w : 0;
          const tv = it.id === 'tv' ? 0.5 + 0.5 * Math.abs(Math.sin(t * 9)) : 0;
          const aceso = foco === it.id;
          return (
            <div key={it.id} style={{position: 'absolute', left: it.x * w + gato + (it.x > 0.5 ? 1 : -1) * sai * w * 0.5, top: it.y * h - sai * h * 0.1, fontSize: it.s * w, lineHeight: 1, opacity: 1 - sai, rotate: `${sai * 40}deg`, filter: tv ? `drop-shadow(0 0 ${18 * tv * f}px rgba(120,200,255,.95))` : undefined}}>
              {it.e}
              {aceso && <div style={{position: 'absolute', inset: -10 * f, borderRadius: 99, border: `${5 * f}px solid ${COR.vermelho}`, boxShadow: `0 0 ${24 * f}px ${COR.vermelho}`, scale: String(1 + 0.08 * Math.abs(Math.sin(t * 10)))}} />}
            </div>
          );
        })}
        {sombra > 0.01 && <div style={{position: 'absolute', left: w * 0.44, top: h * 0.33, width: w * 0.66, height: h * 0.56, borderRadius: '50% 50% 10% 10%', background: 'rgba(25,15,5,.75)', filter: `blur(${8 * f}px)`, opacity: sombra}} />}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: w * 0.15, top: h * 0.42, transformOrigin: '50% 100%', scale: String(1 + 0.16 * passo)}}>
        <Rosto sorriso={0.4 + 0.6 * verde} w={w * 0.7} />
      </div>
      {apagada > 0.01 && <AbsoluteFill style={{background: `rgba(8,12,30,${0.45 * apagada})`}} />}
      <div style={{position: 'absolute', left: 18 * f, top: 22 * f, display: 'flex', alignItems: 'center', gap: 8 * f, fontFamily: INTER, fontWeight: 800, fontSize: 22 * f, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,.6)'}}>
        <div style={{width: 14 * f, height: 14 * f, borderRadius: 99, background: COR.vermelho, opacity: Math.round(t * 2) % 2 ? 1 : 0.3}} /> REC
      </div>
    </div>
  );
};

const PALCO = {left: 350, top: 560};

// ---------- Abertura: o quarto bagunçado, com o olho pulando de coisa em coisa ----------

// Até a Luísa entrar, a abertura cobre o começo do clipe.
const A0 = M.assiste - 0.05;
const PULOS = ['tv', 'gato', 'porta', 'roupa', 'caixa'];

const Abertura: React.FC<{t: number}> = ({t}) => {
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: '#05091A', overflow: 'hidden'}}>
      <TelaFundo t={t} foco={PULOS[Math.floor(t / 0.3) % PULOS.length]} w={600} style={{left: 240, top: 330, scale: String(1 + 0.04 * t)}} />
      <Etiqueta t={t} de={0.15} cor={COR.vermelho} style={{left: 370, top: 1420}}>👀 OLHA ALI!</Etiqueta>
    </AbsoluteFill>
  );
};

const Alerta: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0, 12, 200) * (1 - prog(t, T.meio - 0.15, 0.3));
  const pulso = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
  const texto = mola(t, M.tudo - 0.1, 11, 220);
  return (
    <>
      <AbsoluteFill style={{pointerEvents: 'none', boxShadow: `inset 0 0 ${140 * pulso}px rgba(255,40,60,${0.7 * e})`, border: `${8 * e}px solid rgba(255,77,94,${0.8 * pulso * e})`}} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 270, textAlign: 'center', opacity: texto * (1 - prog(t, T.meio - 0.15, 0.3)), scale: String(interpolate(texto, [0, 1], [1.6, 1])), zIndex: 7}}>
        <div style={{display: 'inline-block', padding: '14px 26px', borderRadius: 24, background: 'rgba(20,4,8,.88)', border: `4px solid ${COR.vermelho}`, boxShadow: `0 0 ${40 * pulso}px rgba(255,77,94,.6)`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: COR.branco}}>
            <span style={{scale: String(1 + 0.12 * pulso), display: 'inline-block'}}>👀</span> TUDO,<br /><span style={{color: COR.vermelho}}>MENOS VOCÊ</span>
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
      <Carimbo t={t} de={M.voce - 0.1} cor={COR.vermelho} tamanho={56} rot={-6} style={{left: 300, top: 1290}}>😵 E VOCÊ?</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🧹 NO MÁXIMO 3 COISAS', '🚶 LONGE DA PAREDE'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): o fundo bagunçado; o olho vai pro que se mexe, pro que brilha, pra pilha de roupa ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.meio, M.distrai - 0.25);
  if (!st) return null;
  const foco = t >= M.roupa - 0.1 ? 'roupa' : t >= M.brilha - 0.1 ? 'tv' : t >= M.mexe - 0.1 ? 'gato' : null;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.erro2 - 0.1} top={440} tamanho={50}>O ERRO: <span style={{color: COR.vermelho}}>FUNDO BAGUNÇADO</span></Titulo>
      <TelaFundo t={t} foco={foco} style={PALCO} />
      <Etiqueta t={t} de={M.olho - 0.1} cor={COR.amarelo} style={{left: 40, top: 640}}>👁️ o olho<br />de quem assiste</Etiqueta>
      <Etiqueta t={t} de={M.mexe - 0.1} cor={COR.vermelho} style={{left: 770, top: 760}}>🐈 se<br />mexe</Etiqueta>
      <Etiqueta t={t} de={M.brilha - 0.1} cor={COR.vermelho} style={{left: 770, top: 560}}>📺 brilha</Etiqueta>
      <Etiqueta t={t} de={M.roupa - 0.15} cor={COR.vermelho} style={{left: 40, top: 900}}>👕 pilha<br />de roupa</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): quem se distrai não escuta o que você falou; e passa ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.distrai - 0.25, M.primeira - 0.15);
  if (!st) return null;
  const sobe = prog(t, M.passa - 0.05, 0.45, suave);
  const balao = mola(t, M.escuta - 0.2, 12, 200);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.distrai - 0.15} top={440} tamanho={50}>QUEM SE DISTRAI <span style={{color: COR.vermelho}}>NÃO ESCUTA</span></Titulo>
      <div style={{translate: `0px ${-1400 * sobe}px`}}>
        <TelaFundo t={t} foco={['tv', 'gato', 'roupa'][Math.floor(t / 0.35) % 3]} apagada={balao} style={PALCO} />
        {balao > 0.01 && (
          <div style={{position: 'absolute', left: 90, top: 700, padding: '18px 26px', borderRadius: 28, background: 'rgba(255,255,255,.35)', fontFamily: MONT, fontWeight: 900, fontSize: 40, color: 'rgba(10,20,48,.6)', opacity: balao, scale: String(0.7 + 0.3 * balao)}}>
            💬 blá blá blá… <span style={{color: COR.vermelho}}>✕</span>
          </div>
        )}
        <Carimbo t={t} de={M.escuta - 0.1} cor={COR.vermelho} tamanho={52} rot={-6} style={{left: 230, top: 1150}}>🙉 NÃO ESCUTOU</Carimbo>
      </div>
      {t >= M.passa - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center'}}>
          <Carimbo t={t} de={M.passa - 0.05} cor={COR.vermelho} tamanho={60} rot={-4} style={{position: 'relative'}}>PRÓXIMO ⬆️</Carimbo>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: tira do fundo o que não conta a história; no máximo três coisas ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const limpa = prog(t, M.tira, M.historia - M.tira + 0.3, suave);
  const conta = mola(t, M.tres - 0.1, 10, 240);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <TelaFundo t={t} limpa={limpa} verde={prog(t, M.tres - 0.1, 0.3)} style={PALCO} />
      <Etiqueta t={t} de={M.tira - 0.1} cor={COR.amarelo} style={{left: 40, top: 640}}>🧹 tira<br />do fundo</Etiqueta>
      <Etiqueta t={t} de={M.historia - 0.15} cor={COR.ciano} style={{left: 770, top: 760}}>📖 conta a<br />história?</Etiqueta>
      {conta > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1170, display: 'flex', justifyContent: 'center', gap: 16, opacity: conta, scale: String(interpolate(conta, [0, 1], [1.6, 1]))}}>
          {['🌿', '💡', '📚'].map((e, i) => (
            <div key={e} style={{width: 96, height: 96, borderRadius: 24, background: 'rgba(5,40,20,.95)', border: `4px solid ${COR.verde}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 54, opacity: mola(t, M.tres - 0.1 + i * 0.12, 10, 240)}}>{e}</div>
          ))}
          <div style={{alignSelf: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.verde, marginLeft: 8}}>3 ✓</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: dois passos longe da parede; some a sombra e o fundo fica suave ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const passo = prog(t, M.dois - 0.1, M.passos - M.dois + 0.4, saida);
  const sombra = 1 - prog(t, M.some - 0.1, 0.45, saida);
  const desfoque = prog(t, M.suave - 0.3, 0.5, saida);
  const pe = (de: number, n: number, x: number) => <Etiqueta t={t} de={de} cor={COR.amarelo} style={{left: x, top: 1060}}>👟 {n}</Etiqueta>;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <TelaFundo t={t} limpa={1} sombra={sombra} desfoque={desfoque} passo={passo} verde={prog(t, M.suave - 0.1, 0.3)} style={PALCO} />
      <Etiqueta t={t} de={M.parede - 0.1} cor={COR.vermelho} style={{left: 40, top: 640}}>🧱 colada<br />na parede</Etiqueta>
      {pe(M.dois - 0.1, 1, 60)}
      {pe(M.passos - 0.1, 2, 200)}
      <Etiqueta t={t} de={M.sombra - 0.05} cor={COR.verde} style={{left: 770, top: 760}}>✓ sem<br />sombra</Etiqueta>
      <Carimbo t={t} de={M.suave - 0.1} cor={COR.verde} tamanho={44} rot={-4} style={{left: 200, top: 1170}}>FUNDO SUAVE ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Fecho: o mesmo vídeo, e agora todo mundo olha pra você ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.pronto - 0.15, M.arrumar - 0.15);
  if (!st) return null;
  const abre = prog(t, M.olha - 0.3, 0.4, saida);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.mesmo - 0.1} top={430} tamanho={46}>O MESMO VÍDEO, <span style={{color: COR.verde}}>OUTRO FUNDO</span></Titulo>
      <TelaFundo t={t} limpa={1} desfoque={1} passo={1} verde={abre} w={300} style={{left: 390, top: 540}} />
      <Carimbo t={t} de={M.olha - 0.1} cor={COR.verde} tamanho={40} rot={-4} style={{left: 110, top: 1150}}>👀 TODO MUNDO OLHA PRA VOCÊ ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: arrumar o cenário dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.arrumar - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.arrumar - 0.1, 11, 220);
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
        {linha(a, COR.amarelo, '🧹', 'ARRUMAR O CENÁRIO', 'já dá trabalho 😮‍💨')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar ✓')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o Reels do provador novo na quinta, 19h.';
const LEGENDA_POST = 'Ficou pronto o nosso cantinho! Vem conhecer 👀';

const Ponte2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.digo1 - 0.15, T.b - 0.1);
  if (!st) return null;
  const logo = mola(t, M.digo1 - 0.1, 11, 190);
  const sug = mola(t, M.sugere - 0.1, 12, 200);
  const pronto = mola(t, M.escreve - 0.1, 12, 200);
  const agenda = mola(t, M.agenda - 0.1, 10, 230);
  const aprovado = t >= M.aprova + 0.12;
  const site = mola(t, M.site - 0.1, 10, 230);
  const acessa = mola(t, M.acesse - 0.12, 10, 230);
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
          {digitar(t, M.sugere, M.escreve - 0.15, SUGESTAO)}
          {t < M.escreve - 0.15 && <Cursor t={t} />}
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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 quinta, 19h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ quinta, 19h' : 'Aprovar'}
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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.ciano, marginBottom: 18}}>👀 O OLHO EM VOCÊ</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>🧹 No máximo 3 coisas no fundo<br />🚶 Dois passos longe da parede</div>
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
  {som: 'whoosh_out', em: A0 - 0.1, volume: 0.45},
  {som: 'pop', em: M.tudo - 0.1, volume: 0.4},
  {som: 'impacto', em: M.voce - 0.1, volume: 0.65},
  // Porquê
  {som: 'pop', em: M.erro2 - 0.1, volume: 0.4},
  {som: 'pop', em: M.olho - 0.1, volume: 0.35},
  {som: 'risco', em: M.mexe - 0.1, volume: 0.4},
  {som: 'risco', em: M.brilha - 0.1, volume: 0.4},
  {som: 'risco', em: M.roupa - 0.15, volume: 0.4},
  {som: 'swoosh', em: M.distrai - 0.25, volume: 0.4},
  {som: 'impacto', em: M.escuta - 0.1, volume: 0.5},
  {som: 'whoosh_out', em: M.passa - 0.05, volume: 0.5},
  {som: 'impacto', em: M.passa, volume: 0.45},
  // Dicas
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.tira - 0.1, volume: 0.35},
  ...SAEM.map((_, i) => ({som: 'whoosh_out' as const, em: M.tira + ((M.historia - M.tira + 0.3) * i) / SAEM.length, volume: 0.3})),
  {som: 'pop', em: M.historia - 0.15, volume: 0.35},
  {som: 'ding', em: M.tres - 0.1, volume: 0.5},
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.parede - 0.1, volume: 0.35},
  {som: 'toque', em: M.dois - 0.1, volume: 0.5},
  {som: 'toque', em: M.passos - 0.1, volume: 0.5},
  {som: 'ding', em: M.sombra - 0.05, volume: 0.45},
  {som: 'swoosh', em: M.suave - 0.3, volume: 0.35},
  {som: 'ding', em: M.suave - 0.1, volume: 0.5},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'ding', em: M.olha - 0.1, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.arrumar - 0.15, volume: 0.4},
  {som: 'pop', em: M.postar - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.digo1 - 0.1, volume: 0.45},
  {som: 'pop', em: M.site - 0.1, volume: 0.45},
  {som: 'tecla', em: M.sugere, volume: 0.35},
  {som: 'pop', em: M.escreve - 0.1, volume: 0.4},
  {som: 'tecla', em: M.legenda, volume: 0.35},
  {som: 'pop', em: M.agenda - 0.1, volume: 0.4},
  {som: 'toque', em: M.aprova, volume: 0.6},
  {som: 'ding', em: M.aprova + 0.12, volume: 0.55},
  {som: 'impacto', em: M.acesse - 0.12, volume: 0.5},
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
    // Até "assiste" a abertura (o quarto bagunçado) cobre a Luísa e o começo congelado do clipe.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.1, 1.14], punch: true},
    {de: M.menos - 0.3, modo: 'cheia', escala: [1.2, 1.24], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'bagunçado.': COR.vermelho, 'roupa.': COR.vermelho, 'falou.': COR.vermelho, 'passa.': COR.vermelho, 'história.': COR.verde, 'suave.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
