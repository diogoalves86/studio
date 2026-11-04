import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 047 · Por que a pessoa pergunta o preço e some, né?
// Responder "quanto custa?" com "te chamei no direct" dá trabalho para o cliente: abrir a mensagem, esperar, ficar sem graça
// de dizer que achou caro. Dica 1: preço no post (nem que seja "a partir de"). Dica 2: no direct, o preço na primeira
// mensagem, terminando com uma pergunta. Ponte: o Digo Social é um site; "Acesse digosocial.com". CTA de seguir.
// Código-base: 046 prova social.

const T = TRECHOS;
const M = {
  pessoa: em('pessoa'),
  pergunta0: em('pergunta'),
  preco0: em('preço'),
  some: em('some'),
  ne: em('né'),
  ela0: em('ela', T.meio - 0.01),
  comenta: em('comenta'),
  quanto: em('quanto'),
  responde0: em('responde', T.meio),
  te: em('te', T.meio),
  direct0: em('direct'),
  pra1: em('pra', T.meio),
  passo: em('passo'),
  pra2: em('pra', em('passo')),
  trabalho1: em('trabalho'),
  abrir: em('abrir'),
  esperar: em('esperar'),
  graca: em('graça'),
  caro: em('caro'),
  ai: em('aí'),
  desiste: em('desiste'),
  caminho: em('caminho'),
  primeira: em('primeira'),
  coloca: em('coloca'),
  preco1: em('preço', em('coloca')),
  post1: em('post', em('coloca')),
  nem: em('nem'),
  partir: em('partir'),
  quem: em('quem'),
  valor: em('valor'),
  conversando: em('conversando'),
  pronto: em('pronto'),
  comprar: em('comprar'),
  segunda: em('segunda'),
  perguntarem: em('perguntarem'),
  responde1: em('responde', em('segunda')),
  preco2: em('preço', em('segunda')),
  primeira2: em('primeira', em('segunda')),
  termina: em('termina'),
  pergunta2: em('pergunta', em('termina')),
  tipo: em('tipo'),
  custa2: em('custa', em('tipo')),
  quer: em('quer'),
  dia: em('dia'),
  ponte: em('e', em('dia')),
  responder2: em('responder', em('dia')),
  postar: em('postar'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve'),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova'),
  acesse: em('acesse'),
  endereco: em('digosocial.com'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 046) ----------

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

// Balão de mensagem (direct). `lado` esquerdo = cliente; direito = você.
const Balao: React.FC<{e: number; quem: string; texto: React.ReactNode; lado?: 'esq' | 'dir'; cor?: string; style?: React.CSSProperties}> = ({e, quem, texto, lado = 'esq', cor = '#262B3D', style}) => {
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: lado === 'esq' ? 'flex-start' : 'flex-end', opacity: e, translate: `${(1 - e) * (lado === 'esq' ? -80 : 80)}px 0px`, ...style}}>
      <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 24, color: COR.cinza, marginBottom: 8}}>{quem}</div>
      <div style={{maxWidth: 700, padding: '22px 28px', borderRadius: 30, borderTopLeftRadius: lado === 'esq' ? 8 : 30, borderTopRightRadius: lado === 'dir' ? 8 : 30, background: cor, fontFamily: INTER, fontWeight: 700, fontSize: 38, lineHeight: 1.3, color: COR.branco, boxShadow: '0 20px 50px rgba(0,0,0,.4)'}}>{texto}</div>
    </div>
  );
};

// ---------- Peças do 047: comentário do Instagram e post com preço ----------

// Comentário recriado no estilo do app (nomes ilustrativos).
const Comentario: React.FC<{e: number; autor: string; texto: React.ReactNode; avatar: string; cor: string; resposta?: boolean; style?: React.CSSProperties; fantasma?: number}> = ({e, autor, texto, avatar, cor, resposta = false, style, fantasma = 0}) => {
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: resposta ? 190 : 80, right: 80, display: 'flex', gap: 20, alignItems: 'flex-start', opacity: e * (1 - 0.75 * fantasma), translate: `0px ${(1 - e) * 40}px`, filter: `grayscale(${fantasma}) blur(${3 * fantasma}px)`, ...style}}>
      <div style={{width: resposta ? 66 : 80, height: resposta ? 66 : 80, borderRadius: 99, background: cor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: resposta ? 34 : 42, flexShrink: 0}}>{avatar}</div>
      <div style={{flex: 1, padding: '18px 24px', borderRadius: 26, background: '#FFFFFF', boxShadow: '0 16px 40px rgba(0,0,0,.45)'}}>
        <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#111'}}>{autor} <span style={{fontWeight: 500, color: '#888'}}>· agora</span></div>
        <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 36, lineHeight: 1.25, color: '#111', marginTop: 4}}>{texto}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 22, color: '#888', marginTop: 8}}>Responder</div>
      </div>
    </div>
  );
};

