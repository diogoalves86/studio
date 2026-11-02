import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 045 · Mesmo celular, mesma pessoa, mesma luz. Só mudou a câmera.
// Quase todo mundo grava com a câmera da frente porque dá pra se ver, mas na maioria dos celulares a de trás é bem melhor
// (sensor maior, mais luz, mais nítida, menos granulado).
// Abertura (contraste: frente granulada × trás nítida) → o porquê (todo mundo usa a da frente; a de trás é melhor; o sensor)
// → dica 1: vira o celular e olha pra lente → dica 2: teste de 5 s, cabeça no quadro e fita no chão → outro nível →
// ponte: o Digo Social é um site; acessa o Digo → CTA de seguir.
// Código-base: 044 qualidade no upload.

const T = TRECHOS;
const nivel = em('nível');
const M = {
  mesmo: em('mesmo'),
  celular0: em('celular'),
  pessoa: em('pessoa'),
  luz0: em('luz'),
  so: em('só'),
  camera0: em('câmera'),
  quase: em('quase', T.meio - 0.01),
  todo: em('todo', T.meio),
  frente: em('frente'),
  ver: em('ver'),
  mas: em('mas', T.meio),
  maioria: em('maioria'),
  tras1: em('trás', T.meio),
  melhor: em('melhor'),
  sensor: em('sensor'),
  maior: em('maior'),
  luz1: em('luz', T.meio),
  nitida: em('nítida'),
  granulado: em('granulado'),
  primeira: em('primeira', T.meio),
  vira: em('vira'),
  grava2: em('grava', em('vira')),
  olha: em('olha'),
  lentinha: em('lentinha'),
  tela: em('tela'),
  segunda: em('segunda'),
  ve: em('vê'),
  como: em('como', em('segunda')),
  teste: em('teste'),
  cinco: em('cinco'),
  confere: em('confere'),
  cabeca: em('cabeça'),
  cortada: em('cortada'),
  marca: em('marca'),
  fita: em('fita'),
  chao: em('chão'),
  fica: em('fica'),
  pronto: em('pronto'),
  luz2: em('luz', em('pronto')),
  celular2: em('celular', em('pronto')),
  nivel,
  ponte: em('e', nivel),
  gravar: em('gravar'),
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

// ---------- Peças comuns (iguais ao 044) ----------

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

const Etiqueta: React.FC<{t: number; de: number; cor: string; children: React.ReactNode; style?: React.CSSProperties; tamanho?: number}> = ({t, de, cor, children, style, tamanho = 28}) => {
  const mola = useMola();
  const e = mola(t, de, 10, 240);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', opacity: e, scale: String(interpolate(e, [0, 1], [1.6, 1])), zIndex: 4, ...style}}>
      <div style={{padding: '12px 20px', borderRadius: 18, background: 'rgba(8,16,44,.95)', border: `4px solid ${cor}`, fontFamily: MONT, fontWeight: 900, fontSize: tamanho, color: COR.branco, whiteSpace: 'nowrap', boxShadow: `0 0 30px ${cor}55`}}>{children}</div>
    </div>
  );
};

const digitar = (t: number, de: number, ate: number, texto: string) => {
  const L = Array.from(texto);
  return L.slice(0, Math.round(interpolate(t, [de, ate], [0, L.length], clamp))).join('');
};
const Cursor: React.FC<{t: number}> = ({t}) => <span style={{opacity: Math.round(t * 4) % 2 ? 1 : 0}}>▍</span>;

const centro = (top: number): React.CSSProperties => ({left: 0, right: 0, top, display: 'flex', justifyContent: 'center'});

// ---------- Peças do 045: o retrato gravado (nítido ou granulado), o celular de frente e de costas, o sensor ----------

