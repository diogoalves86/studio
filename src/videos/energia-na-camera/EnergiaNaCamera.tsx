import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 086 · Você grava com energia, mas no vídeo parece sem vontade, né?
// Porquê: a câmera achata um pouco tudo (voz, rosto, gesto): o animado vira normal, e o normal parece cansado.
// Dica 1: grava com um pouco mais de energia do que numa conversa (na hora parece exagero; no vídeo fica natural).
// Dica 2: escolhe a palavra mais importante de cada frase e bate nela ("isso MUDA o seu vídeo"); voz reta = cara de cansaço.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 085. Telas ilustrativas.

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const cansaco = em('cansaço');
const ponte = em('e', cansaco);
const M = {
  energia0: em('energia'),
  mas0: em('mas'),
  sem0: em('sem'),
  vontade0: em('vontade'),
  ne0: em('né'),
  camera: em('câmera'),
  achata: em('achata'),
  voz0: em('voz', T.meio),
  rosto: em('rosto'),
  gesto: em('gesto'),
  oque: em('o', em('gesto')),
  animado: em('animado'),
  normal1: em('normal'),
  normal2: em('normal', em('normal') + 0.1),
  cansado: em('cansado'),
  primeira,
  mais1: em('mais', primeira),
  energia1: em('energia', primeira),
  conversa: em('conversa'),
  hora: em('hora'),
  exagero: em('exagero'),
  video1: em('vídeo', em('exagero')),
  natural: em('natural'),
  segunda,
  palavra: em('palavra', segunda),
  importante: em('importante'),
  bate: em('bate'),
  tipo: em('tipo', segunda),
  muda: em('muda'),
  reta: em('reta'),
  cansaco,
  ponte,
  fazer: em('gravar', ponte),
  postar: em('postar', ponte),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda', em('sugere')),
  agenda: em('agenda'),
  aprova: em('aprova'),
  acesse: em('acesse'),
  endereco: em('digosocial.com'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 080) ----------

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

// ---------- Peças do 086 ----------

// Celular gravando/reproduzindo: um rosto em emoji, com o selo REC ou ▶.
const Tela: React.FC<{e: number; top?: number; rosto: string; rec?: boolean; cor?: string; rotulo?: string}> = ({e, top = 480, rosto, rec, cor = 'linear-gradient(170deg,#2F7BFF,#1FB5E8)', rotulo}) => (
  <div style={{position: 'absolute', left: 300, top, width: 480, height: 840, borderRadius: 46, border: '9px solid #1b2340', background: cor, overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{fontSize: 230}}>{rosto}</div>
    <div style={{position: 'absolute', left: 22, top: 22, padding: '8px 16px', borderRadius: 12, background: rec ? '#FF3B4E' : 'rgba(0,0,0,.45)', fontFamily: MONT, fontWeight: 900, fontSize: 26, color: '#fff'}}>{rec ? '● REC' : '▶ NO FEED'}</div>
    {rotulo && <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 38, color: '#fff', textShadow: '0 4px 16px rgba(0,0,0,.5)'}}>{rotulo}</div>}
  </div>
);

// ---------- Abertura: grava com energia… ----------

const A0 = M.mas0; // a Luísa entra em «mas»
const S0 = M.sem0 - 0.03; // «sem» sai acelerado no clipe (2,88–3,00 s): motion em tela cheia até «né?»
const S1 = M.ne0 - 0.08;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e = mola(t, 0.02, 12, 220);
  const pulo = Math.abs(Math.sin(t * 9)) * 18;
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{translate: `0px ${-pulo}px`}}><Tela e={e} rosto="🤩" rec cor="linear-gradient(170deg,#FFB347,#FF5E9C)" /></div>
      {t >= M.energia0 - 0.1 && <Carimbo t={t} de={M.energia0 - 0.05} cor={COR.amarelo} tamanho={56} rot={-5} style={centro(330)}>⚡ GRAVANDO: 100%</Carimbo>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  const dentro = (t >= A0 && t < S0 + 0.1) || (t >= S1 && t < T.meio);
  if (!dentro) return null;
  const e = t < S1 ? mola(t, A0, 11, 220) * (1 - prog(t, S0 - 0.05, 0.12)) : mola(t, S1, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  const ne = t >= S1;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: ne ? COR.ciano : COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {ne ? '🤔 JÁ ACONTECEU COM VOCÊ?' : '📱 MAS NO VÍDEO…'}
      </div>
    </div>
  );
};