// Post de loja (bolo de pote, ilustrativo), com a legenda e a etiqueta de preço.
const PostLoja: React.FC<{largura?: number; legenda: React.ReactNode; style?: React.CSSProperties; cor?: string}> = ({largura = 560, legenda, style, cor = 'rgba(255,255,255,.18)'}) => (
  <div style={{position: 'absolute', width: largura, borderRadius: 34, overflow: 'hidden', background: '#FFFFFF', border: `5px solid ${cor}`, boxShadow: '0 30px 80px rgba(0,0,0,.55)', ...style}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px'}}>
      <div style={{width: 50, height: 50, borderRadius: 99, background: 'linear-gradient(135deg, #FF8A5B, #E0487A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26}}>🍫</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#111'}}>sua.loja</div>
    </div>
    <div style={{height: largura * 0.56, background: 'radial-gradient(circle at 50% 60%, #F6D7B0 0%, #E9B98A 60%, #C98F5E 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
      {['🧁', '🎂', '🧁'].map((e, i) => <div key={i} style={{fontSize: largura * (i === 1 ? 0.2 : 0.14)}}>{e}</div>)}
    </div>
    <div style={{padding: '16px 22px 20px', fontFamily: INTER, fontWeight: 700, fontSize: 30, lineHeight: 1.3, color: '#111'}}>{legenda}</div>
  </div>
);

// ---------- Abertura: perguntou o preço e sumiu ----------

// A abertura cobre a Luísa até "e" (momento artificial do clipe em «preço», 1,24–1,52 s, sincronia.md); ela fala "e some" em
// tela cheia com punch-in, e o «né?» (outro momento artificial, 2,40–2,64 s) volta a ser coberto: o comentário vira fantasma.
const A0 = em('e', M.preco0);
const A1 = M.ne - 0.12;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  const volta = t >= A1 - 0.05;
  if (t >= A0 + 0.25 && !volta) return null;
  if (t >= T.meio + 0.1) return null;
  const sai = volta ? 1 - prog(t, A1 - 0.05, 0.2) : prog(t, A0 - 0.05, 0.25);
  const afasta = volta ? 0 : prog(t, A0 - 0.3, 0.3, suave);
  const fantasma = volta ? prog(t, A1, 0.3) : 0;
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, scale: String(1 + 0.25 * afasta), filter: `blur(${14 * afasta}px)`}}>
        <PostLoja largura={420} legenda={<>Bolo de pote 🍫 encomendas abertas!</>} style={{left: 330, top: 400, opacity: mola(t, 0, 12, 200), rotate: '-2deg'}} />
        <Comentario e={mola(t, M.pessoa - 0.1, 11, 220)} autor="ana.compras" avatar="👩🏽" cor="#F4B860" texto={<>Quanto custa? 👀</>} style={{top: 980}} fantasma={fantasma} />
        {!volta && <div style={{position: 'absolute', left: 720, top: 900, fontSize: 130, fontFamily: MONT, fontWeight: 900, color: COR.amarelo, opacity: mola(t, M.pergunta0, 10, 240), rotate: `${8 * Math.sin(t * 6)}deg`}}>?</div>}
        {volta && <div style={{position: 'absolute', left: 150, top: 930, fontSize: 120, opacity: fantasma, translate: `0px ${-30 * fantasma + 6 * Math.sin(t * 8)}px`}}>👻</div>}
      </div>
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho (família 4, pergunta): sem alerta vermelho.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  const brilho = 0.5 + 0.5 * Math.abs(Math.sin(t * 4));
  return (
    <div style={{position: 'absolute', ...centro(250), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, boxShadow: `0 0 ${30 + 30 * brilho}px rgba(255,210,94,.45)`, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco, whiteSpace: 'nowrap'}}>
        💬 PERGUNTOU O <span style={{color: COR.amarelo}}>PREÇO</span>…
      </div>
    </div>
  );
};

