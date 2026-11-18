import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 073 · Duas legendas com as mesmas palavras. Só uma foi lida até o fim.
// A legenda num bloco só vira um paredão no celular e muita gente desiste antes do fim.
// Dica 1: uma ideia por linha, com linha em branco. Dica 2: um emoji no começo de cada linha (bolo, régua, calendário).
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 072. Legenda recriada (ilustrativa).

const T = TRECHOS;
const fim1 = em('fim', T.meio - 0.01);
const primeira = em('primeira', fim1);
const segunda = em('segunda', primeira);
const procura = em('procura');
const ponte = em('e', procura);
const M = {
  as: em('as'),
  mesmas: em('mesmas'),
  lida: em('lida'),
  ate: em('até'),
  fim0: em('fim'),
  bloco: em('bloco'),
  respiro: em('respiro'),
  paredao: em('paredão'),
  desiste: em('desiste'),
  fim1,
  primeira,
  ideia: em('ideia'),
  linha1: em('linha', primeira),
  branco: em('branco'),
  elas: em('elas'),
  sabor: em('sabor'),
  tamanho: em('tamanho'),
  prazo: em('prazo'),
  lugar: em('lugar'),
  segunda,
  emoji: em('emoji'),
  bolo: em('bolo', segunda),
  regua: em('régua'),
  calendario: em('calendário'),
  olho: em('olho'),
  procura,
  ponte,
  fazer: em('organizar', ponte),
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

// ---------- Peças comuns (iguais ao 054) ----------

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
  const entra = mola(t, 0.05, 14, 180);
  const sai = prog(t, T.b - 0.35, 0.25);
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

// ---------- Peças do 073 (legenda recriada, ilustrativa) ----------

const BLOCO = 'Bolo de chocolate com recheio de brigadeiro serve 20 pessoas encomendas até quinta pelo direct entrega no bairro sai por R$ 80 faça já o seu pedido e garanta o seu bolo pro fim de semana';
const LINHAS = [
  {ic: '🎂', txt: 'Chocolate com brigadeiro'},
  {ic: '📏', txt: 'Serve 20 pessoas'},
  {ic: '📅', txt: 'Encomendas até quinta'},
  {ic: '💬', txt: 'Pelo direct · R$ 80'},
];

// Cartão de post com a legenda embaixo.
const Post: React.FC<{e: number; top?: number; left?: number; largura?: number; children: React.ReactNode; destaque?: string}> = ({e, top = 430, left = 90, largura = 900, children, destaque}) => (
  <div style={{position: 'absolute', left, top, width: largura, borderRadius: 34, background: 'rgba(10,14,30,.95)', border: `3px solid ${destaque ?? 'rgba(255,255,255,.1)'}`, overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 60}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 22px'}}>
      <div style={{width: 54, height: 54, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>🧁</div>
      <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 28, color: '#fff'}}>docesdaana</div>
    </div>
    <div style={{height: 150, background: 'linear-gradient(170deg, #FFB347 0%, #FF6F61 60%, #6A2C70 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100}}>🎂</div>
    <div style={{padding: '22px 26px 28px'}}>{children}</div>
  </div>
);

const TextoBloco: React.FC<{tamanho?: number; cor?: string}> = ({tamanho = 30, cor = 'rgba(255,255,255,.88)'}) => (
  <div style={{fontFamily: INTER, fontWeight: 600, fontSize: tamanho, lineHeight: 1.25, color: cor, textAlign: 'justify'}}>{BLOCO}</div>
);

// Legenda organizada: `linhas` = quantas linhas aparecem; `emojis` = em quais o emoji já entrou; `luz` = linha destacada.
const TextoLinhas: React.FC<{t: number; de: number[]; emojis?: number[]; luz?: number; tamanho?: number; gap?: number}> = ({t, de, emojis = [], luz = -1, tamanho = 34, gap = 30}) => {
  const mola = useMola();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap}}>
      {LINHAS.map((l, i) => {
        const e = de[i] >= 0 ? mola(t, de[i], 12, 220) : 0;
        if (e <= 0.01) return <div key={i} style={{height: tamanho * 1.25}} />;
        const em_ = emojis[i] !== undefined && emojis[i] >= 0 ? mola(t, emojis[i], 10, 240) : 0;
        const on = i === luz;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14 * em_, opacity: e, translate: `${(1 - e) * 60}px 0px`, padding: on ? '6px 12px' : '6px 0px', borderRadius: 12, background: on ? 'rgba(46,229,157,.18)' : 'transparent', border: on ? `3px solid ${COR.verde}` : '3px solid transparent'}}>
            <span style={{fontSize: tamanho * 1.1 * em_, width: tamanho * 1.3 * em_, scale: String(0.4 + 0.6 * em_), display: 'inline-block'}}>{em_ > 0.01 ? l.ic : ''}</span>
            <span style={{fontFamily: INTER, fontWeight: 700, fontSize: tamanho, color: '#fff'}}>{l.txt}</span>
          </div>
        );
      })}
    </div>
  );
};