// «sem vontade»: motion em tela cheia (boca acelerada no clipe).
const SemVontade: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < S0 - 0.12 || t >= S1 + 0.3) return null;
  const e = mola(t, S0 - 0.1, 12, 230);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #1A2236 0%, #070A12 75%)', opacity: Math.min(1, e * 2) * (1 - prog(t, S1 - 0.05, 0.2))}}>
      <Tela e={1} rosto="😐" cor="linear-gradient(170deg,#4A5470,#262C3C)" />
      <Carimbo t={t} de={M.vontade0 - 0.1} cor={COR.vermelho} tamanho={58} rot={-6} style={centro(330)}>😐 SEM VONTADE</Carimbo>
    </AbsoluteFill>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['⚡ UM POUCO MAIS DE ENERGIA', '🔨 BATE NA PALAVRA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: a câmera achata ----------

const Barra: React.FC<{rotulo: string; valor: number; cor: string; e: number}> = ({rotulo, valor, cor, e}) => (
  <div style={{opacity: e}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.branco}}>
      <span>{rotulo}</span>
      <span style={{color: cor}}>{Math.round(valor)}%</span>
    </div>
    <div style={{marginTop: 10, height: 34, borderRadius: 17, background: 'rgba(255,255,255,.1)', overflow: 'hidden'}}>
      <div style={{width: `${valor}%`, height: '100%', borderRadius: 17, background: cor}} />
    </div>
  </div>
);

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const segunda = t >= M.oque - 0.1;
  const achata = interpolate(t, [M.achata - 0.05, M.achata + 0.5], [100, 70], {...clamp});
  const chips = [
    {i: '🎤', n: 'voz', de: M.voz0},
    {i: '🙂', n: 'rosto', de: M.rosto},
    {i: '👋', n: 'gesto', de: M.gesto},
  ];
  return (
    <AbsoluteFill style={st}>
      {!segunda ? (
        <>
          <div style={{position: 'absolute', left: 110, right: 110, top: 560, padding: 36, borderRadius: 34, ...caixa, opacity: mola(t, T.meio + 0.05, 12, 220), display: 'flex', flexDirection: 'column', gap: 30}}>
            <Barra rotulo="👀 AO VIVO" valor={100} cor={COR.verde} e={1} />
            <Barra rotulo="🎥 NA CÂMERA" valor={achata} cor={achata < 80 ? COR.amarelo : COR.verde} e={mola(t, M.camera - 0.1, 12, 220)} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 940, display: 'flex', justifyContent: 'center', gap: 24}}>
            {chips.map((c) => {
              const k = mola(t, c.de - 0.08, 12, 230);
              return k > 0.01 ? (
                <div key={c.n} style={{padding: '18px 26px', borderRadius: 24, ...caixa, opacity: k, scale: `1 ${interpolate(k, [0, 1], [1.6, 0.8])}`, fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.branco}}>{c.i} {c.n}</div>
              ) : null;
            })}
          </div>
          {t >= M.achata - 0.05 && t < M.voz0 - 0.1 && <Carimbo t={t} de={M.achata} cor={COR.amarelo} tamanho={52} rot={-4} style={centro(1160)}>🫓 ACHATA</Carimbo>}
        </>
      ) : (
        <div style={{position: 'absolute', left: 80, right: 80, top: 560, display: 'flex', flexDirection: 'column', gap: 34}}>
          {[
            {de: M.animado, vivo: '🤩 animado', video: '🙂 normal', vid: M.normal1},
            {de: M.normal2, vivo: '🙂 normal', video: '😴 cansado', vid: M.cansado},
          ].map((l, k) => {
            const a = mola(t, l.de - 0.1, 12, 220);
            const b = mola(t, l.vid - 0.1, 12, 220);
            return a > 0.01 ? (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '26px 28px', borderRadius: 30, ...caixa, border: `4px solid ${k ? COR.vermelho : COR.amarelo}`, opacity: a, translate: `${(1 - a) * 100}px 0px`}}>
                <div style={{flex: 1}}>
                  <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 24, color: COR.cinza}}>AO VIVO</div>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{l.vivo}</div>
                </div>
                <div style={{fontSize: 50, opacity: b}}>➜</div>
                <div style={{flex: 1, opacity: b}}>
                  <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 24, color: COR.cinza}}>NO VÍDEO</div>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: k ? COR.vermelho : COR.amarelo}}>{l.video}</div>
                </div>
              </div>
            ) : null;
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: um pouco mais de energia ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const card = mola(t, M.energia1 - 0.15, 12, 220);
  const sobe = interpolate(t, [M.conversa - 0.05, M.conversa + 0.6], [50, 68], {...clamp});
  const nivel = t >= M.mais1 - 0.1 ? sobe : 50;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 110, right: 110, top: 560, padding: 36, borderRadius: 34, ...caixa, opacity: card}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.ciano, letterSpacing: 2}}>⚡ ENERGIA</div>
        <div style={{position: 'relative', marginTop: 26, height: 44, borderRadius: 22, background: 'linear-gradient(90deg, #4A5470, #2F7BFF 50%, #2EE59D 70%, #FF4D5E)'}}>
          <div style={{position: 'absolute', left: '50%', top: -14, bottom: -14, width: 4, background: '#fff', opacity: 0.6}} />
          <div style={{position: 'absolute', left: `calc(${nivel}% - 26px)`, top: -8, width: 52, height: 60, borderRadius: 14, background: '#fff', boxShadow: '0 6px 20px rgba(0,0,0,.4)'}} />
        </div>
        <div style={{position: 'relative', marginTop: 22, height: 40, fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.cinza}}>
          <span style={{position: 'absolute', left: '50%', translate: '-50% 0px'}}>💬 conversa</span>
          {t >= M.conversa && <span style={{position: 'absolute', left: '68%', translate: '-20% 0px', color: COR.verde}}>👉 vídeo</span>}
        </div>
      </div>
      {t >= M.hora - 0.1 && (
        <div style={{position: 'absolute', left: 110, right: 110, top: 900, display: 'flex', gap: 24}}>
          <div style={{flex: 1, padding: 26, borderRadius: 28, ...caixa, border: `4px solid ${COR.amarelo}`, opacity: mola(t, M.hora - 0.1, 12, 220), textAlign: 'center'}}>
            <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.cinza}}>🎬 NA HORA</div>
            <div style={{fontSize: 90}}>😅</div>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.amarelo, opacity: t >= M.exagero - 0.1 ? 1 : 0}}>“exagero?”</div>
          </div>
          {t >= M.video1 - 0.1 && (
            <div style={{flex: 1, padding: 26, borderRadius: 28, ...caixa, border: `4px solid ${COR.verde}`, opacity: mola(t, M.video1 - 0.1, 12, 220), textAlign: 'center'}}>
              <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.cinza}}>📱 NO VÍDEO</div>
              <div style={{fontSize: 90}}>🙂</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.verde, opacity: t >= M.natural - 0.1 ? 1 : 0}}>natural ✓</div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: bate na palavra mais importante ----------