// Uma pessoa gravando na sala, desenhada. `q` = qualidade da câmera (1 = de trás, nítida; 0 = da frente, granulada e lavada).
// `corte` sobe a pessoa até a cabeça sair do quadro (o erro do teste de 5 s).
const Retrato: React.FC<{q: number; largura: number; altura: number; t: number; corte?: number}> = ({q, largura, altura, t, corte = 0}) => {
  const ruim = 1 - q;
  const semente = Math.floor(t * 15) % 50;
  return (
    <div style={{position: 'relative', width: largura, height: altura, overflow: 'hidden', background: '#C9B595'}}>
      <div style={{position: 'absolute', inset: -10, filter: `blur(${3.2 * ruim}px) contrast(${1 - 0.32 * ruim}) brightness(${1 + 0.14 * ruim}) saturate(${1 - 0.5 * ruim})`}}>
        <svg width="100%" height="100%" viewBox="0 0 300 480" preserveAspectRatio="xMidYMid slice">
          <rect x={0} y={0} width={300} height={480} fill="#D8C7A8" />
          {/* janela com luz e planta ao fundo */}
          <rect x={196} y={40} width={84} height={150} rx={6} fill="#FFF6DD" />
          <rect x={236} y={40} width={4} height={150} fill="#CDB993" />
          <rect x={196} y={112} width={84} height={4} fill="#CDB993" />
          <rect x={22} y={250} width={44} height={60} rx={6} fill="#9C6B4A" />
          <ellipse cx={44} cy={232} rx={30} ry={36} fill="#5E8C55" />
          <ellipse cx={30} cy={210} rx={14} ry={24} fill="#77A86B" />
          <g transform={`translate(0 ${-170 * corte})`}>
            <path d="M 40 480 Q 52 352 150 344 Q 248 352 260 480 Z" fill="#1F3B73" />
            <rect x={132} y={300} width={36} height={52} fill="#6B3F26" />
            <circle cx={150} cy={214} r={98} fill="#1C1210" />
            <ellipse cx={150} cy={238} rx={64} ry={76} fill="#7A4A2E" />
            <circle cx={87} cy={262} r={6} fill="#E8B84A" />
            <circle cx={213} cy={262} r={6} fill="#E8B84A" />
            <ellipse cx={126} cy={232} rx={7} ry={8} fill="#1C1210" />
            <ellipse cx={174} cy={232} rx={7} ry={8} fill="#1C1210" />
            <path d="M 124 276 Q 150 296 176 276" stroke="#3A1E12" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        </svg>
      </div>
      {/* granulado da câmera da frente: ruído que muda a cada quadro */}
      {ruim > 0.02 && (
        <svg style={{position: 'absolute', inset: 0, opacity: Math.min(1, 1.1 * ruim), mixBlendMode: 'overlay'}} width="100%" height="100%">
          <filter id={`granulado${semente}`}>
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves={2} seed={semente} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#granulado${semente})`} />
        </svg>
      )}
      {ruim > 0.02 && <div style={{position: 'absolute', inset: 0, background: 'rgba(255,255,255,.12)', opacity: ruim}} />}
    </div>
  );
};

const Moldura: React.FC<{q: number; t: number; rotulo: string; cor: string; style?: React.CSSProperties; largura?: number; corte?: number}> = ({q, t, rotulo, cor, style, largura = 360, corte}) => {
  const altura = Math.round(largura * 1.45);
  return (
    <div style={{position: 'absolute', ...style}}>
      <div style={{textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: largura * 0.1, color: cor, marginBottom: 14, whiteSpace: 'nowrap'}}>{rotulo}</div>
      <div style={{padding: 12, borderRadius: 40, background: '#0B0F1C', border: `4px solid ${cor}`, boxShadow: `0 24px 60px rgba(0,0,0,.55), 0 0 40px ${cor}44`}}>
        <div style={{borderRadius: 30, overflow: 'hidden'}}>
          <Retrato q={q} largura={largura} altura={altura} t={t} corte={corte} />
        </div>
      </div>
    </div>
  );
};