const centroX = (top: number): React.CSSProperties => ({position: 'relative', top});

// ---------- Abertura: as duas legendas lado a lado (família 7, contraste) ----------

// A0 = quando a Luísa entra em tela cheia (ver sincronia.md).
const A0 = M.as;
// Corte rápido para a legenda organizada, cobrindo o momento artificial «até o» (3,69–3,92 s).
const I0 = M.ate - 0.05;
const I1 = M.fim0;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Etiqueta t={t} de={0.02} cor={COR.amarelo} tamanho={38} style={centro(300)}>✍️ DUAS LEGENDAS</Etiqueta>
      <Post e={mola(t, 0.03, 12, 220)} left={50} largura={480} top={430}>
        <TextoBloco tamanho={22} />
      </Post>
      <Post e={mola(t, 0.15, 12, 220)} left={550} largura={480} top={430}>
        <TextoLinhas t={t} de={[0.2, 0.25, 0.3, 0.35]} emojis={[0.2, 0.25, 0.3, 0.35]} tamanho={22} gap={20} />
      </Post>
    </AbsoluteFill>
  );
};


const Insercao: React.FC<{t: number}> = ({t}) => {
  if (t < I0 - 0.05 || t >= I1 + 0.3) return null;
  const e = prog(t, I0 - 0.05, 0.12) * (1 - prog(t, I1 - 0.02, 0.25));
  return (
    <AbsoluteFill style={{opacity: e, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Post e={1} top={430} destaque={COR.verde}>
        <TextoLinhas t={t} de={[0, 0, 0, 0]} emojis={[0, 0, 0, 0]} gap={30} />
      </Post>
      <Carimbo t={t} de={I0} cor={COR.verde} tamanho={56} rot={-6} style={centro(1080)}>✅ LIDA ATÉ O FIM</Carimbo>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2 || (t >= I0 && t < I1)) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {t >= M.lida - 0.1 ? '👀 SÓ UMA FOI LIDA ATÉ O FIM' : '✍️ AS MESMAS PALAVRAS'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['↩️ UMA IDEIA POR LINHA', '🎂 EMOJI NO COMEÇO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: o paredão de texto ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const lido = interpolate(t, [M.desiste - 0.2, M.fim1], [100, 18], clamp);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 16}}>
        <Etiqueta t={t} de={M.bloco - 0.1} cor={COR.vermelho} tamanho={34} style={{position: 'relative'}}>🧱 um bloco só</Etiqueta>
        <Etiqueta t={t} de={M.respiro - 0.1} cor={COR.vermelho} tamanho={34} style={{position: 'relative'}}>😮‍💨 sem respiro</Etiqueta>
      </div>
      <Post e={mola(t, T.meio + 0.05, 12, 220)} top={420}>
        <TextoBloco tamanho={33} />
      </Post>
      <Carimbo t={t} de={M.paredao - 0.05} cor={COR.vermelho} tamanho={64} rot={-6} style={centro(760)}>🧱 PAREDÃO</Carimbo>
      {t >= M.desiste - 0.2 && (
        <div style={{position: 'absolute', left: 140, right: 140, top: 1180, opacity: mola(t, M.desiste - 0.2, 12, 220)}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.cinza, marginBottom: 10, textAlign: 'center'}}>quem leu até o fim</div>
          <div style={{height: 28, borderRadius: 99, background: 'rgba(255,255,255,.12)', overflow: 'hidden'}}>
            <div style={{width: `${lido}%`, height: '100%', borderRadius: 99, background: lido > 50 ? COR.ciano : COR.vermelho}} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: uma ideia por linha ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const luz = t >= M.prazo - 0.1 ? 2 : t >= M.tamanho - 0.1 ? 1 : t >= M.sabor - 0.1 ? 0 : -1;
  const dl = [M.ideia - 0.05, M.linha1 - 0.05, M.branco - 0.05, M.elas - 0.05];
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.ideia - 0.1} cor={COR.verde} tamanho={32} style={{position: 'relative'}}>↩️ uma ideia por linha + linha em branco</Etiqueta>
      </div>
      <Post e={mola(t, M.primeira + 0.05, 12, 220)} top={640} destaque={COR.verde}>
        <TextoLinhas t={t} de={dl} luz={t < M.lugar + 0.4 ? luz : -1} gap={44} />
      </Post>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: emoji no começo de cada linha ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const achou = t >= M.procura - 0.1;
  const olho = interpolate(t, [M.olho, M.procura], [0, 2], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.emoji - 0.1} cor={COR.amarelo} tamanho={32} style={{position: 'relative'}}>🎂 um emoji no começo de cada linha</Etiqueta>
      </div>
      <Post e={mola(t, M.segunda + 0.05, 12, 220)} top={640} destaque={COR.verde}>
        <TextoLinhas t={t} de={[0, 0, 0, 0]} emojis={[M.bolo - 0.05, M.regua - 0.05, M.calendario - 0.05, M.calendario + 0.3]} luz={achou ? 2 : -1} gap={44} />
        {t >= M.olho - 0.1 && t < M.procura + 0.1 && <div style={{position: 'absolute', right: 40, top: 270 + olho * 82, fontSize: 56, opacity: mola(t, M.olho - 0.1, 12, 220)}}>👀</div>}
      </Post>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.procura - 0.1} cor={COR.verde} tamanho={32} style={{position: 'relative'}}>✅ achou o prazo num relance</Etiqueta>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Ponte (modelo aprovado no 031) ----------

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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 50, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '🧩', 'ORGANIZAR O TEXTO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post do bolo de brigadeiro, legenda em tópicos. Quinta, 19h.';
const LEGENDA_POST = '🎂 Brigadeiro\n📏 Serve 20 pessoas';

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
      <Insercao t={t} />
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
  {som: 'pop', em: 0.02, volume: 0.45},
  {som: 'whoosh_in', em: 0.03, volume: 0.35},
  {som: 'pop', em: 0.15, volume: 0.35},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  {som: 'pop', em: M.lida - 0.1, volume: 0.4},
  {som: 'impacto', em: I0, volume: 0.45},
  {som: 'whoosh_out', em: I1 - 0.2, volume: 0.4},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.bloco - 0.1, volume: 0.4},
  {som: 'pop', em: M.respiro - 0.1, volume: 0.4},
  {som: 'impacto', em: M.paredao - 0.05, volume: 0.55},
  {som: 'risco', em: M.desiste - 0.1, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.ideia - 0.05, volume: 0.4},
  {som: 'pop', em: M.linha1 - 0.05, volume: 0.4},
  {som: 'pop', em: M.branco - 0.05, volume: 0.4},
  {som: 'pop', em: M.elas - 0.05, volume: 0.4},
  {som: 'tique', em: M.sabor - 0.1, volume: 0.45},
  {som: 'tique', em: M.tamanho - 0.1, volume: 0.45},
  {som: 'tique', em: M.prazo - 0.1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.emoji - 0.1, volume: 0.4},
  {som: 'pop', em: M.bolo - 0.05, volume: 0.45},
  {som: 'pop', em: M.regua - 0.05, volume: 0.45},
  {som: 'pop', em: M.calendario - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.olho - 0.15, volume: 0.35},
  {som: 'ding', em: M.procura - 0.1, volume: 0.5},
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
    // Abre com as duas legendas lado a lado (fora de cena); a Luísa entra com punch-in (A0, ver sincronia.md).
    // No CTA, o clipe aprovado do 015 (momentos artificiais fora da janela em tela cheia).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.06, 1.1]},
    {de: I0, modo: 'fora'},
    {de: I1, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // no punch-in do gancho a legenda cairia na boca; o rótulo do topo resume a frase
    [A0 - 0.05, T.meio],
    // dicas: a legenda organizada ocupa a área da legenda dinâmica e o texto já está na tela
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'paredão': COR.vermelho, 'desiste': COR.vermelho, 'linha,': COR.verde, 'emoji.': COR.amarelo, 'procura.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
