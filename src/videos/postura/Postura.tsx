import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 054 · Mesma pessoa, mesmo texto. Só mudou a postura.
// Sentada no sofá, encolhida: o ombro cai, a voz sai pra dentro e quem assiste lê insegurança. Dica 1: grava em pé (ou na
// pontinha da cadeira), costas retas. Dica 2: antes de gravar, sobe os ombros, leva pra trás e solta. Ponte: o Digo Social é
// um site; "Acesse digosocial.com". CTA de seguir. Código-base: 052.

const T = TRECHOS;
const segunda = em('segunda', T.meio);
const M = {
  pessoa: em('pessoa'),
  texto: em('texto'),
  so: em('só'),
  mudou: em('mudou'),
  postura0: em('postura'),
  sentada: em('sentada'),
  encolhida: em('encolhida'),
  ombro: em('ombro'),
  voz1: em('voz', T.meio),
  quem: em('quem', T.meio),
  inseguranca: em('insegurança'),
  desconfia: em('desconfia'),
  primeira: em('primeira'),
  grava: em('grava'),
  pontinha: em('pontinha'),
  costas: em('costas'),
  segunda,
  antes: em('antes'),
  sobe: em('sobe'),
  leva: em('leva'),
  solta: em('solta'),
  peito: em('peito'),
  firme: em('firme'),
  pronto: em('pronto'),
  seguranca: em('segurança'),
  ponte: em('e', em('assunto')),
  fazer: em('gravar', em('assunto')),
  postar: em('postar'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova'),
  acesse: em('acesse'),
  endereco: em('digosocial'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 049) ----------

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


// ---------- Peças do 054: o boneco de postura (encolhido × reto) ----------

// curva 1 = encolhida (costas curvas, ombro caído, cabeça baixa); 0 = reta. `ombro` sobe (-1) ou desce (+1) os ombros.
const Boneco: React.FC<{curva: number; ombro?: number; cor?: string; w?: number; sentada?: boolean}> = ({curva, ombro = 0, cor = '#fff', w = 360, sentada = false}) => {
  const c = curva;
  const quadril = {x: 180, y: 430};
  const pescoco = {x: 180 + 70 * c, y: 170 + 40 * c};
  const ctrl = {x: 180 - 70 * c, y: 300};
  const cabeca = {x: pescoco.x + 30 * c, y: pescoco.y - 70 + 25 * c};
  const oy = pescoco.y + 30 + 30 * c + 25 * ombro;
  return (
    <svg width={w} height={w * 1.6} viewBox="0 0 360 580">
      {sentada && <rect x={60} y={420} width={240} height={50} rx={18} fill="rgba(255,255,255,.15)" />}
      <path d={`M ${quadril.x} ${quadril.y} Q ${ctrl.x} ${ctrl.y} ${pescoco.x} ${pescoco.y}`} stroke={cor} strokeWidth={22} fill="none" strokeLinecap="round" />
      <line x1={pescoco.x - 70 + 20 * c} y1={oy + 10 * c} x2={pescoco.x + 70 - 20 * c} y2={oy + 10 * c} stroke={cor} strokeWidth={20} strokeLinecap="round" />
      <path d={`M ${pescoco.x - 70 + 20 * c} ${oy + 10 * c} Q ${pescoco.x - 60} ${oy + 120} ${pescoco.x - 10 + 40 * c} ${oy + 190 - 30 * c}`} stroke={cor} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={`M ${pescoco.x + 70 - 20 * c} ${oy + 10 * c} Q ${pescoco.x + 70} ${oy + 120} ${pescoco.x + 30 + 20 * c} ${oy + 190 - 30 * c}`} stroke={cor} strokeWidth={16} fill="none" strokeLinecap="round" />
      <line x1={quadril.x} y1={quadril.y} x2={quadril.x - 40} y2={sentada ? 440 : 570} stroke={cor} strokeWidth={18} strokeLinecap="round" />
      <line x1={quadril.x} y1={quadril.y} x2={quadril.x + 40} y2={sentada ? 440 : 570} stroke={cor} strokeWidth={18} strokeLinecap="round" />
      {sentada && <><line x1={140} y1={440} x2={150} y2={570} stroke={cor} strokeWidth={18} strokeLinecap="round" /><line x1={220} y1={440} x2={230} y2={570} stroke={cor} strokeWidth={18} strokeLinecap="round" /></>}
      <circle cx={cabeca.x} cy={cabeca.y} r={52} fill={cor} />
    </svg>
  );
};

// ---------- Abertura: mesma pessoa, mesmo texto ----------

// o sincronia.md marca 1,86–2,07 s («Só») como artificial: o motion segue até antes de "mudou".
const A0 = M.mudou - 0.1;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const p = mola(t, M.pessoa - 0.05, 12, 220);
  const tx = mola(t, M.texto - 0.05, 12, 220);
  const lado = (x: number) => (
    <div style={{width: 400, height: 560, borderRadius: 36, ...caixa, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, translate: `${x}px 0px`}}>
      <div style={{fontSize: 170, opacity: p, scale: String(0.6 + 0.4 * p)}}>👩🏾</div>
      <div style={{width: 300, padding: '16px 20px', borderRadius: 20, background: '#fff', opacity: tx, scale: String(0.7 + 0.3 * tx)}}>
        {[1, 0.8, 0.9].map((w, i) => <div key={i} style={{height: 14, width: `${w * 100}%`, borderRadius: 9, background: '#C9D2E8', marginTop: i ? 10 : 0}} />)}
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 60, right: 60, top: 470, display: 'flex', justifyContent: 'space-between'}}>
        {lado(0)}
        {lado(0)}
      </div>
      <Etiqueta t={t} de={M.pessoa - 0.05} cor={COR.ciano} tamanho={34} style={{left: 0, right: 0, top: 1060, display: 'flex', justifyContent: 'center'}}>👤 MESMA PESSOA</Etiqueta>
      <Etiqueta t={t} de={M.texto - 0.05} cor={COR.ciano} tamanho={34} style={{left: 0, right: 0, top: 1150, display: 'flex', justifyContent: 'center'}}>📝 MESMO TEXTO</Etiqueta>
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho (família 7, contraste), em amarelo: sem alerta vermelho.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  return (
    <div style={{position: 'absolute', ...centro(250), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: COR.branco, whiteSpace: 'nowrap'}}>
        🔁 ACHA A <span style={{color: COR.amarelo}}>DIFERENÇA</span>
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🧍 EM PÉ', '🔄 SOBE, TRÁS, SOLTA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): sentada no sofá, encolhida, ombro cai, voz pra dentro ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.quem - 0.15);
  if (!st) return null;
  const curva = suave(prog(t, M.encolhida - 0.05, 0.5));
  const ombro = suave(prog(t, M.ombro, 0.4));
  const voz = mola(t, M.voz1 - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <Etiqueta t={t} de={T.meio + 0.05} cor={COR.cinza} tamanho={36} style={{left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center'}}>🛋️ SENTADA NO SOFÁ</Etiqueta>
      <div style={{position: 'absolute', left: 120, top: 560, opacity: mola(t, M.sentada, 12, 220)}}>
        <Boneco curva={curva} ombro={ombro} sentada w={330} />
      </div>
      {ombro > 0.05 && <div style={{position: 'absolute', left: 470, top: 690, fontSize: 70, opacity: ombro, translate: `0px ${ombro * 30}px`}}>⬇️</div>}
      {voz > 0.01 && (
        <div style={{position: 'absolute', right: 90, top: 640, opacity: voz, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
          <div style={{fontSize: 90}}>🔉</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.cinza, textAlign: 'center'}}>VOZ PRA<br />DENTRO</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): quem assiste lê insegurança e desconfia ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.quem - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const bal = mola(t, M.desconfia - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(450), fontSize: 160, opacity: mola(t, M.quem, 12, 220)}}>👀</div>
      <Carimbo t={t} de={M.inseguranca - 0.05} cor={COR.vermelho} tamanho={56} rot={-5} style={centro(700)}>😟 INSEGURA?</Carimbo>
      {bal > 0.01 && (
        <div style={{position: 'absolute', left: 140, right: 140, top: 900, padding: '24px 30px', borderRadius: 30, background: '#fff', opacity: bal, scale: String(0.7 + 0.3 * bal), fontFamily: INTER, fontWeight: 800, fontSize: 42, color: '#121735', textAlign: 'center'}}>
          🤨 “Será que sabe mesmo?”
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: grava em pé (ou na pontinha da cadeira), costas retas ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const reto = mola(t, M.grava - 0.1, 12, 220);
  const linha = suave(prog(t, M.costas - 0.05, 0.4));
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Titulo t={t} de={M.grava - 0.1} top={540} tamanho={54}>🧍 GRAVA <span style={{color: COR.verde}}>EM PÉ</span></Titulo>
      <div style={{position: 'absolute', left: 110, top: 640, opacity: reto}}>
        <Boneco curva={0} cor={COR.verde} w={300} />
        {linha > 0.01 && <div style={{position: 'absolute', left: 146, top: 100, width: 8, height: 340 * linha, borderRadius: 9, background: COR.amarelo, boxShadow: `0 0 20px ${COR.amarelo}`}} />}
      </div>
      <Etiqueta t={t} de={M.pontinha - 0.1} cor={COR.ciano} tamanho={32} style={{right: 70, top: 760, rotate: '3deg'}}>🪑 ou na ponta da cadeira</Etiqueta>
      <Etiqueta t={t} de={M.costas - 0.1} cor={COR.amarelo} tamanho={34} style={{right: 110, top: 900, rotate: '-2deg'}}>📏 COSTAS RETAS</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: antes de gravar, sobe os ombros, leva pra trás e solta ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const passos: [string, string, number][] = [['⬆️', 'SOBE', M.sobe], ['⬅️', 'PRA TRÁS', M.leva], ['⬇️', 'SOLTA', M.solta]];
  const ombro = t < M.sobe ? 0 : t < M.leva ? -suave(prog(t, M.sobe, 0.3)) : t < M.solta ? -1 : -1 + suave(prog(t, M.solta, 0.3));
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Titulo t={t} de={M.antes - 0.1} top={540} tamanho={50}>🎬 ANTES <span style={{color: COR.amarelo}}>DE GRAVAR</span></Titulo>
      <div style={{position: 'absolute', left: 80, right: 80, top: 650, display: 'flex', gap: 20, justifyContent: 'center'}}>
        {passos.map(([emo, nome, de], i) => {
          const e = mola(t, de - 0.08, 11, 230);
          const ativo = t >= de - 0.08 && (i === 2 || t < passos[i + 1][2] - 0.08);
          return (
            <div key={nome} style={{width: 280, height: 230, borderRadius: 28, ...caixa, border: `5px solid ${ativo ? COR.verde : 'rgba(255,255,255,.18)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: e, scale: String(interpolate(e, [0, 1], [1.4, 1]))}}>
              <div style={{fontSize: 90}}>{emo}</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco}}>{i + 1}. {nome}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 390, top: 900, opacity: mola(t, M.sobe - 0.1, 12, 220)}}>
        <Boneco curva={0} ombro={ombro} cor={COR.ciano} w={180} />
      </div>
      <Etiqueta t={t} de={M.peito - 0.1} cor={COR.verde} tamanho={30} style={{left: 70, top: 980, rotate: '-3deg'}}>💪 PEITO ABRE</Etiqueta>
      <Etiqueta t={t} de={M.firme - 0.1} cor={COR.verde} tamanho={30} style={{right: 70, top: 1060, rotate: '3deg'}}>🔊 VOZ FIRME</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Fecho: a mesma segurança que você tem no assunto ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const v = suave(prog(t, M.pronto + 0.2, 0.6));
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, opacity: mola(t, M.pronto, 12, 220)}}>
        <div style={{opacity: 1 - 0.6 * v}}><Boneco curva={1} cor={COR.cinza} w={200} /></div>
        <div style={{fontSize: 90, color: COR.amarelo}}>➜</div>
        <div style={{opacity: 0.4 + 0.6 * v}}><Boneco curva={0} cor={COR.verde} w={200} /></div>
      </div>
      <Carimbo t={t} de={M.seguranca - 0.05} cor={COR.verde} tamanho={56} rot={-4} style={centro(1000)}>😎 SEGURANÇA ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: editar o vídeo já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ponte - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.fazer - 0.1, 11, 220);
  const b = mola(t, M.postar - 0.1, 11, 220);
  const linha = (e: number, cor: string, icone: string, verbo: string, resto: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 36px', borderRadius: 32, ...caixa, border: `4px solid ${cor}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
      <div style={{fontSize: 90}}>{icone}</div>
      <div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '🎥', 'GRAVAR', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste a dica de uso do produto na sexta, 19h.';
const LEGENDA_POST = 'Três jeitos de usar o nosso produto no dia a dia ✨';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>✨</div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 30, lineHeight: 1.3, color: COR.branco, minHeight: 80}}>
                {digitar(t, M.legenda - 0.1, M.agenda - 0.2, LEGENDA_POST)}
                {t >= M.legenda - 0.1 && t < M.agenda - 0.2 && <Cursor t={t} />}
              </div>
              {agenda > 0.01 && (
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 sexta, 19h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ sexta, 19h' : 'Aprovar'}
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
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Fecho t={t} />
      <Ponte1 t={t} />
      <Ponte2 t={t} />
      <Endereco t={t} />
      <CardVoz t={t} />
      <Marcador t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura: mesma pessoa, mesmo texto
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'pop', em: M.pessoa - 0.05, volume: 0.45},
  {som: 'pop', em: M.texto - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'whoosh_out', em: M.encolhida - 0.2, volume: 0.35},
  {som: 'risco', em: M.ombro, volume: 0.4},
  {som: 'pop', em: M.voz1 - 0.1, volume: 0.4},
  {som: 'swoosh', em: M.quem - 0.3, volume: 0.35},
  {som: 'impacto', em: M.inseguranca - 0.05, volume: 0.55},
  {som: 'pop', em: M.desconfia - 0.1, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.grava - 0.1, volume: 0.4},
  {som: 'pop', em: M.pontinha - 0.1, volume: 0.4},
  {som: 'risco', em: M.costas - 0.05, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.antes - 0.1, volume: 0.4},
  {som: 'tique', em: M.sobe - 0.08, volume: 0.45},
  {som: 'tique', em: M.leva - 0.08, volume: 0.45},
  {som: 'tique', em: M.solta - 0.08, volume: 0.45},
  {som: 'pop', em: M.peito - 0.1, volume: 0.4},
  {som: 'ding', em: M.firme - 0.1, volume: 0.45},
  // Fecho
  {som: 'swoosh', em: M.pronto - 0.15, volume: 0.4},
  {som: 'impacto', em: M.seguranca - 0.05, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.ponte - 0.15, volume: 0.4},
  {som: 'pop', em: M.fazer - 0.1, volume: 0.4},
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

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: [
    // Abre com "mesma pessoa, mesmo texto" (fora de cena); a Luísa diz "mudou a postura" em tela cheia, com punch-in.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.12, 1.18], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'postura.': COR.amarelo, 'encolhida,': COR.vermelho, 'dentro.': COR.vermelho, 'insegurança': COR.vermelho, 'pé': COR.verde, 'retas.': COR.verde, 'solta.': COR.verde, 'firme.': COR.verde, 'assunto.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
