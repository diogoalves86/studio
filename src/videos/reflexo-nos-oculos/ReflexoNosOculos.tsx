import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 096 · Mesmos óculos, mesma luz. Num vídeo, dá pra ver os seus olhos. No outro, só o reflexo.
// Porquê: a luz bate de frente na lente e volta direto pra câmera; ninguém vê o seu olhar.
// Dica 1: tira a luz da frente (luz ou janela de lado, na diagonal). Dica 2: levanta um tiquinho as hastes acima da orelha.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 095. Rosto, óculos e raios de luz desenhados (ilustrativos).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const some = em('some', segunda);
const camera2 = em('câmera', some);
const ponte = em('e', camera2);
const M = {
  mesmos: em('mesmos'),
  mesma0: em('mesma'),
  luz0: em('luz'),
  num: em('num'),
  olhos: em('olhos'),
  no: em('no', T.a),
  outro: em('outro'),
  so: em('só', em('no', TRECHOS.a)),
  reflexo0: em('reflexo'),
  reflexo1: em('reflexo', T.meio),
  bate: em('bate'),
  frente1: em('frente'),
  lente1: em('lente'),
  volta: em('volta'),
  camera1: em('câmera'),
  ninguem: em('ninguém'),
  olhar: em('olhar'),
  primeira,
  tira: em('tira'),
  frente2: em('frente', primeira),
  poe: em('põe'),
  janela: em('janela'),
  lado: em('lado'),
  diagonal: em('diagonal'),
  brilho: em('brilho'),
  sai: em('sai'),
  segunda,
  levanta: em('levanta'),
  hastes: em('hastes'),
  orelha: em('orelha'),
  inclina: em('inclina'),
  baixo: em('baixo'),
  some,
  camera2,
  ponte,
  acertar: em('acertar', ponte),
  postar: em('postar', ponte),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda', em('sugere')),
  agenda: em('agenda', em('sugere')),
  aprova: em('aprova'),
  acesse: em('acesse'),
  endereco: em('digosocial.com'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 095) ----------

const Grade: React.FC<{t: number}> = ({t}) => {
  const o = prog(t, T.meio, 0.4) * (1 - prog(t, T.b - 0.3, 0.3));
  if (o <= 0) return null;
  return <AbsoluteFill style={{opacity: 0.22 * o, backgroundImage: 'radial-gradient(rgba(62,198,255,.9) 2px, transparent 2.5px)', backgroundSize: '54px 54px', backgroundPosition: `${(t * 8) % 54}px ${(t * 14) % 54}px`, maskImage: 'radial-gradient(circle at 50% 45%, black 20%, transparent 75%)'}} />;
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

// ---------- Peças do 096 (desenhadas; ilustrativas) ----------

// Rosto de frente com óculos. `brilho` 0–1 = reflexo branco cobrindo as lentes (os olhos somem).
const Rosto: React.FC<{brilho: number; t: number; w?: number}> = ({brilho, t, w = 380}) => {
  const pisca = Math.abs(Math.sin(t * 0.9)) > 0.985 ? 0.15 : 1;
  const lente = (cx: number) => (
    <g>
      <rect x={cx - 62} y={190} width={124} height={92} rx={34} fill="rgba(200,230,255,.12)" stroke="#1B1B1B" strokeWidth={10} />
      <ellipse cx={cx} cy={236} rx={17} ry={19 * pisca} fill="#1A0F0A" />
      <circle cx={cx + 6} cy={229} r={5} fill="#fff" opacity={pisca} />
      <g opacity={brilho} clipPath={`url(#l${cx})`}>
        <rect x={cx - 62} y={190} width={124} height={92} fill="rgba(255,255,255,.92)" />
        <rect x={cx - 90} y={170} width={36} height={150} fill="#fff" transform={`rotate(28 ${cx} 236)`} />
      </g>
      <clipPath id={`l${cx}`}>
        <rect x={cx - 62} y={190} width={124} height={92} rx={34} />
      </clipPath>
    </g>
  );
  return (
    <svg width={w} height={w * 1.15} viewBox="0 0 400 460" style={{overflow: 'visible'}}>
      <ellipse cx={200} cy={180} rx={175} ry={165} fill="#2A1A12" />
      <ellipse cx={200} cy={250} rx={135} ry={165} fill="#8A5A3C" />
      <circle cx={70} cy={150} r={42} fill="#2A1A12" />
      <circle cx={330} cy={150} r={42} fill="#2A1A12" />
      <circle cx={130} cy={95} r={50} fill="#2A1A12" />
      <circle cx={270} cy={95} r={50} fill="#2A1A12" />
      <path d="M150 345 Q200 380 250 345" stroke="#4A2A1A" strokeWidth={10} fill="none" strokeLinecap="round" />
      {lente(132)}
      {lente(268)}
      <path d="M194 232 Q200 222 206 232" stroke="#1B1B1B" strokeWidth={10} fill="none" />
    </svg>
  );
};

// Quadro de "vídeo" com o rosto: borda verde (olhos ✓) ou vermelha (reflexo ✕).
const Quadro: React.FC<{t: number; e: number; brilho: number; rotulo: string; cor?: string; top: number; marca?: React.ReactNode}> = ({t, e, brilho, rotulo, cor = 'rgba(255,255,255,.25)', top, marca}) => (
  <div style={{position: 'absolute', left: 170, right: 170, top, height: 560, borderRadius: 36, overflow: 'hidden', background: 'linear-gradient(180deg, #2B4A8F, #13214A)', border: `6px solid ${cor}`, opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}>
      <Rosto t={t} brilho={brilho} w={360} />
    </div>
    <div style={{position: 'absolute', left: 22, top: 18, padding: '6px 14px', borderRadius: 12, background: 'rgba(0,0,0,.55)', fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.branco}}>{rotulo}</div>
    {marca}
  </div>
);

// Diagrama de cima: rosto com óculos em cima, celular embaixo, a luz anda da frente para o lado.
// `lado` 0 = luz ao lado do celular (de frente), 1 = luz de lado, na diagonal. Raio: luz → lente → (câmera | fora).
const Diagrama: React.FC<{t: number; e: number; lado: number; raio: number; volta: number; top?: number}> = ({t, e, lado, raio, volta, top = 560}) => {
  const lx = interpolate(lado, [0, 1], [330, 70]);
  const ly = interpolate(lado, [0, 1], [610, 250]);
  const lenteX = 440;
  const lenteY = 175;
  // Reflexo: de frente volta para o celular; de lado vai para o outro lado (sai da lente).
  const fx = interpolate(lado, [0, 1], [440, 840]);
  const fy = interpolate(lado, [0, 1], [600, 300]);
  const corVolta = lado > 0.5 ? COR.verde : COR.vermelho;
  const seg = (x1: number, y1: number, x2: number, y2: number, k: number) => ({x1, y1, x2: x1 + (x2 - x1) * k, y2: y1 + (y2 - y1) * k});
  const r1 = seg(lx, ly, lenteX, lenteY, raio);
  const r2 = seg(lenteX, lenteY, fx, fy, volta);
  const pulso = 0.6 + 0.4 * Math.abs(Math.sin(t * 6));
  return (
    <div style={{position: 'absolute', left: 100, top, width: 880, height: 700, opacity: e, scale: String(0.9 + 0.1 * e)}}>
      <svg width={880} height={700} viewBox="0 0 880 700" style={{overflow: 'visible'}}>
        <defs>
          <marker id="seta" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={corVolta} />
          </marker>
        </defs>
        {/* cabeça vista de cima + óculos */}
        <ellipse cx={440} cy={95} rx={120} ry={95} fill="#2A1A12" />
        <rect x={330} y={160} width={220} height={22} rx={10} fill="#1B1B1B" />
        <rect x={350} y={163} width={70} height={16} rx={6} fill="rgba(200,230,255,.7)" />
        <rect x={460} y={163} width={70} height={16} rx={6} fill="rgba(200,230,255,.7)" />
        {/* raio de ida (amarelo) e de volta */}
        {raio > 0.01 && <line {...r1} stroke={COR.amarelo} strokeWidth={10} strokeLinecap="round" strokeDasharray="22 14" strokeDashoffset={-t * 120} />}
        {volta > 0.01 && <line {...r2} stroke={corVolta} strokeWidth={10} strokeLinecap="round" strokeDasharray="22 14" strokeDashoffset={-t * 120} markerEnd="url(#seta)" />}
        {volta > 0.3 && <circle cx={lenteX} cy={lenteY} r={30 * pulso} fill="rgba(255,255,255,.55)" />}
      </svg>
      {/* celular (câmera) */}
      <div style={{position: 'absolute', left: 440 - 55, top: 560, width: 110, height: 150, borderRadius: 22, background: '#0B0F1E', border: '5px solid #9AA7C7', display: 'flex', justifyContent: 'center'}}>
        <div style={{marginTop: 12, width: 22, height: 22, borderRadius: 99, background: '#3EC6FF'}} />
      </div>
      {/* luz (abajur/janela) */}
      <div style={{position: 'absolute', left: lx - 55, top: ly - 55, width: 110, height: 110, borderRadius: 99, background: 'radial-gradient(circle, #FFF6C2 0%, #FFD84D 55%, rgba(255,216,77,0) 72%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64}}>💡</div>
    </div>
  );
};

// Perfil (de lado): cabeça olhando pra direita, haste da orelha até a lente. `inclina` 0–1 = haste levantada.
const Perfil: React.FC<{t: number; e: number; inclina: number; raio: number; top?: number}> = ({t, e, inclina, raio, top = 560}) => {
  const ang = 12 * inclina;
  // A lente gira em torno do apoio do nariz: com a haste mais alta, a parte de baixo encosta no rosto (lente olhando pra baixo).
  const lenteX = 560;
  const lenteY = 330;
  const rad = (ang * Math.PI) / 180;
  // Raio da câmera (da direita) → lente → volta pra câmera (reto) ou desce (inclinada: ângulo dobra).
  const ox = 860;
  const oy = 330;
  const dx = interpolate(inclina, [0, 1], [860, 760]);
  const dy = interpolate(inclina, [0, 1], [330, 330 + Math.tan(2 * rad) * 220 + 200]);
  const k1 = Math.min(1, raio * 2);
  const k2 = Math.max(0, raio * 2 - 1);
  const cor = inclina > 0.5 ? COR.verde : COR.vermelho;
  return (
    <div style={{position: 'absolute', left: 100, top, width: 880, height: 640, opacity: e, scale: String(0.9 + 0.1 * e)}}>
      <svg width={880} height={640} viewBox="0 0 880 640" style={{overflow: 'visible'}}>
        {/* cabeça de perfil */}
        <path d="M300 90 Q470 60 545 200 Q560 250 590 300 Q600 320 575 330 Q585 380 565 420 Q560 470 500 480 Q470 560 400 600 L250 600 Q170 480 190 330 Q200 140 300 90 Z" fill="#8A5A3C" />
        <path d="M300 80 Q470 40 548 190 Q470 140 380 160 Q300 190 250 300 Q200 240 220 160 Q250 95 300 80 Z" fill="#2A1A12" />
        <ellipse cx={330} cy={330} rx={30} ry={48} fill="#7A4C30" />
        {/* óculos: haste + lente, girando no apoio do nariz */}
        <g transform={`rotate(${ang} ${lenteX} ${lenteY - 30})`}>
          <line x1={lenteX} y1={lenteY - 30} x2={330} y2={lenteY - 30} stroke="#1B1B1B" strokeWidth={12} strokeLinecap="round" />
          <rect x={lenteX - 4} y={lenteY - 70} width={16} height={110} rx={8} fill="rgba(200,230,255,.85)" stroke="#1B1B1B" strokeWidth={6} />
        </g>
        {inclina > 0.05 && <path d={`M330 ${lenteY - 30} l0 -40`} stroke={COR.amarelo} strokeWidth={8} markerEnd="url(#s2)" opacity={inclina} />}
        <defs>
          <marker id="s2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={COR.amarelo} /></marker>
          <marker id="s3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={cor} /></marker>
        </defs>
        {/* luz de frente → lente → volta */}
        {k1 > 0.01 && <line x1={ox} y1={oy - 40} x2={ox + (lenteX + 8 - ox) * k1} y2={oy - 40 + (lenteY - 30 - (oy - 40)) * k1} stroke={COR.amarelo} strokeWidth={9} strokeDasharray="20 12" strokeDashoffset={-t * 120} />}
        {k2 > 0.01 && <line x1={lenteX + 8} y1={lenteY - 30} x2={lenteX + 8 + (dx - lenteX - 8) * k2} y2={lenteY - 30 + (dy - lenteY + 30) * k2} stroke={cor} strokeWidth={9} strokeDasharray="20 12" strokeDashoffset={-t * 120} markerEnd="url(#s3)" />}
      </svg>
      {/* celular à direita */}
      <div style={{position: 'absolute', left: 800, top: 230, width: 70, height: 140, borderRadius: 16, background: '#0B0F1E', border: '5px solid #9AA7C7'}}>
        <div style={{position: 'absolute', left: -6, top: 44, width: 18, height: 18, borderRadius: 99, background: '#3EC6FF'}} />
      </div>
    </div>
  );
};

// ---------- Abertura: os dois vídeos lado a lado ----------

// O clipe A começa em «Num» (trecho a); o motion fica até «No outro», e a Luísa entra em «No outro, só o reflexo».
const A0 = M.no - 0.06;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const v1 = mola(t, 0.02, 12, 220);
  const v2 = mola(t, 0.15, 12, 220);
  const ok = t >= M.olhos - 0.05;
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 240, display: 'flex', justifyContent: 'center', gap: 18}}>
        {t >= M.mesmos - 0.05 && <Etiqueta t={t} de={M.mesmos} cor={COR.ciano} tamanho={36} style={{position: 'relative'}}>👓 MESMOS ÓCULOS</Etiqueta>}
        {t >= M.mesma0 - 0.05 && <Etiqueta t={t} de={M.mesma0} cor={COR.amarelo} tamanho={36} style={{position: 'relative'}}>💡 MESMA LUZ</Etiqueta>}
      </div>
      <div style={{position: 'absolute', left: -110, top: 420, width: 1300, scale: '0.82', transformOrigin: '50% 0'}}>
        <Quadro t={t} e={v1} brilho={0} rotulo="VÍDEO 1" top={0} cor={ok ? COR.verde : undefined} marca={ok ? <div style={{position: 'absolute', right: 20, bottom: 20}}><Carimbo t={t} de={M.olhos - 0.05} cor={COR.verde} tamanho={52} rot={-4} style={{position: 'relative'}}>👀 OLHOS ✓</Carimbo></div> : undefined} />
        <Quadro t={t} e={v2} brilho={1} rotulo="VÍDEO 2" top={620} />
      </div>
    </AbsoluteFill>
  );
};

const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  const ref = t >= M.so - 0.12;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: ref ? '3deg' : '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: ref ? COR.vermelho : COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: ref ? COR.branco : COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>{ref ? '✨ SÓ O REFLEXO ✕' : '📹 NO VÍDEO 2…'}</div>
    </div>
  );
};