const FRASE = ['isso', 'MUDA', 'o', 'seu', 'vídeo'];

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const card = mola(t, M.palavra - 0.1, 12, 220);
  const bate = mola(t, M.bate - 0.05, 8, 280);
  const muda = mola(t, M.muda - 0.05, 8, 280);
  const reta = t >= M.reta - 0.15;
  const onda = (amp: number) => Array.from({length: 60}, (_, i) => `${i * 14},${60 + amp * Math.sin(i * 0.7 + t * 6) * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.23)))}`).join(' ');
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!reta ? (
        <div style={{position: 'absolute', left: 70, right: 70, top: 600, padding: '50px 30px', borderRadius: 34, ...caixa, opacity: card, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 18, flexWrap: 'wrap'}}>
          {FRASE.map((w, i) => {
            const forte = i === 1;
            const falou = t >= M.tipo - 0.05; // a frase de exemplo só aparece quando é dita; antes, barras em branco
            const k = forte ? (falou ? Math.max(bate, muda) : bate) : 0;
            const marcada = forte && t >= M.importante - 0.1;
            if (!falou) {
              return <span key={i} style={{display: 'inline-block', width: 34 * w.length + (forte ? 30 * k : 0), height: forte ? 56 + 30 * k : 46, borderRadius: 12, background: marcada ? COR.amarelo : 'rgba(255,255,255,.28)', boxShadow: marcada ? '0 0 30px rgba(255,209,102,.6)' : 'none', rotate: forte ? `${-4 * k}deg` : '0deg', alignSelf: 'center'}} />;
            }
            return (
              <span key={i} style={{fontFamily: MONT, fontWeight: 900, fontSize: forte ? 70 + 50 * k : 64, color: forte ? COR.amarelo : COR.branco, opacity: forte ? 1 : 0.55, textShadow: forte ? '0 0 40px rgba(255,209,102,.6)' : 'none', rotate: forte ? `${-4 * k}deg` : '0deg'}}>{w}</span>
            );
          })}
        </div>
      ) : (
        <div style={{position: 'absolute', left: 100, right: 100, top: 600, display: 'flex', flexDirection: 'column', gap: 30}}>
          {[{n: '😴 voz reta', amp: 3, cor: COR.vermelho}, {n: '🔥 com ênfase', amp: 40, cor: COR.verde}].map((l, k) => (
            <div key={k} style={{padding: 26, borderRadius: 28, ...caixa, border: `4px solid ${l.cor}`, opacity: mola(t, M.reta - 0.1 + k * 0.25, 12, 220)}}>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: l.cor}}>{l.n}</div>
              <svg width="820" height="120" viewBox="0 0 830 120"><polyline points={onda(l.amp)} fill="none" stroke={l.cor} strokeWidth={6} strokeLinecap="round" /></svg>
            </div>
          ))}
        </div>
      )}
      {t >= M.bate - 0.1 && t < M.reta - 0.15 && <div style={{position: 'absolute', left: 560, top: 500, fontSize: 120, zIndex: 5, rotate: `${-40 + 50 * bate}deg`, opacity: Math.min(1, bate * 2)}}>🔨</div>}
      {t >= M.importante - 0.1 && t < M.bate - 0.1 && <Etiqueta t={t} de={M.importante - 0.05} cor={COR.amarelo} tamanho={36} style={centro(960)}>⭐ A MAIS IMPORTANTE</Etiqueta>}
      {reta && t >= M.cansaco - 0.1 && <Carimbo t={t} de={M.cansaco - 0.05} cor={COR.vermelho} tamanho={48} rot={-4} style={centro(1150)}>〰️ VOZ RETA = CANSAÇO</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Ponte (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.fazer - 0.25, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.fazer - 0.1, 11, 220);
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
        {linha(a, COR.amarelo, '🎥', 'GRAVAR', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels da fornada de hoje, com a palavra que importa em destaque. Sexta, 19h.';
const LEGENDA_POST = 'Fornada NOVA saindo agora 🔥 corre que acaba';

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
      <SemVontade t={t} />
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
  {som: 'pop', em: 0.1, volume: 0.4},
  {som: 'impacto', em: M.energia0 - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'whoosh_in', em: S0 - 0.25, volume: 0.4},
  {som: 'impacto', em: M.vontade0 - 0.1, volume: 0.5},
  {som: 'whoosh_out', em: S1 - 0.25, volume: 0.4},
  // Porquê
  {som: 'pop', em: T.meio + 0.05, volume: 0.4},
  {som: 'pop', em: M.camera - 0.1, volume: 0.4},
  {som: 'impacto', em: M.achata, volume: 0.45},
  {som: 'pop', em: M.voz0 - 0.08, volume: 0.35},
  {som: 'pop', em: M.rosto - 0.08, volume: 0.35},
  {som: 'pop', em: M.gesto - 0.08, volume: 0.35},
  {som: 'whoosh_in', em: M.oque - 0.3, volume: 0.4},
  {som: 'pop', em: M.normal1 - 0.1, volume: 0.4},
  {som: 'impacto', em: M.cansado - 0.1, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.energia1 - 0.15, volume: 0.4},
  {som: 'whoosh_in', em: M.conversa - 0.2, volume: 0.35},
  {som: 'pop', em: M.hora - 0.1, volume: 0.4},
  {som: 'pop', em: M.video1 - 0.1, volume: 0.4},
  {som: 'ding', em: M.natural, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.palavra - 0.1, volume: 0.4},
  {som: 'pop', em: M.importante - 0.05, volume: 0.4},
  {som: 'impacto', em: M.bate - 0.03, volume: 0.6},
  {som: 'impacto', em: M.muda - 0.03, volume: 0.6},
  {som: 'whoosh_in', em: M.reta - 0.3, volume: 0.4},
  {som: 'impacto', em: M.cansaco - 0.05, volume: 0.45},
  // Ponte
  {som: 'swoosh', em: M.fazer - 0.4, volume: 0.4},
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

// Abre com o celular gravando (fora de cena); a Luísa entra em «mas»; «sem vontade» vira motion; ela volta em «né?».
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
  {de: S0, modo: 'fora'},
  {de: S1, modo: 'cheia', escala: [1.2, 1.24], punch: true},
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
    // gancho: carimbos e rótulos escrevem a fala; com a Luísa em tela cheia a legenda cairia no queixo
    [M.energia0 - 0.1, T.meio],
    // porquê/dicas: os cartões ocupam a área da legenda; o que é dito está escrito
    [M.camera - 0.1, M.primeira - 0.15],
    [M.primeira + 0.6, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'cansado.': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