const Resposta: React.FC<{t: number}> = ({t}) => {
  if (t < A0 || t >= T.meio + 0.1) return null;
  const e = 1 - prog(t, T.meio - 0.15, 0.25);
  return (
    <div style={{opacity: e}}>
      <Carimbo t={t} de={M.some - 0.05} cor={COR.amarelo} tamanho={56} rot={-5} style={centro(1360)}>👻 …E SUMIU?</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🏷️ PREÇO NO POST', '💬 PREÇO + PERGUNTA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): "quanto custa?" → "te chamei no direct" ----------

const RESPOSTA_RUIM = 'Te chamei no direct 😉';

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.pra1 - 0.15);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.comenta - 0.1} top={440} tamanho={52}>ELA <span style={{color: COR.amarelo}}>COMENTA</span>…</Titulo>
      <Comentario e={mola(t, M.quanto - 0.1, 11, 220)} autor="ana.compras" avatar="👩🏽" cor="#F4B860" texto={<>Quanto custa? 👀</>} style={{top: 620}} />
      <Comentario e={mola(t, M.responde0 - 0.1, 11, 220)} resposta autor="sua.loja" avatar="🍫" cor="#E0487A" texto={<>{digitar(t, M.te - 0.05, M.direct0 + 0.3, RESPOSTA_RUIM)}{t < M.direct0 + 0.3 && t >= M.te - 0.05 && <Cursor t={t} />}</>} style={{top: 860}} />
      <Etiqueta t={t} de={M.direct0 + 0.05} cor={COR.vermelho} tamanho={32} style={{left: 560, top: 1130, rotate: '4deg'}}>📩 VAI PRO DIRECT</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): pra você é um passo; pra ela, trabalho ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pra1 - 0.15, M.abrir - 0.15);
  if (!st) return null;
  const col = (e: number, cor: string, quem: string, icone: string, txt: string, x: number) => (
    <div style={{position: 'absolute', left: x, top: 560, width: 440, padding: '34px 24px', borderRadius: 34, ...caixa, border: `4px solid ${cor}`, textAlign: 'center', opacity: e, scale: String(0.8 + 0.2 * e)}}>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{quem}</div>
      <div style={{fontSize: 150, margin: '16px 0'}}>{icone}</div>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: cor}}>{txt}</div>
    </div>
  );
  const pesa = t >= M.trabalho1 ? 6 * Math.sin(t * 22) * (1 - prog(t, M.trabalho1 + 0.4, 0.3)) : 0;
  return (
    <AbsoluteFill style={st}>
      {col(mola(t, M.pra1 - 0.1, 12, 200), COR.verde, 'PRA VOCÊ', '👣', '1 PASSO', 80)}
      <div style={{translate: `${pesa}px 0px`}}>{col(mola(t, M.pra2 - 0.1, 12, 200), COR.vermelho, 'PRA ELA', '😮‍💨', 'TRABALHO', 560)}</div>
    </AbsoluteFill>
  );
};

// ---------- O porquê (3): o caminho até o preço ----------

