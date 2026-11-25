import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 094 · Seu vídeo perde gente no primeiro segundo, e a culpa não é do assunto. É a vinheta com a sua logo.
// Porquê: quem rola o feed decide rápido; logo girando com música não diz nada pra quem não te conhece e parece anúncio.
// Dica 1: começa pelo melhor (o bolo sendo cortado, a calda escorrendo); a vinheta sai. Dica 2: logo pequenininha num canto ou no final; o nome já aparece no Reels.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 093. Telas recriadas (ilustrativas).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const legenda1 = em('legenda', segunda);
const ponte = em('e', legenda1);
const M = {
  gente0: em('gente'),
  primeiro0: em('primeiro'),
  culpa: em('culpa'),
  vinheta0: em('vinheta'),
  assunto: em('assunto'),
  rolando: em('rolando'),
  decide: em('decide'),
  logo1: em('logo', T.meio - 0.01),
  nada: em('nada'),
  conhece: em('conhece'),
  anuncio: em('anúncio'),
  passa: em('passa'),
  primeira,
  comeca: em('começa'),
  melhor: em('melhor'),
  bolo1: em('bolo', primeira),
  cortado: em('cortado'),
  calda: em('calda'),
  escorrendo: em('escorrendo'),
  sai: em('sai'),
  segunda,
  pequenininha: em('pequenininha'),
  final: em('final'),
  nome: em('nome'),
  legenda1,
  ponte,
  fazer: em('cortar', ponte),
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

// ---------- Peças do 094 (Reels recriado; ilustrativo) ----------

// Tela de um Reels: conteúdo no meio, @ e legenda embaixo, ícones à direita.
const Reels: React.FC<{t: number; e: number; children: React.ReactNode; marcaNome?: number; logoCanto?: number; top?: number; altura?: number}> = ({t, e, children, marcaNome = 0, logoCanto = 0, top = 470, altura = 900}) => (
  <div style={{position: 'absolute', left: 250, width: 580, top, height: altura, borderRadius: 44, overflow: 'hidden', background: '#000', border: '5px solid rgba(255,255,255,.85)', opacity: e, scale: String(0.9 + 0.1 * e), boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
    <div style={{position: 'absolute', right: 18, bottom: 190, display: 'flex', flexDirection: 'column', gap: 26, fontSize: 40, alignItems: 'center'}}>
      <span>🤍</span><span>💬</span><span>📤</span>
    </div>
    <div style={{position: 'absolute', left: 22, right: 90, bottom: 34}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '6px 10px', borderRadius: 16, background: marcaNome > 0 ? `rgba(62,198,255,${0.45 * marcaNome})` : 'transparent', border: marcaNome > 0 ? `3px solid rgba(62,198,255,${marcaNome})` : '3px solid transparent'}}>
        <div style={{width: 44, height: 44, borderRadius: 99, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22}}>🧁</div>
        <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#fff'}}>doces.da.ana</div>
        <div style={{padding: '4px 12px', borderRadius: 10, border: '2px solid #fff', fontFamily: INTER, fontWeight: 700, fontSize: 20, color: '#fff'}}>Seguir</div>
      </div>
      <div style={{marginTop: 8, fontFamily: INTER, fontWeight: 600, fontSize: 22, color: 'rgba(255,255,255,.85)'}}>Bolo de chocolate com morango 🍓</div>
    </div>
    {logoCanto > 0.01 && (
      <div style={{position: 'absolute', right: 20, top: 24, width: 74, height: 74, borderRadius: 18, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, opacity: logoCanto, scale: String(interpolate(logoCanto, [0, 1], [2.2, 1])), boxShadow: `0 0 ${20 + 20 * Math.abs(Math.sin(t * 5))}px rgba(255,210,94,.8)`}}>🧁</div>
    )}
  </div>
);

// A vinheta: logo girando com brilho e notinha de música.
const Vinheta: React.FC<{t: number}> = ({t}) => (
  <div style={{width: '100%', height: '100%', background: 'radial-gradient(circle, #FF9EBB 0%, #7A1F45 80%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
    <div style={{width: 230, height: 230, borderRadius: 60, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130, rotate: `${t * 240}deg`, boxShadow: '0 0 60px rgba(255,255,255,.6)'}}>🧁</div>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: '#fff', letterSpacing: 2}}>DOCES DA ANA</div>
    <div style={{fontSize: 46, translate: `0px ${Math.sin(t * 8) * 10}px`}}>🎵 ✨ 🎵</div>
  </div>
);

// O melhor primeiro: o bolo sendo cortado e a calda escorrendo.
const Bolo: React.FC<{t: number; calda: number; faca: number}> = ({t, calda, faca}) => (
  <div style={{width: '100%', height: '100%', background: 'linear-gradient(170deg, #FFD6E4 0%, #FF9EBB 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
    <div style={{fontSize: 300}}>🎂</div>
    {faca > 0.01 && <div style={{position: 'absolute', fontSize: 160, left: 300, top: interpolate(faca, [0, 1], [160, 300]), rotate: '-30deg'}}>🔪</div>}
    {calda > 0.01 && <div style={{position: 'absolute', left: 170, top: 330, width: 240, height: 40 + 120 * calda, borderRadius: '0 0 60px 60px', background: 'linear-gradient(#5A2A12, #3B1A0A)', opacity: 0.9}} />}
    <div style={{position: 'absolute', top: 30, left: 30, fontSize: 30, fontFamily: INTER, fontWeight: 800, color: '#7A1F45', opacity: 0.6 + 0.4 * Math.abs(Math.sin(t * 3))}}>● 0:01</div>
  </div>
);

const falando = (t: number) => PALAVRAS.some((p) => t >= p.s - 0.03 && t < p.e + 0.04);

const CardVoz: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  const entra = mola(t, 0.05, 14, 180);
  const sai = prog(t, T.meio - 0.3, 0.25);
  if (entra * (1 - sai) <= 0.001) return null;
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

// ---------- Abertura: a vinheta e a pessoa passando ----------

// O clipe A saiu com a fala embaralhada ("é uma ótima… um elemento que consolida o logo"): gancho inteiro em motion,
// com o card de voz da Luísa (precedente do 055/057).
const A0 = T.meio;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e = mola(t, 0.02, 12, 220);
  const passou = prog(t, M.gente0 - 0.05, 0.35);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, translate: `0px ${-passou * 1100}px`}}>
        <Reels t={t} e={e} top={430}><Vinheta t={t} /></Reels>
      </div>
      {passou > 0.01 && (
        <div style={{position: 'absolute', inset: 0, translate: `0px ${(1 - passou) * 1100}px`}}>
          <Reels t={t} e={1} top={430}><div style={{fontSize: 220}}>🐶</div></Reels>
        </div>
      )}
      {t >= M.gente0 - 0.05 && t < M.culpa - 0.1 && <Carimbo t={t} de={M.gente0 - 0.05} cor={COR.vermelho} tamanho={60} rot={-6} style={centro(860)}>👋 PASSOU</Carimbo>}
      {t >= M.primeiro0 - 0.1 && t < M.culpa - 0.1 && <Etiqueta t={t} de={M.primeiro0 - 0.08} cor={COR.amarelo} tamanho={44} style={centro(1380)}>⏱️ NO 1º SEGUNDO</Etiqueta>}
      {t >= M.culpa - 0.1 && (
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', opacity: prog(t, M.culpa - 0.1, 0.2)}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', opacity: mola(t, M.culpa - 0.1, 11, 220), scale: String(interpolate(mola(t, M.culpa - 0.1, 11, 220), [0, 1], [1.5, 1])), rotate: '-3deg'}}>
            <Pilula cor={COR.amarelo} tamanho={52}>🤔 NÃO É O ASSUNTO</Pilula>
          </div>
          {t >= M.assunto - 0.1 && t < M.vinheta0 - 0.15 && <Etiqueta t={t} de={M.assunto - 0.05} cor={COR.verde} tamanho={44} style={centro(820)}>🎂 O BOLO TÁ ÓTIMO ✓</Etiqueta>}
          {t >= M.vinheta0 - 0.15 && <Reels t={t} e={mola(t, M.vinheta0 - 0.15, 12, 220)} top={620}><Vinheta t={t} /></Reels>}
          {t >= M.vinheta0 - 0.08 && <Carimbo t={t} de={M.vinheta0 - 0.05} cor={COR.vermelho} tamanho={60} rot={-5} style={centro(1060)}>🎬 É A VINHETA</Carimbo>}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// Sem Luísa no gancho: o rótulo virou parte da abertura.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio || A0 >= T.meio) return null;
  const e = mola(t, M.culpa - 0.1, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  const vin = t >= M.vinheta0 - 0.08;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: vin ? '3deg' : '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: vin ? COR.vermelho : COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: vin ? '#fff' : COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>{vin ? '🎬 É A VINHETA' : '🤔 NÃO É O ASSUNTO'}</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['⭐ O MELHOR PRIMEIRO', '🧁 LOGO PEQUENA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: quem rola decide rápido ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const rolar = t < M.logo1 - 0.15;
  const e = mola(t, T.meio + 0.05, 12, 220);
  const r = mola(t, M.logo1 - 0.15, 12, 220);
  const passou = prog(t, M.passa - 0.05, 0.35);
  const feed = ['🍕', '🐶', '💄', '⚽', '🎂', '🌮', '🏖️'];
  const off = rolar ? ((t - T.meio) * 900) % 900 : 0;
  return (
    <AbsoluteFill style={st}>
      {rolar ? (
        <div style={{position: 'absolute', left: 250, width: 580, top: 470, height: 900, borderRadius: 44, overflow: 'hidden', border: '5px solid rgba(255,255,255,.85)', opacity: e, background: '#000'}}>
          {feed.map((x, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, height: 900, top: i * 900 - off, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 220, background: i % 2 ? '#1B1F3A' : '#2A1530'}}>{x}</div>)}
        </div>
      ) : (
        <div style={{position: 'absolute', inset: 0, translate: `0px ${-passou * 1100}px`}}>
          <Reels t={t} e={r}><Vinheta t={t} /></Reels>
        </div>
      )}
      {t >= M.rolando - 0.1 && t < M.decide - 0.1 && <Etiqueta t={t} de={M.rolando - 0.05} cor={COR.ciano} tamanho={40} style={centro(300)}>📱 ROLANDO O FEED</Etiqueta>}
      {t >= M.decide - 0.1 && t < M.logo1 - 0.15 && <Etiqueta t={t} de={M.decide - 0.05} cor={COR.amarelo} tamanho={40} style={centro(300)}>⚡ DECIDE RÁPIDO</Etiqueta>}
      {t >= M.nada - 0.1 && t < M.conhece - 0.1 && <Etiqueta t={t} de={M.nada - 0.05} cor={COR.vermelho} tamanho={40} style={centro(300)}>❓ NÃO DIZ NADA</Etiqueta>}
      {t >= M.conhece - 0.1 && t < M.anuncio - 0.1 && <Etiqueta t={t} de={M.conhece - 0.05} cor={COR.cinza} tamanho={36} style={centro(300)}>👤 PRA QUEM NÃO TE CONHECE</Etiqueta>}
      {t >= M.anuncio - 0.1 && <Carimbo t={t} de={M.anuncio - 0.05} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(800)}>📢 PARECE ANÚNCIO</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: começa pelo melhor ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const e = mola(t, M.comeca - 0.1, 12, 220);
  const bolo = t >= M.bolo1 - 0.1;
  const faca = interpolate(t, [M.cortado - 0.1, M.cortado + 0.5], [0, 1], clamp);
  const calda = interpolate(t, [M.calda - 0.05, M.escorrendo + 0.6], [0, 1], clamp);
  const risco = interpolate(t, [M.sai - 0.1, M.sai + 0.25], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Reels t={t} e={e} top={530} altura={760}>{bolo ? <Bolo t={t} calda={calda} faca={faca} /> : <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 70, color: COR.amarelo, textAlign: 'center'}}>⭐<br />O MELHOR<br />PRIMEIRO</div>}</Reels>
      {/* linha do tempo do vídeo: a vinheta sai do começo */}
      <div style={{position: 'absolute', left: 130, right: 130, top: 1320, display: 'flex', gap: 10, opacity: mola(t, M.melhor - 0.1, 12, 220)}}>
        <div style={{position: 'relative', width: `${(1 - risco) * 28}%`, overflow: 'hidden', padding: '16px 0', borderRadius: 14, background: 'rgba(255,94,156,.35)', border: `3px solid ${COR.vermelho}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap', opacity: 1 - risco}}>🎬 VINHETA</div>
        <div style={{flex: 1, padding: '16px 0', borderRadius: 14, background: 'rgba(46,229,157,.25)', border: `3px solid ${COR.verde}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: '#fff', textAlign: 'center'}}>🎂 O BOLO (COMEÇA AQUI)</div>
      </div>
      {t >= M.sai - 0.1 && <Carimbo t={t} de={M.sai - 0.05} cor={COR.verde} tamanho={52} rot={-4} style={centro(1430)}>✂️ VINHETA FORA</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: logo pequena no canto ou no final; o nome já aparece ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const e = mola(t, M.segunda + 0.1, 12, 220);
  const canto = mola(t, M.pequenininha - 0.1, 10, 240);
  const nome = interpolate(t, [M.nome - 0.1, M.nome + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Reels t={t} e={e} top={530} altura={760} logoCanto={canto} marcaNome={nome}><Bolo t={t} calda={1} faca={1} /></Reels>
      {t >= M.pequenininha - 0.1 && t < M.final - 0.1 && <Etiqueta t={t} de={M.pequenininha - 0.05} cor={COR.amarelo} tamanho={38} style={centro(1340)}>↗ PEQUENA, NO CANTO</Etiqueta>}
      {t >= M.final - 0.1 && t < M.nome - 0.1 && <Etiqueta t={t} de={M.final - 0.05} cor={COR.ciano} tamanho={38} style={centro(1340)}>🏁 OU SÓ NO FINAL</Etiqueta>}
      {t >= M.nome - 0.1 && <Carimbo t={t} de={M.legenda1 - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(1340)}>✓ SEU NOME JÁ TÁ AQUI</Carimbo>}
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
        {linha(a, COR.amarelo, '✂️', 'CORTAR VÍDEO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels do bolo começando pelo corte, sem vinheta. Sexta, 19h.';
const LEGENDA_POST = 'Olha esse recheio 😍 Bolo de chocolate com morango. Encomendas no direct';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🎂</div>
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
      <CardVoz t={t} />
      <Rotulo t={t} />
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
  {som: 'swoosh', em: M.gente0 - 0.1, volume: 0.45},
  {som: 'impacto', em: M.gente0 - 0.05, volume: 0.5},
  {som: 'tique', em: M.primeiro0 - 0.08, volume: 0.5},
    {som: 'swoosh', em: M.culpa - 0.3, volume: 0.4},
  {som: 'pop', em: M.culpa - 0.1, volume: 0.45},
  {som: 'ding', em: M.assunto - 0.05, volume: 0.4},
  {som: 'impacto', em: M.vinheta0 - 0.08, volume: 0.45},
  // Porquê
  {som: 'whoosh_in', em: T.meio - 0.2, volume: 0.4},
  {som: 'pop', em: M.rolando - 0.05, volume: 0.4},
  {som: 'pop', em: M.decide - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.logo1 - 0.4, volume: 0.4},
  {som: 'pop', em: M.nada - 0.05, volume: 0.4},
  {som: 'pop', em: M.conhece - 0.05, volume: 0.4},
  {som: 'impacto', em: M.anuncio - 0.05, volume: 0.5},
  {som: 'swoosh', em: M.passa - 0.1, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.comeca - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.bolo1 - 0.35, volume: 0.4},
  {som: 'risco', em: M.cortado - 0.1, volume: 0.45},
  {som: 'pop', em: M.calda - 0.05, volume: 0.4},
  {som: 'risco', em: M.sai - 0.1, volume: 0.45},
  {som: 'ding', em: M.sai - 0.05, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.pequenininha - 0.1, volume: 0.45},
  {som: 'pop', em: M.final - 0.05, volume: 0.4},
  {som: 'risco', em: M.nome - 0.1, volume: 0.4},
  {som: 'ding', em: M.legenda1 - 0.05, volume: 0.5},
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

// Gancho inteiro em motion com o card de voz; a Luísa aparece só no CTA (clipe B reaproveitado).
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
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
    // abertura: o Reels ocupa a área da legenda; com a Luísa, o rótulo resume
    [0.3, T.meio],
    // porquê/dicas: o Reels recriado ocupa a área da legenda; o que é dito está escrito
    [T.meio, M.primeira - 0.15],
    [M.primeira + 0.6, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'vinheta': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
