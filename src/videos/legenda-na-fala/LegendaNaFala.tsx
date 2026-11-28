import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 097 · Esse erro faz quem assiste sem som passar o seu vídeo.
// Porquê: no ônibus, na fila, no trabalho, muita gente vê Reels sem som; sem a fala escrita na tela, a pessoa não entende e passa.
// Dica 1: põe legenda na fala (no editor do Reels: figurinhas › Legendas). Dica 2: lê a legenda inteira e corrige (a automática erra).
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 095/096. Celular e editor recriados genéricos (sem marca), ilustrativos.

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const corrige = em('corrige');
const ponte = em('e', corrige);
const M = {
  esse: em('esse'),
  erro: em('erro'),
  sem0: em('sem'),
  som0: em('som'),
  passar: em('passar'),
  video0: em('vídeo'),
  onibus: em('ônibus'),
  fila: em('fila'),
  trabalho1: em('trabalho'),
  desligado: em('desligado'),
  fala1: em('fala', T.meio),
  escrita: em('escrita'),
  entende: em('entende'),
  passa: em('passa', T.meio),
  primeira,
  poe: em('põe'),
  editor: em('editor'),
  toca1: em('toca', primeira),
  figurinhas: em('figurinhas'),
  legendas: em('legendas'),
  escreve1: em('escreve', primeira),
  sozinha: em('sozinha'),
  segunda,
  le: em('lê'),
  inteira: em('inteira'),
  erra: em('erra'),
  pote: em('pote'),
  porte: em('porte'),
  toca2: em('toca', segunda),
  corrige,
  ponte,
  revisar: em('revisar', ponte),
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
    <div style={{position: 'absolute', left: 0, right: 0, top: 340, zIndex: 6, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.8, 1])), rotate: `${-4 + (1 - e) * 10}deg`}}>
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

// ---------- Peças do 097 (celular e editor recriados, genéricos) ----------

const CEL = {left: 290, top: 470, w: 500, h: 880};