const Porque3: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.abrir - 0.15, M.ai - 0.15);
  if (!st) return null;
  const passos: [number, string, string][] = [
    [M.abrir, '📩', 'abrir a mensagem'],
    [M.esperar, '⏳', 'esperar você responder'],
    [M.graca, '😳', 'dizer que achou caro'],
  ];
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.abrir - 0.1} top={440} tamanho={50}>O CAMINHO <span style={{color: COR.vermelho}}>DELA</span></Titulo>
      {passos.map(([de, ic, txt], i) => {
        const e = mola(t, de - 0.1, 11, 220);
        const ativo = t >= de - 0.1 && (i === 2 || t < passos[i + 1][0] - 0.1);
        return (
          <div key={txt} style={{position: 'absolute', left: 90, right: 90, top: 590 + i * 190, display: 'flex', alignItems: 'center', gap: 26, padding: '24px 30px', borderRadius: 28, ...caixa, border: `4px solid ${ativo ? COR.amarelo : 'rgba(255,255,255,.18)'}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
            <div style={{width: 64, height: 64, borderRadius: 99, background: COR.amarelo, color: COR.marinho, fontFamily: MONT, fontWeight: 900, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
            <div style={{fontSize: 70}}>{ic}</div>
            <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 42, color: COR.branco}}>{txt}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- O porquê (4): ela desiste no caminho ----------

const Porque4: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ai - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const anda = interpolate(t, [M.ai, M.desiste], [0, 0.48], {...clamp, easing: saida});
  const parou = t >= M.desiste;
  const x = 150 + 780 * anda;
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 130, right: 130, top: 820, height: 16, borderRadius: 99, background: 'rgba(255,255,255,.15)'}} />
      <div style={{position: 'absolute', left: 130, width: 780 * anda + 20, top: 820, height: 16, borderRadius: 99, background: COR.amarelo}} />
      <div style={{position: 'absolute', left: 70, top: 870, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.cinza}}>💬 PERGUNTOU</div>
      <div style={{position: 'absolute', right: 70, top: 870, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.verde}}>🛍️ COMPROU</div>
      <div style={{position: 'absolute', left: x - 60, top: 660, fontSize: 130, filter: parou ? 'grayscale(1)' : 'none', opacity: parou ? 0.6 : 1, translate: `0px ${parou ? 0 : -8 * Math.abs(Math.sin(t * 14))}px`}}>🚶‍♀️</div>
      {parou && <div style={{position: 'absolute', left: x - 40, top: 560, fontFamily: MONT, fontWeight: 900, fontSize: 110, color: COR.vermelho, opacity: mola(t, M.desiste, 9, 260)}}>✕</div>}
      <Carimbo t={t} de={M.caminho - 0.1} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1060)}>DESISTIU NO CAMINHO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: coloca o preço no post ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const preco = mola(t, M.preco1 - 0.05, 10, 240);
  const partir = t >= M.partir - 0.1;
  const p2 = prog(t, M.quem - 0.15, 0.3);
  const msg = mola(t, M.conversando - 0.1, 12, 200);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2, scale: String(1 - 0.08 * p2), translate: `0px ${-60 * p2}px`, filter: `blur(${12 * p2}px)`}}>
        <Titulo t={t} de={M.coloca - 0.1} top={560} tamanho={52}>🏷️ PREÇO <span style={{color: COR.amarelo}}>NO POST</span></Titulo>
        <PostLoja largura={460} legenda={<>Bolo de pote 🍫 {preco > 0.01 && <span style={{display: 'inline-block', padding: '2px 12px', borderRadius: 10, background: COR.amarelo, color: COR.marinho, fontWeight: 900, opacity: preco, scale: String(interpolate(preco, [0, 1], [1.8, 1]))}}>{partir ? 'a partir de R$ 12' : 'R$ 12'}</span>}</>} style={{left: 310, top: 660, opacity: mola(t, M.coloca - 0.05, 12, 200)}} cor={preco > 0.5 ? COR.amarelo : 'rgba(255,255,255,.18)'} />
        <Etiqueta t={t} de={M.nem - 0.05} cor={COR.ciano} tamanho={32} style={{left: 70, top: 1180, rotate: '-4deg'}}>NEM QUE SEJA “A PARTIR DE”</Etiqueta>
      </div>
      {p2 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Etiqueta t={t} de={M.valor - 0.1} cor={COR.amarelo} tamanho={34} style={{left: 90, top: 600, rotate: '-3deg'}}>👀 JÁ SABE O VALOR</Etiqueta>
          <Balao e={msg} quem="cliente" texto={<>Quero 3! Dá pra sábado? 🎉</>} style={{left: 90, top: 740}} />
          <Carimbo t={t} de={M.pronto - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(1020)}>✅ PRONTO PRA COMPRAR</Carimbo>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: no direct, o preço na primeira mensagem + uma pergunta ----------

const RESPOSTA_BOA = 'Custa R$ 80. Quer pra qual dia? 📅';

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const p2 = prog(t, M.tipo - 0.15, 0.3);
  const fimDigita = M.dia + 0.25;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Titulo t={t} de={M.responde1 - 0.1} top={570} tamanho={50}>💬 PREÇO NA <span style={{color: COR.amarelo}}>1ª MENSAGEM</span></Titulo>
        <Etiqueta t={t} de={M.termina - 0.1} cor={COR.ciano} tamanho={40} style={{left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center'}}>+ UMA PERGUNTA ❓</Etiqueta>
      </div>
      <Balao e={mola(t, M.perguntarem - 0.1, 12, 200) * (1 - 0.3 * p2)} quem="cliente" texto={<>Quanto custa o bolo? 🎂</>} style={{left: 90, top: interpolate(p2, [0, 1], [960, 640])}} />
      {p2 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Balao e={1} lado="dir" cor={COR.azul} quem="você" texto={<>{digitar(t, M.custa2 - 0.05, fimDigita, RESPOSTA_BOA)}{t < fimDigita && <Cursor t={t} />}</>} style={{right: 90, top: 860}} />
          <Etiqueta t={t} de={M.custa2 + 0.15} cor={COR.amarelo} tamanho={30} style={{left: 110, top: 1110, rotate: '-4deg'}}>💰 O PREÇO</Etiqueta>
          <Etiqueta t={t} de={M.quer} cor={COR.verde} tamanho={30} style={{left: 560, top: 1110, rotate: '4deg'}}>❓ A PERGUNTA</Etiqueta>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Ponte: responder cliente já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ponte - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.responder2 - 0.1, 11, 220);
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
        {linha(a, COR.amarelo, '💬', 'RESPONDER CLIENTE', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o bolo de pote com o preço no Reels de quinta, 19h.';
const LEGENDA_POST = 'Bolo de pote 🍫 a partir de R$ 12. Encomendas no direct!';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'radial-gradient(circle at 50% 60%, #F6D7B0 0%, #E9B98A 60%, #C98F5E 100%)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🧁</div>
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
      <Resposta t={t} />
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Porque3 t={t} />
      <Porque4 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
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
  // Abertura: o post e o comentário "quanto custa?"
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'tecla', em: M.pessoa - 0.1, volume: 0.45},
  {som: 'pop', em: M.pergunta0, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: M.some - 0.05, volume: 0.6},
  {som: 'whoosh_in', em: A1 - 0.27, volume: 0.45},
  // Porquê
  {som: 'pop', em: M.comenta - 0.1, volume: 0.4},
  {som: 'tecla', em: M.quanto - 0.1, volume: 0.45},
  {som: 'tecla', em: M.te - 0.05, volume: 0.4},
  {som: 'risco', em: M.direct0 + 0.05, volume: 0.45},
  {som: 'swoosh', em: M.pra1 - 0.3, volume: 0.4},
  {som: 'pop', em: M.pra1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.pra2 - 0.1, volume: 0.4},
  {som: 'impacto', em: M.trabalho1, volume: 0.45},
  {som: 'swoosh', em: M.abrir - 0.3, volume: 0.35},
  {som: 'pop', em: M.abrir - 0.1, volume: 0.4},
  {som: 'pop', em: M.esperar - 0.1, volume: 0.4},
  {som: 'pop', em: M.graca - 0.1, volume: 0.4},
  {som: 'swoosh', em: M.ai - 0.3, volume: 0.35},
  {som: 'risco', em: M.desiste, volume: 0.45},
  {som: 'impacto', em: M.caminho - 0.1, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.coloca - 0.1, volume: 0.4},
  {som: 'ding', em: M.preco1 - 0.05, volume: 0.45},
  {som: 'pop', em: M.nem - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.quem - 0.15, volume: 0.4},
  {som: 'pop', em: M.valor - 0.1, volume: 0.4},
  {som: 'tecla', em: M.conversando - 0.1, volume: 0.45},
  {som: 'impacto', em: M.pronto - 0.05, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'tecla', em: M.perguntarem - 0.1, volume: 0.45},
  {som: 'pop', em: M.responde1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.termina - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.tipo - 0.15, volume: 0.4},
  {som: 'tecla', em: M.custa2, volume: 0.4},
  {som: 'pop', em: M.custa2 + 0.15, volume: 0.4},
  {som: 'ding', em: M.quer, volume: 0.5},
  // Ponte
  {som: 'swoosh', em: M.ponte - 0.15, volume: 0.4},
  {som: 'pop', em: M.responder2 - 0.1, volume: 0.4},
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
    // Até "e" o comentário cobre a Luísa (momento artificial em «preço»).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.12, 1.18], punch: true},
    // «né?» é momento artificial: o comentário volta, agora fantasma
    {de: A1, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    [A1, T.meio],
    // a resposta digitada já diz o que ela fala
    [M.te - 0.1, M.pra1 - 0.15],
    // as colunas e os passos já dizem o que ela fala
    [M.pra1 - 0.1, M.abrir - 0.15],
    // a resposta boa digitada já diz o que ela fala
    [M.custa2 - 0.1, M.ponte - 0.15],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'some,': COR.amarelo, 'direct.': COR.vermelho, 'trabalho.': COR.vermelho, 'caro.': COR.vermelho, 'desiste': COR.vermelho, 'preço': COR.amarelo, 'post.': COR.amarelo, 'pronto': COR.verde, 'comprar.': COR.verde, 'pergunta.': COR.ciano, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