const SoReflexo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.so - 0.15 || t >= T.meio) return null;
  const e = mola(t, M.so - 0.1, 12, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  return (
    <div style={{position: 'absolute', left: 64, top: 400, width: 520, height: 600, borderRadius: 36, overflow: 'hidden', background: 'linear-gradient(180deg, #2B4A8F, #13214A)', border: `6px solid ${COR.vermelho}`, opacity: e, translate: `${(1 - e) * -120}px 0px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}>
        <Rosto t={t} brilho={1} w={380} />
      </div>
      <div style={{position: 'absolute', left: 22, top: 18, padding: '6px 14px', borderRadius: 12, background: 'rgba(0,0,0,.55)', fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.branco}}>VÍDEO 2</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['💡 LUZ DE LADO', '👓 HASTE UM POUCO ACIMA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: a luz bate de frente e volta direto pra câmera ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const rosto = t >= M.ninguem - 0.1;
  const e = mola(t, M.reflexo1 - 0.1, 12, 220) * (1 - prog(t, M.ninguem - 0.2, 0.2));
  const raio = interpolate(t, [M.bate - 0.05, M.frente1 + 0.35], [0, 1], clamp);
  const volta = interpolate(t, [M.volta - 0.05, M.camera1 + 0.1], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      {!rosto && (
        <>
          <Diagrama t={t} e={e} lado={0} raio={raio} volta={volta} />
          {t >= M.frente1 - 0.1 && t < M.volta - 0.1 && <Etiqueta t={t} de={M.frente1 - 0.05} cor={COR.amarelo} tamanho={40} style={centro(420)}>💡 LUZ DE FRENTE</Etiqueta>}
          {t >= M.volta - 0.1 && <Carimbo t={t} de={M.camera1 - 0.05} cor={COR.vermelho} tamanho={46} rot={-4} style={centro(420)}>↩ DIRETO NA CÂMERA</Carimbo>}
        </>
      )}
      {rosto && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', opacity: mola(t, M.ninguem - 0.1, 12, 220)}}>
            <Rosto t={t} brilho={1} w={460} />
          </div>
          <Carimbo t={t} de={M.olhar - 0.05} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1130)}>👀 OLHAR ESCONDIDO ✕</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: tira a luz da frente (luz ou janela de lado, na diagonal) ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const rosto = t >= M.brilho - 0.1;
  const e = mola(t, M.tira - 0.1, 12, 220) * (1 - prog(t, M.brilho - 0.25, 0.2));
  const lado = interpolate(t, [M.poe, M.diagonal + 0.4], [0, 1], {...clamp, easing: (x) => x * x * (3 - 2 * x)});
  const brilho = interpolate(t, [M.brilho, M.sai + 0.2], [0.6, 0], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!rosto && <Diagrama t={t} e={e} lado={lado} raio={1} volta={1} top={600} />}
      {!rosto && t >= M.tira - 0.1 && t < M.poe - 0.05 && <Etiqueta t={t} de={M.tira - 0.05} cor={COR.vermelho} tamanho={40} style={centro(1300)}>🚫 LUZ DE FRENTE</Etiqueta>}
      {!rosto && t >= M.poe - 0.05 && t < M.diagonal - 0.1 && <Etiqueta t={t} de={M.janela - 0.05} cor={COR.amarelo} tamanho={40} style={centro(1300)}>🪟 LUZ OU JANELA DE LADO</Etiqueta>}
      {!rosto && t >= M.diagonal - 0.1 && <Carimbo t={t} de={M.diagonal - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(1300)}>↗ NA DIAGONAL</Carimbo>}
      {rosto && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', opacity: mola(t, M.brilho - 0.1, 12, 220)}}>
            <Rosto t={t} brilho={brilho} w={440} />
          </div>
          <Carimbo t={t} de={M.sai - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(1150)}>✓ SAIU DA LENTE</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: levanta um tiquinho as hastes acima da orelha ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.acertar + 0.2);
  if (!st) return null;
  const rosto = t >= M.some - 0.1;
  const e = mola(t, M.levanta - 0.1, 12, 220) * (1 - prog(t, M.some - 0.25, 0.2));
  const inclina = interpolate(t, [M.levanta, M.orelha + 0.3], [0, 1], {...clamp, easing: (x) => x * x * (3 - 2 * x)});
  const raio = interpolate(t, [M.inclina - 0.1, M.baixo + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!rosto && <Perfil t={t} e={e} inclina={inclina} raio={raio} top={600} />}
      {!rosto && t >= M.hastes - 0.1 && t < M.inclina - 0.1 && <Etiqueta t={t} de={M.hastes - 0.05} cor={COR.amarelo} tamanho={38} style={centro(1290)}>👂 HASTE UM POUCO ACIMA DA ORELHA</Etiqueta>}
      {!rosto && t >= M.inclina - 0.1 && <Carimbo t={t} de={M.baixo - 0.05} cor={COR.verde} tamanho={44} rot={-4} style={centro(1290)}>↘ LENTE INCLINA PRA BAIXO</Carimbo>}
      {rosto && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', opacity: mola(t, M.some - 0.1, 12, 220)}}>
            <Rosto t={t} brilho={interpolate(t, [M.some - 0.1, M.some + 0.4], [0.8, 0], clamp)} w={440} />
          </div>
          <Carimbo t={t} de={M.camera2 - 0.05} cor={COR.verde} tamanho={38} rot={-4} style={centro(1150)}>✓ REFLEXO FORA DA CÂMERA</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Ponte (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.acertar + 0.1, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.acertar + 0.15, 11, 220);
  const b = mola(t, M.postar - 0.1, 11, 220);
  const linha = (e: number, cor: string, icone: string, verbo: string, resto: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 36px', borderRadius: 32, ...caixa, border: `4px solid ${cor}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
      <div style={{fontSize: 90}}>{icone}</div>
      <div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 50, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '💡', 'ACERTAR A LUZ', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels do bolo de perto, com a luz da janela. Quinta, 19h.';
const LEGENDA_POST = 'Bolo de ninho com morango 🍓 Encomendas pelo direct!';

const Ponte2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.digo1 - 0.15, M.acesse - 0.15);
  if (!st) return null;
  const logo = mola(t, M.digo1 - 0.1, 11, 190);
  const sug = mola(t, M.sugere - 0.1, 12, 200);
  const pronto = mola(t, M.escreve - 0.1, 12, 200);
  const agenda = mola(t, M.agenda - 0.1, 10, 230);
  const aprovado = t >= M.aprova + 0.12;
  const site = mola(t, M.site - 0.1, 10, 230);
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
        <div style={{position: 'absolute', left: 90, right: 90, top: 790, padding: 30, ...caixa, border: `4px solid ${COR.verde}`, opacity: pronto, translate: `0px ${(1 - pronto) * 80}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.verde, letterSpacing: 2}}>POST PRONTO</div>
          <div style={{marginTop: 14, display: 'flex', gap: 20, alignItems: 'center'}}>
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🍓</div>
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
      <Toque t={t} de={M.agenda + 0.1} toque={M.aprova} x={540} y={1105} />
    </AbsoluteFill>
  );
};

// Endereço do site: entra com "Acesse", escrito exatamente "digosocial.com", e fica até o botão Seguir (≥ 2 s).
const B1 = M.segue + 0.2;
const B2 = M.toda - 0.2;

const Endereco: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.acesse - 0.15, B1 - 0.05, 0);
  if (!st) return null;
  const logo = mola(t, M.acesse - 0.12, 11, 200);
  const end = mola(t, M.endereco - 0.05, 10, 230);
  const bio = mola(t, M.endereco + 0.45, 10, 230);
  const brilho = 0.5 + 0.5 * Math.abs(Math.sin(t * 4));
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 480, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, opacity: logo, scale: String(0.6 + 0.4 * logo)}}>
        <Img src={ARQ.logo} style={{width: 96, height: 96, borderRadius: 24}} />
        <div style={{padding: '10px 22px', borderRadius: 18, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.ciano}}>🌐 SITE</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', opacity: logo}}>
        <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 40, color: COR.cinza}}>👉 ACESSE</div>
      </div>
      {end > 0.01 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 720, display: 'flex', justifyContent: 'center', opacity: end, scale: String(interpolate(end, [0, 1], [1.5, 1]))}}>
          <div style={{padding: '30px 44px', borderRadius: 36, background: '#FFFFFF', boxShadow: `0 0 ${40 + 40 * brilho}px rgba(62,198,255,.55)`, fontFamily: MONT, fontWeight: 900, fontSize: 104, color: COR.marinho, letterSpacing: -1, whiteSpace: 'nowrap'}}>
            digosocial<span style={{color: COR.azul}}>.com</span>
          </div>
        </div>
      )}
      {bio > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center', opacity: bio, scale: String(interpolate(bio, [0, 1], [1.7, 1])), rotate: `${2 - (1 - bio) * 8}deg`}}>
          <Pilula cor={COR.ciano} tamanho={48} fundo="linear-gradient(135deg, #2F7BFF, #1FB5E8 60%, #2EE59D)">🔗 LINK NA BIO</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fechamento: seguir (mesmo CTA e mesmo clipe do 015) ----------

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
      <Rotulo t={t} />
      <SoReflexo t={t} />
      <Porque t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Ponte1 t={t} />
      <Ponte2 t={t} />
      <Endereco t={t} />
      <Marcador t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura
  {som: 'whoosh_in', em: 0.02, volume: 0.35},
  {som: 'pop', em: M.mesmos, volume: 0.45},
  {som: 'pop', em: M.mesma0, volume: 0.45},
  {som: 'ding', em: M.olhos - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: A0, volume: 0.4},
  {som: 'impacto', em: M.reflexo0 - 0.05, volume: 0.45},
  // Porquê
  {som: 'whoosh_in', em: M.reflexo1 - 0.3, volume: 0.4},
  {som: 'pop', em: M.frente1 - 0.05, volume: 0.4},
  {som: 'risco', em: M.volta - 0.05, volume: 0.4},
  {som: 'impacto', em: M.camera1 - 0.05, volume: 0.5},
  {som: 'whoosh_in', em: M.ninguem - 0.35, volume: 0.4},
  {som: 'impacto', em: M.olhar - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.tira - 0.05, volume: 0.4},
  {som: 'whoosh_out', em: M.poe - 0.1, volume: 0.4},
  {som: 'pop', em: M.janela - 0.05, volume: 0.4},
  {som: 'ding', em: M.diagonal - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.brilho - 0.35, volume: 0.4},
  {som: 'ding', em: M.sai - 0.05, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'whoosh_in', em: M.levanta - 0.1, volume: 0.4},
  {som: 'pop', em: M.hastes - 0.05, volume: 0.4},
  {som: 'risco', em: M.inclina - 0.1, volume: 0.4},
  {som: 'pop', em: M.baixo - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.some - 0.35, volume: 0.4},
  {som: 'ding', em: M.camera2 - 0.05, volume: 0.5},
  // Ponte
  {som: 'swoosh', em: M.acertar - 0.4, volume: 0.4},
  {som: 'pop', em: M.acertar + 0.15, volume: 0.4},
  {som: 'pop', em: M.postar - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.digo1 - 0.1, volume: 0.45},
  {som: 'pop', em: M.site - 0.1, volume: 0.45},
  {som: 'tecla', em: M.sugere, volume: 0.35},
  {som: 'pop', em: M.escreve - 0.1, volume: 0.4},
  {som: 'tecla', em: M.legenda, volume: 0.35},
  {som: 'pop', em: M.agenda - 0.1, volume: 0.4},
  {som: 'toque', em: M.aprova, volume: 0.6},
  {som: 'ding', em: M.aprova + 0.12, volume: 0.55},
  {som: 'swoosh', em: M.acesse - 0.3, volume: 0.4},
  {som: 'impacto', em: M.endereco - 0.05, volume: 0.55},
  {som: 'pop', em: M.endereco + 0.45, volume: 0.45},
  // CTA
  {som: 'swoosh', em: B1, volume: 0.4},
  {som: 'toque', em: M.digo, volume: 0.7},
  {som: 'ding', em: M.digo + 0.05, volume: 0.5},
  {som: 'impacto', em: B2, volume: 0.5},
];

// Abre com os dois vídeos (fora de cena); a Luísa entra em «No outro» e ganha punch-in em «reflexo».
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.12, 1.2], punch: true},
  // «só» (4,84–5,03 s) é momento artificial: a Luísa vai pro card e o vídeo 2 (só reflexo) aparece ao lado.
  {de: M.so - 0.12, modo: 'card'},
  {de: T.meio, modo: 'fora'},
  {de: T.b, modo: 'fora'},
  {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
  {de: B2, modo: 'fora'},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: ESTADOS,
  semLegenda: [
    // abertura: os dois vídeos ocupam a área da legenda; com a Luísa, o rótulo resume
    [0.3, T.meio],
    // porquê/dicas: diagramas, rosto e carimbos ocupam a área da legenda; o que é dito está escrito
    [T.meio, M.primeira - 0.15],
    [M.primeira + 0.6, M.acertar + 0.2],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'reflexo.': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