// O celular que gira: de 0° (frente, tela com a selfie) a 180° (costas, com as lentes). Sem 3D: só o achatamento em X.
const CelularGira: React.FC<{t: number; angulo: number; largura?: number; lente?: number; style?: React.CSSProperties}> = ({t, angulo, largura = 330, lente = 0, style}) => {
  const altura = Math.round(largura * 2.02);
  const costas = angulo >= 90;
  const achata = Math.max(0.04, Math.abs(Math.cos((angulo * Math.PI) / 180)));
  return (
    <div style={{position: 'absolute', width: largura, height: altura, scale: `${achata} 1`, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 52, background: costas ? 'linear-gradient(160deg, #2A3558, #141B33)' : '#0B0F1C', border: '5px solid #3A4670', boxShadow: '0 30px 80px rgba(0,0,0,.6)', overflow: 'hidden'}}>
        {!costas && (
          <>
            <div style={{position: 'absolute', inset: 14, borderRadius: 40, overflow: 'hidden'}}>
              <Retrato q={0.25} largura={largura - 28} altura={altura - 28} t={t} />
            </div>
            <div style={{position: 'absolute', left: largura / 2 - 16, top: 26, width: 32, height: 32, borderRadius: 99, background: '#05070F', border: '3px solid #2A3558'}} />
          </>
        )}
        {costas && (
          <div style={{position: 'absolute', left: 26, top: 26, width: 170, height: 200, borderRadius: 40, background: 'rgba(255,255,255,.06)', border: '3px solid rgba(255,255,255,.12)'}}>
            {[
              [18, 16],
              [18, 104],
              [100, 60],
            ].map(([x, y], i) => (
              <div key={i} style={{position: 'absolute', left: x, top: y, width: 72, height: 72, borderRadius: 99, background: 'radial-gradient(circle at 40% 35%, #4F6BB0 0%, #0A0F22 45%, #000 70%)', border: '6px solid #1E2746'}} />
            ))}
          </div>
        )}
      </div>
      {costas && lente > 0.01 && (
        <div style={{position: 'absolute', left: 26 + 18 - 22, top: 26 + 16 - 22, width: 116, height: 116, borderRadius: 99, border: `7px solid ${COR.verde}`, opacity: lente, scale: String(interpolate(lente, [0, 1], [1.8, 1]) + 0.05 * Math.sin(t * 8)), boxShadow: `0 0 40px ${COR.verde}`}} />
      )}
    </div>
  );
};

// ---------- Abertura: mesma pessoa, mesma luz; frente granulada × trás nítida ----------