// Celular tocando um Reels: a confeiteira falando (ondas de voz) e, se houver, a legenda da fala.
const Celular: React.FC<{t: number; e: number; mudo?: boolean; legenda?: React.ReactNode; topo?: React.ReactNode; sobe?: number; children?: React.ReactNode}> = ({t, e, mudo, legenda, topo, sobe = 0, children}) => {
  const fala = 0.5 + 0.5 * Math.abs(Math.sin(t * 11));
  return (
    <div style={{position: 'absolute', left: CEL.left, top: CEL.top, width: CEL.w, height: CEL.h, borderRadius: 56, background: '#05070F', border: '8px solid #2A3350', overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 90}px`, boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
      <div style={{position: 'absolute', inset: 0, translate: `0px ${-sobe * CEL.h}px`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: CEL.h, background: 'linear-gradient(180deg, #F6C79A 0%, #E9967A 60%, #9C5B4A 100%)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', fontSize: 280}}>👩🏾‍🍳</div>
          <div style={{position: 'absolute', left: 330, top: 250, fontSize: 70, opacity: fala}}>💬</div>
          <div style={{position: 'absolute', left: 24, bottom: 40, fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,.5)'}}>docinhos.da.bia</div>
          {legenda && <div style={{position: 'absolute', left: 30, right: 30, top: 600, display: 'flex', justifyContent: 'center'}}>{legenda}</div>}
        </div>
        <div style={{position: 'absolute', left: 0, top: CEL.h, width: '100%', height: CEL.h, background: 'linear-gradient(180deg, #7FD3FF, #2F7BFF)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontSize: 220}}>🐶</div>
        </div>
      </div>
      {mudo && <div style={{position: 'absolute', right: 24, top: 24, width: 78, height: 78, borderRadius: 99, background: 'rgba(0,0,0,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44}}>🔇</div>}
      {topo}
      {children}
    </div>
  );
};

// Legenda da fala dentro do Reels (estilo legenda automática: fundo branco, letra preta).
const LegendaFala: React.FC<{texto: React.ReactNode}> = ({texto}) => (
  <div style={{padding: '12px 20px', borderRadius: 14, background: '#fff', fontFamily: INTER, fontWeight: 900, fontSize: 36, color: '#111', textAlign: 'center', lineHeight: 1.2, boxShadow: '0 6px 20px rgba(0,0,0,.3)'}}>{texto}</div>
);

// Barra de ferramentas do editor (genérica): Aa, figurinhas, música, efeitos.
const ICONES = ['Aa', '🙂', '🎵', '✨'];
const Ferramentas: React.FC<{ativo?: number}> = ({ativo}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 28, display: 'flex', justifyContent: 'center', gap: 20}}>
    {ICONES.map((ic, i) => (
      <div key={ic} style={{width: 70, height: 70, borderRadius: 99, background: ativo === i ? COR.ciano : 'rgba(0,0,0,.55)', border: '3px solid rgba(255,255,255,.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: '#fff'}}>{ic}</div>
    ))}
  </div>
);

const FIGURINHAS = ['📍 LOCAL', '@ MENÇÃO', 'CC LEGENDAS', '❓ PERGUNTA', '# HASHTAG', '⏱️ CONTAGEM'];
const Figurinhas: React.FC<{e: number; marca: boolean}> = ({e, marca}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 470, borderRadius: '36px 36px 0 0', background: 'rgba(20,22,34,.97)', translate: `0px ${(1 - e) * 470}px`, padding: '26px 24px', display: 'flex', flexWrap: 'wrap', gap: 18, alignContent: 'flex-start'}}>
    <div style={{width: '100%', textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 24, color: '#9AA7C7', marginBottom: 6}}>figurinhas</div>
    {FIGURINHAS.map((f) => {
      const on = marca && f.includes('LEGENDAS');
      return <div key={f} style={{width: 207, height: 80, borderRadius: 18, background: on ? COR.ciano : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 26, color: on ? COR.marinho : '#222', scale: on ? '1.08' : '1', boxShadow: on ? '0 0 30px rgba(62,198,255,.8)' : undefined}}>{f}</div>;
    })}
  </div>
);

const Chip: React.FC<{t: number; de: number; icone: string; texto: string}> = ({t, de, icone, texto}) => {
  const mola = useMola();
  const e = mola(t, de, 11, 230);
  if (e <= 0.01) return null;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '14px 22px', borderRadius: 22, ...caixa, border: `3px solid ${COR.ciano}`, opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.branco}}>
      <span style={{fontSize: 44}}>{icone}</span>{texto}
    </div>
  );
};

// ---------- Abertura: a Luísa fala o erro; em «sem som», o Reels mudo e o dedo passando ----------

const A1 = M.sem0 - 0.06;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A1 - 0.1 || t >= T.meio + 0.1) return null;
  const e = mola(t, A1, 12, 220);
  const sobe = interpolate(t, [M.passar, M.passar + 0.45], [0, 1], {...clamp, easing: (x) => x * x * (3 - 2 * x)});
  return (
    <AbsoluteFill style={{opacity: Math.min(1, e * 1.4), background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Celular t={t} e={e} mudo sobe={sobe} />
      {t >= M.som0 - 0.05 && <Etiqueta t={t} de={M.som0 - 0.05} cor={COR.cinza} tamanho={44} style={centro(330)}>🔇 SEM SOM</Etiqueta>}
      <Toque t={t} de={M.passar - 0.35} toque={M.passar} x={560} y={1150} />
      {t >= M.video0 - 0.05 && <Carimbo t={t} de={M.video0 - 0.05} cor={COR.vermelho} tamanho={54} rot={-5} style={centro(1400)}>👆 PASSOU</Carimbo>}
    </AbsoluteFill>
  );
};

const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A1) return null;
  const e = mola(t, M.erro - 0.05, 11, 220) * (1 - prog(t, A1 - 0.12, 0.12));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>🔇 QUEM ASSISTE SEM SOM…</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['CC LEGENDA NA FALA', '👀 LÊ E CORRIGE'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: ônibus, fila, trabalho; sem a fala escrita, a pessoa passa ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const cel = t >= M.desligado - 0.15;
  const ec = mola(t, M.desligado - 0.1, 12, 220);
  const sobe = interpolate(t, [M.passa, M.passa + 0.45], [0, 1], {...clamp, easing: (x) => x * x * (3 - 2 * x)});
  return (
    <AbsoluteFill style={st}>
      {!cel && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 620, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
          <Chip t={t} de={M.onibus - 0.05} icone="🚌" texto="NO ÔNIBUS" />
          <Chip t={t} de={M.fila - 0.05} icone="🧍" texto="NA FILA" />
          <Chip t={t} de={M.trabalho1 - 0.05} icone="💼" texto="NO TRABALHO" />
        </div>
      )}
      {cel && (
        <>
          <Celular t={t} e={ec} mudo sobe={sobe} />
          {t < M.escrita - 0.1 && <Etiqueta t={t} de={M.desligado - 0.05} cor={COR.cinza} tamanho={42} style={centro(330)}>🔇 SOM DESLIGADO</Etiqueta>}
          {t >= M.escrita - 0.1 && t < M.entende - 0.1 && <Etiqueta t={t} de={M.escrita - 0.05} cor={COR.amarelo} tamanho={42} style={centro(330)}>✍️ FALA SEM LEGENDA</Etiqueta>}
          {t >= M.entende - 0.1 && <Etiqueta t={t} de={M.entende - 0.05} cor={COR.vermelho} tamanho={42} style={centro(330)}>🤷 NÃO ENTENDE NADA</Etiqueta>}
          <Toque t={t} de={M.passa - 0.35} toque={M.passa} x={560} y={1150} />
          {t >= M.passa && <Carimbo t={t} de={M.passa + 0.1} cor={COR.vermelho} tamanho={54} rot={-5} style={centro(1400)}>👆 PASSOU</Carimbo>}
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: legenda na fala (figurinhas › Legendas) ----------

const FALA_BIA = ['HOJE', 'TEM', 'BOLO', 'DE', 'POTE', '🍫'];

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const e = mola(t, M.poe - 0.1, 12, 220);
  const editor = t >= M.editor - 0.1;
  const folha = mola(t, M.figurinhas - 0.05, 12, 200) * (1 - prog(t, M.escreve1 - 0.2, 0.25));
  const marca = t >= M.legendas;
  const n = t >= M.escreve1 ? Math.min(FALA_BIA.length, Math.floor((t - M.escreve1) / 0.18) + 1) : 0;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Celular t={t} e={e} legenda={n > 0 ? <LegendaFala texto={FALA_BIA.slice(0, n).join(' ')} /> : undefined} topo={editor ? <Ferramentas ativo={t >= M.toca1 + 0.05 && t < M.escreve1 ? 1 : undefined} /> : undefined}>
        {folha > 0.01 && <Figurinhas e={folha} marca={marca} />}
      </Celular>
      <Toque t={t} de={M.toca1 - 0.35} toque={M.toca1} x={470} y={530} />
      <Toque t={t} de={M.legendas - 0.4} toque={M.legendas} x={370} y={1040} />
      {t >= M.editor - 0.1 && t < M.legendas && <Etiqueta t={t} de={M.editor - 0.05} cor={COR.ciano} tamanho={36} style={centro(1380)}>✂️ NO EDITOR DO REELS</Etiqueta>}
      {t >= M.legendas && t < M.sozinha - 0.1 && <Etiqueta t={t} de={M.legendas} cor={COR.ciano} tamanho={36} style={centro(1380)}>🙂 FIGURINHAS › CC LEGENDAS</Etiqueta>}
      {t >= M.sozinha - 0.1 && <Carimbo t={t} de={M.sozinha - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(1380)}>✓ ESCREVE SOZINHA</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: lê a legenda inteira e corrige ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.revisar - 0.05);
  if (!st) return null;
  const e = mola(t, M.segunda - 0.1, 12, 220);
  const erro = t >= M.porte - 0.05;
  const certo = t >= M.corrige - 0.05;
  const palavra = certo ? <span style={{color: '#0A8F5A'}}>POTE ✓</span> : erro ? <span style={{color: COR.vermelho, textDecoration: 'underline wavy', textUnderlineOffset: 8}}>PORTE</span> : <span>PORTE</span>;
  const varre = interpolate(t, [M.le, M.inteira + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Celular t={t} e={e} legenda={<div style={{position: 'relative'}}><LegendaFala texto={<>HOJE TEM BOLO DE {palavra} 🍫</>} />{varre > 0 && varre < 1 && <div style={{position: 'absolute', left: `${varre * 100}%`, top: -10, bottom: -10, width: 8, borderRadius: 4, background: COR.ciano, boxShadow: '0 0 20px #3EC6FF'}} />}</div>} />
      <Toque t={t} de={M.toca2 - 0.35} toque={M.toca2} x={600} y={1110} />
      {t >= M.le - 0.1 && t < M.erra - 0.1 && <Etiqueta t={t} de={M.le - 0.05} cor={COR.ciano} tamanho={38} style={centro(1380)}>👀 LÊ A LEGENDA INTEIRA</Etiqueta>}
      {t >= M.erra - 0.1 && t < M.corrige - 0.1 && <Etiqueta t={t} de={M.erra - 0.05} cor={COR.amarelo} tamanho={38} style={centro(1380)}>⚠️ A AUTOMÁTICA ERRA</Etiqueta>}
      {t >= M.porte - 0.05 && t < M.corrige - 0.1 && <Carimbo t={t} de={M.porte} cor={COR.vermelho} tamanho={44} rot={-5} style={centro(250)}>✕ BOLO DE PORTE?</Carimbo>}
      {certo && <Carimbo t={t} de={M.corrige} cor={COR.verde} tamanho={50} rot={-4} style={centro(1380)}>✓ CORRIGIDO</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Ponte (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.revisar + 0.1, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.revisar + 0.15, 11, 220);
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
        {linha(a, COR.amarelo, '✍️', 'REVISAR CADA PALAVRA', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels mostrando o recheio do bolo de pote, com legenda. Sábado, 11h.';
const LEGENDA_POST = 'Bolo de pote de brigadeiro 🍫 Encomendas pelo direct!';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🍫</div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 30, lineHeight: 1.3, color: COR.branco, minHeight: 80}}>
                {digitar(t, M.legenda - 0.1, M.agenda - 0.2, LEGENDA_POST)}
                {t >= M.legenda - 0.1 && t < M.agenda - 0.2 && <Cursor t={t} />}
              </div>
              {agenda > 0.01 && (
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 sábado, 11h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ sábado, 11h' : 'Aprovar'}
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
  {som: 'pop', em: M.erro - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: A1 - 0.3, volume: 0.45},
  {som: 'pop', em: M.som0 - 0.05, volume: 0.45},
  {som: 'toque', em: M.passar, volume: 0.6},
  {som: 'whoosh_out', em: M.passar, volume: 0.45},
  {som: 'impacto', em: M.video0 - 0.05, volume: 0.5},
  // Porquê
  {som: 'pop', em: M.onibus - 0.05, volume: 0.4},
  {som: 'pop', em: M.fila - 0.05, volume: 0.4},
  {som: 'pop', em: M.trabalho1 - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.desligado - 0.35, volume: 0.4},
  {som: 'pop', em: M.escrita - 0.05, volume: 0.4},
  {som: 'risco', em: M.entende - 0.05, volume: 0.4},
  {som: 'toque', em: M.passa, volume: 0.6},
  {som: 'impacto', em: M.passa + 0.1, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.editor - 0.05, volume: 0.4},
  {som: 'toque', em: M.toca1, volume: 0.6},
  {som: 'whoosh_in', em: M.figurinhas - 0.2, volume: 0.4},
  {som: 'toque', em: M.legendas, volume: 0.6},
  {som: 'tecla', em: M.escreve1, volume: 0.45},
  {som: 'ding', em: M.sozinha - 0.05, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'risco', em: M.le, volume: 0.35},
  {som: 'pop', em: M.erra - 0.05, volume: 0.4},
  {som: 'impacto', em: M.porte, volume: 0.45},
  {som: 'toque', em: M.toca2, volume: 0.6},
  {som: 'ding', em: M.corrige, volume: 0.5},
  // Ponte
  {som: 'swoosh', em: M.revisar - 0.4, volume: 0.4},
  {som: 'pop', em: M.revisar + 0.15, volume: 0.4},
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

// A Luísa abre falando o erro (tela cheia, punch-in em «erro»); em «sem som» entra o Reels mudo sendo passado.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'cheia', escala: [1.04, 1.1]},
  {de: M.erro - 0.05, modo: 'cheia', escala: [1.16, 1.2], punch: true},
  {de: A1, modo: 'fora'},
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
    // abertura: o rótulo resume; depois o celular ocupa a área da legenda
    [0.3, T.meio],
    // porquê/dicas: chips, celular e carimbos ocupam a área da legenda; o que é dito está escrito
    [T.meio, M.primeira - 0.15],
    [M.primeira + 0.6, M.revisar + 0.2],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