// A abertura cobre a Luísa até "luz" (o começo congelado do clipe); depois ela fala "só mudou a câmera" em tela cheia.
const A0 = M.luz0 + 0.3;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const afasta = prog(t, A0 - 0.3, 0.3, suave);
  const chips: [number, string][] = [
    [M.celular0 - 0.25, '📱 MESMO CELULAR'],
    [M.pessoa - 0.2, '🙂 MESMA PESSOA'],
    [M.luz0 - 0.15, '☀️ MESMA LUZ'],
  ];
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, scale: String(1 + 0.25 * afasta), filter: `blur(${14 * afasta}px)`}}>
        <Moldura q={0} t={t} rotulo="🤳 DA FRENTE" cor={COR.vermelho} largura={380} style={{left: 70, top: 300, opacity: mola(t, 0, 12, 200)}} />
        <Moldura q={1} t={t} rotulo="📷 DE TRÁS" cor={COR.verde} largura={380} style={{left: 590, top: 300, opacity: mola(t, 0.1, 12, 200)}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1060, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
          {chips.map(([de, txt]) => {
            const e = mola(t, de, 10, 240);
            return (
              <div key={txt} style={{opacity: e, scale: String(interpolate(e, [0, 1], [1.6, 1])), padding: '12px 26px', borderRadius: 18, background: 'rgba(8,16,44,.95)', border: `4px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco, whiteSpace: 'nowrap'}}>
                {txt} <span style={{color: COR.verde}}>=</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Contraste (sem alerta vermelho): "?" no topo durante a abertura; vira a resposta na palavra "câmera".
const Contraste: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, M.mesmo, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  const brilho = 0.5 + 0.5 * Math.abs(Math.sin(t * 4));
  return (
    <div style={{position: 'absolute', ...centro(200), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, boxShadow: `0 0 ${30 + 30 * brilho}px rgba(255,210,94,.45)`, fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.branco, whiteSpace: 'nowrap'}}>
        🤔 O QUE <span style={{color: COR.amarelo}}>MUDOU?</span>
      </div>
    </div>
  );
};

const Resposta: React.FC<{t: number}> = ({t}) => {
  if (t < A0 || t >= T.meio + 0.1) return null;
  const e = 1 - prog(t, T.meio - 0.15, 0.25);
  return (
    <div style={{opacity: e}}>
      <Carimbo t={t} de={M.camera0 - 0.05} cor={COR.amarelo} tamanho={50} rot={-5} style={centro(1340)}>🔄 SÓ MUDOU A CÂMERA</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🔄 CÂMERA DE TRÁS', '⏱️ TESTE DE 5s'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): quase todo mundo grava com a câmera da frente, porque dá pra se ver ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.meio, M.mas - 0.15);
  if (!st) return null;
  const pisca = 0.5 + 0.5 * Math.abs(Math.sin(t * 6));
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.todo - 0.1} top={430} tamanho={50}>🤳 QUASE <span style={{color: COR.amarelo}}>TODO MUNDO</span> GRAVA ASSIM</Titulo>
      <CelularGira t={t} angulo={0} largura={300} style={{left: 390, top: 590}} />
      {t >= M.frente - 0.1 && <div style={{position: 'absolute', left: 520, top: 598, width: 40, height: 40, borderRadius: 99, border: `5px solid ${COR.vermelho}`, opacity: pisca, boxShadow: `0 0 30px ${COR.vermelho}`}} />}
      <Etiqueta t={t} de={M.frente - 0.1} cor={COR.vermelho} style={{left: 640, top: 600, rotate: '4deg'}}>📱 câmera da frente</Etiqueta>
      <Etiqueta t={t} de={M.ver - 0.1} cor={COR.ciano} tamanho={34} style={{left: 90, top: 1060, rotate: '-3deg'}}>👀 DÁ PRA SE VER</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): na maioria dos celulares, a câmera de trás é bem melhor ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.mas - 0.15, M.sensor - 0.15);
  if (!st) return null;
  const gira = interpolate(t, [M.tras1 - 0.25, M.tras1 + 0.3], [0, 180], {...clamp, easing: suave});
  const melhor = mola(t, M.melhor - 0.05, 10, 230);
  return (
    <AbsoluteFill style={st}>
      <Etiqueta t={t} de={M.maioria - 0.1} cor={COR.amarelo} style={{left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center'}}>📱📱📱 na maioria dos celulares</Etiqueta>
      <CelularGira t={t} angulo={gira} largura={300} style={{left: 390, top: 590}} />
      {melhor > 0.01 && (
        <div style={{position: 'absolute', ...centro(1190), opacity: melhor, scale: String(interpolate(melhor, [0, 1], [1.7, 1])), rotate: `${-3 + (1 - melhor) * 8}deg`}}>
          <Pilula cor={COR.verde} tamanho={50} fundo="linear-gradient(135deg, #18B37A, #2EE59D)">📷 A DE TRÁS É BEM MELHOR</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- O porquê (3): sensor maior, mais luz, mais nítida, menos granulado ----------

const Sensor: React.FC<{t: number; tamanho: number; rotulo: string; cor: string; gotas: number; luz: number; style?: React.CSSProperties}> = ({t, tamanho, rotulo, cor, gotas, luz, style}) => (
  <div style={{position: 'absolute', width: tamanho, ...style}}>
    {/* gotas de luz caindo no sensor */}
    {Array.from({length: gotas}, (_, i) => {
      const fase = (t * 1.6 + i / gotas) % 1;
      const x = ((i * 37) % 100) / 100;
      return <div key={i} style={{position: 'absolute', left: 10 + x * (tamanho - 30), top: -200 + 200 * fase, width: 14, height: 14, borderRadius: 99, background: COR.amarelo, opacity: luz * (1 - fase * 0.3), boxShadow: `0 0 18px ${COR.amarelo}`}} />;
    })}
    <div style={{width: tamanho, height: tamanho, borderRadius: 16, border: `5px solid ${cor}`, background: `linear-gradient(135deg, #1B2A55, #0A1430)`, backgroundImage: 'linear-gradient(rgba(62,198,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(62,198,255,.25) 1px, transparent 1px)', backgroundSize: '16px 16px', boxShadow: `0 0 ${20 + 40 * luz}px ${cor}66`}} />
    <div style={{marginTop: 16, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: cor, whiteSpace: 'nowrap'}}>{rotulo}</div>
  </div>
);

const Porque3: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.sensor - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const cresce = prog(t, M.maior - 0.1, 0.45, saida);
  const luz = prog(t, M.luz1 - 0.1, 0.3);
  const grande = interpolate(cresce, [0, 1], [130, 300]);
  const chips: [number, string, string][] = [
    [M.luz1 - 0.1, '☀️ MAIS LUZ', COR.amarelo],
    [M.nitida - 0.1, '🔍 MAIS NÍTIDA', COR.ciano],
    [M.granulado - 0.15, '✨ MENOS GRANULADO', COR.verde],
  ];
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.sensor - 0.1} top={440} tamanho={58}>O <span style={{color: COR.ciano}}>SENSOR</span></Titulo>
      <Sensor t={t} tamanho={130} rotulo="🤳 FRENTE" cor={COR.vermelho} gotas={3} luz={luz} style={{left: 150, top: 900 - 130}} />
      <Sensor t={t} tamanho={grande} rotulo="📷 TRÁS" cor={COR.verde} gotas={14} luz={luz} style={{left: 640 - (grande - 130) / 2, top: 900 - grande}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        {chips.map(([de, txt, cor]) => (
          <Etiqueta key={txt} t={t} de={de} cor={cor} tamanho={32} style={{position: 'relative'}}>{txt}</Etiqueta>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: vira o celular; olha pra lente, não pra tela ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const gira = interpolate(t, [M.vira - 0.05, M.vira + 0.55], [0, 180], {...clamp, easing: suave});
  const lente = prog(t, M.lentinha - 0.1, 0.3);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Titulo t={t} de={M.vira - 0.1} top={575} tamanho={52}>🔄 VIRA O <span style={{color: COR.amarelo}}>CELULAR</span></Titulo>
      <CelularGira t={t} angulo={gira} largura={260} lente={lente} style={{left: 410, top: 680}} />
      <Etiqueta t={t} de={M.lentinha - 0.05} cor={COR.verde} tamanho={34} style={{left: 90, top: 720, rotate: '-4deg'}}>👁️ OLHA AQUI</Etiqueta>
      <Etiqueta t={t} de={M.tela - 0.1} cor={COR.vermelho} tamanho={34} style={{left: 700, top: 1000, rotate: '4deg'}}>📱 tela ✕</Etiqueta>
      <Carimbo t={t} de={M.tela - 0.05} cor={COR.verde} tamanho={44} rot={-4} style={centro(1250)}>LENTE, NÃO TELA ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: teste de 5 s, cabeça no quadro e fita no chão ----------

// "você não se vê" escrito palavra por palavra, no ritmo da fala.
const NAO_SE_VE = ['você', 'não', 'se', 'vê'].reduce<{w: string; s: number}[]>((l, w) => [...l, {w, s: em(w, l.length ? l[l.length - 1].s : M.como)}], []);

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  // parte 1: o cronômetro do teste (até "confere")
  const p1 = mola(t, M.teste - 0.1, 12, 200) * (1 - prog(t, M.confere - 0.15, 0.25));
  const corre = interpolate(t, [M.cinco, M.confere - 0.1], [0, 1], clamp);
  // parte 2: cabeça cortada → no quadro (até "marca")
  const p2 = prog(t, M.confere - 0.15, 0.25) * (1 - prog(t, M.marca - 0.15, 0.25));
  const arruma = prog(t, M.cortada + 0.25, 0.35, suave);
  // parte 3: fita no chão
  const p3 = prog(t, M.marca - 0.15, 0.25);
  const fita = prog(t, M.fita - 0.05, 0.4, saida);
  const pes = mola(t, M.fica - 0.05, 11, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Etiqueta t={t} de={M.como - 0.1} cor={COR.amarelo} tamanho={34} style={{left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', opacity: 1 - prog(t, M.teste - 0.15, 0.2)}}>🙈 {NAO_SE_VE.filter((p) => t >= p.s - 0.05).map((p) => p.w).join(' ') || '…'}</Etiqueta>
      {p1 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p1}}>
          <Titulo t={t} de={M.teste - 0.1} top={590} tamanho={58}>⏱️ TESTE DE <span style={{color: COR.amarelo}}>5s</span></Titulo>
          <div style={{position: 'absolute', left: 340, top: 720, width: 400, height: 400, borderRadius: 999, background: `conic-gradient(${COR.ciano} ${corre * 360}deg, rgba(255,255,255,.1) 0deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 330, height: 330, borderRadius: 999, background: '#0A1430', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 170, color: COR.branco}}>{Math.max(1, 5 - Math.floor(corre * 5))}</div>
          </div>
          <div style={{position: 'absolute', left: 380, top: 690, fontSize: 40, color: COR.vermelho, opacity: Math.round(t * 3) % 2 ? 1 : 0.3}}>● REC</div>
        </div>
      )}
      {p2 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Moldura q={1} t={t} corte={1 - arruma} rotulo={arruma > 0.5 ? '✓ CABEÇA NO QUADRO' : '✕ CABEÇA CORTADA'} cor={arruma > 0.5 ? COR.verde : COR.vermelho} largura={420} style={{left: 315, top: 570}} />
        </div>
      )}
      {p3 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p3}}>
          {/* o chão em perspectiva com a fita amarela em X */}
          <div style={{position: 'absolute', left: 90, right: 90, top: 640, height: 520, borderRadius: 30, overflow: 'hidden', background: 'linear-gradient(180deg, #8A6A4C, #5E4530)', border: '4px solid rgba(255,255,255,.2)'}}>
            <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0 4px, transparent 4px 120px)', transform: 'perspective(500px) rotateX(35deg)', transformOrigin: '50% 100%'}} />
            {[45, -45].map((r) => (
              <div key={r} style={{position: 'absolute', left: 450 - 160, top: 300, width: 320 * fita, height: 44, background: '#FFD25E', rotate: `${r}deg`, transformOrigin: '50% 50%', translate: `${160 * (1 - fita)}px 0px`, boxShadow: '0 4px 10px rgba(0,0,0,.35)'}} />
            ))}
            {pes > 0.01 && <div style={{position: 'absolute', left: 390, top: 150, fontSize: 130, opacity: pes, translate: `0px ${(1 - pes) * -80}px`}}>👣</div>}
          </div>
          <Carimbo t={t} de={M.fica - 0.05} cor={COR.amarelo} tamanho={48} rot={-4} style={centro(1200)}>📍 SEU LUGAR</Carimbo>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fecho: mesma luz, mesmo celular, vídeo de outro nível ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const ok = mola(t, M.pronto - 0.05, 10, 230);
  const sobe = prog(t, M.nivel - 0.15, 0.4, suave);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(430), opacity: ok, scale: String(interpolate(ok, [0, 1], [1.6, 1]))}}>
        <Pilula cor={COR.verde} tamanho={54}>PRONTO ✓</Pilula>
      </div>
      <Moldura q={sobe} t={t} rotulo={sobe > 0.5 ? '📷 DE TRÁS' : '🤳 DA FRENTE'} cor={sobe > 0.5 ? COR.verde : COR.cinza} largura={380} style={{left: 330, top: 560}} />
      <Etiqueta t={t} de={M.luz2 - 0.1} cor={COR.ciano} style={{left: 70, top: 700, rotate: '-4deg'}}>☀️ mesma luz</Etiqueta>
      <Etiqueta t={t} de={M.celular2 - 0.1} cor={COR.ciano} style={{left: 760, top: 900, rotate: '4deg'}}>📱 mesmo celular</Etiqueta>
      <Carimbo t={t} de={M.nivel - 0.05} cor={COR.verde} tamanho={48} rot={-4} style={centro(1250)}>📷 OUTRO NÍVEL ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: gravar já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ponte - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.gravar - 0.1, 11, 220);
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
        {linha(a, COR.amarelo, '🎬', 'GRAVAR?', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o Reels do bolo de pote na quinta, 19h.';
const LEGENDA_POST = 'Bolo de pote saindo agora! Comenta "EU" pra reservar 🍫';

const RostoPost: React.FC = () => (
  <svg width={116} height={128} viewBox="0 0 200 220">
    <circle cx={100} cy={82} r={86} fill="#1C1210" />
    <path d="M 10 220 Q 20 170 100 166 Q 180 170 190 220 Z" fill={COR.azul} />
    <rect x={84} y={150} width={32} height={30} fill="#6B3F26" />
    <ellipse cx={100} cy={112} rx={58} ry={66} fill="#7A4A2E" />
    <path d="M 78 150 Q 100 166 122 150" stroke="#3A1E12" strokeWidth={5} fill="#3A1E12" strokeLinecap="round" />
  </svg>
);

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
              <RostoPost />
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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: COR.ciano, marginBottom: 18}}>📷 GRAVA MELHOR</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>🔄 Vira o celular: câmera de trás<br />⏱️ Teste de 5s e marca o seu lugar</div>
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
      <Contraste t={t} />
      <Resposta t={t} />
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
  // Abertura: as duas molduras e os três "mesmo"
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'pop', em: 0.12, volume: 0.4},
  {som: 'pop', em: M.mesmo, volume: 0.35},
  {som: 'pop', em: M.celular0 - 0.25, volume: 0.4},
  {som: 'pop', em: M.pessoa - 0.2, volume: 0.4},
  {som: 'pop', em: M.luz0 - 0.15, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: M.camera0 - 0.05, volume: 0.6},
  // Porquê
  {som: 'pop', em: M.todo - 0.1, volume: 0.4},
  {som: 'pop', em: M.frente - 0.1, volume: 0.4},
  {som: 'pop', em: M.ver - 0.1, volume: 0.35},
  {som: 'swoosh', em: M.mas - 0.3, volume: 0.4},
  {som: 'pop', em: M.maioria - 0.1, volume: 0.35},
  {som: 'whoosh_in', em: M.tras1 - 0.3, volume: 0.45},
  {som: 'ding', em: M.melhor - 0.05, volume: 0.5},
  {som: 'swoosh', em: M.sensor - 0.3, volume: 0.35},
  {som: 'whoosh_in', em: M.maior - 0.2, volume: 0.4},
  {som: 'pop', em: M.luz1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.nitida - 0.1, volume: 0.4},
  {som: 'pop', em: M.granulado - 0.15, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'whoosh_in', em: M.vira - 0.15, volume: 0.45},
  {som: 'pop', em: M.vira - 0.1, volume: 0.35},
  {som: 'ding', em: M.lentinha - 0.05, volume: 0.45},
  {som: 'risco', em: M.tela - 0.1, volume: 0.4},
  {som: 'impacto', em: M.tela - 0.05, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.como - 0.1, volume: 0.35},
  {som: 'pop', em: M.teste - 0.1, volume: 0.4},
  {som: 'tique', em: M.cinco, volume: 0.55},
  {som: 'tique', em: M.cinco + 0.35, volume: 0.55},
  {som: 'tique', em: M.cinco + 0.7, volume: 0.55},
  {som: 'swoosh', em: M.confere - 0.3, volume: 0.35},
  {som: 'risco', em: M.cortada - 0.1, volume: 0.4},
  {som: 'ding', em: M.cortada + 0.3, volume: 0.45},
  {som: 'swoosh', em: M.marca - 0.3, volume: 0.35},
  {som: 'risco', em: M.fita - 0.05, volume: 0.5},
  {som: 'impacto', em: M.fica - 0.05, volume: 0.45},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'pop', em: M.luz2 - 0.1, volume: 0.35},
  {som: 'pop', em: M.celular2 - 0.1, volume: 0.35},
  {som: 'ding', em: M.nivel - 0.05, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.ponte - 0.15, volume: 0.4},
  {som: 'pop', em: M.gravar - 0.1, volume: 0.4},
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
    // Até "luz" a abertura (frente × trás) cobre a Luísa e o começo congelado do clipe.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.08, 1.12], punch: true},
    {de: M.camera0 + 0.03, modo: 'cheia', escala: [1.2, 1.24], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // "TESTE DE 5s" e o cronômetro já dizem o que ela fala
    [M.teste - 0.1, M.confere - 0.15],
    // o carimbo "OUTRO NÍVEL" já diz o que ela fala
    [M.nivel - 0.1, M.ponte - 0.15],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acessa - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'frente,': COR.vermelho, 'melhor.': COR.verde, 'maior,': COR.verde, 'luz': COR.amarelo, 'nítida,': COR.ciano, 'vira': COR.amarelo, 'lentinha': COR.verde, 'tela.': COR.vermelho, 'cortada': COR.vermelho, 'fita': COR.amarelo, 'nível.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
