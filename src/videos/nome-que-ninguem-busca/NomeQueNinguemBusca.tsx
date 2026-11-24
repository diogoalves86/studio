import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 092 · Você deu um nome lindo pro seu bolo, e ninguém acha ele na busca, né?
// Porquê: quem procura digita o que quer ("bolo de chocolate com morango"); a busca procura essas palavras no nome do perfil, na bio e na legenda.
// Dica 1: na legenda, junto com o nome bonito, escreve o que o bolo é. Dica 2: escreve a cidade e o bairro.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 090. Telas recriadas (ilustrativas).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const acha2 = em('acha', em('casa'));
const ponte = em('e', acha2);
const M = {
  nome0: em('nome'),
  lindo0: em('lindo'),
  bolo0: em('bolo'),
  ninguem0: em('ninguém'),
  busca0: em('busca'),
  ne0: em('né'),
  procura1: em('procura', T.meio - 0.01),
  digita1: em('digita', T.meio - 0.01),
  bolo1: em('bolo', T.meio - 0.01),
  morango1: em('morango', T.meio - 0.01),
  busca1: em('busca', T.meio - 0.01),
  palavras: em('palavras'),
  perfil: em('perfil'),
  bio: em('bio'),
  legenda1: em('legenda', T.meio - 0.01),
  sonho1: em('sonho'),
  digita2: em('digita', em('sonho')),
  primeira,
  legenda2: em('legenda', primeira),
  bonito: em('bonito'),
  escreve1: em('escreve', primeira),
  sonho2: em('sonho', primeira),
  bolo2: em('bolo', em('sonho', primeira)),
  morango2: em('morango', primeira),
  segunda,
  cidade: em('cidade'),
  bairro: em('bairro'),
  entrego: em('entrego'),
  pampulha: em('pampulha'),
  perto: em('perto'),
  acha2,
  ponte,
  fazer: em('pensar', ponte),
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

// ---------- Peças do 092 (Instagram recriado; ilustrativo) ----------

// Post do perfil "doces.da.ana": foto do bolo e a legenda (com trechos destacados em ciano = palavras que alguém digita).
type Trecho = {txt: string; marca?: boolean};
const Post: React.FC<{t: number; e: number; top?: number; legenda: Trecho[]; cursor?: boolean}> = ({t, e, top = 470, legenda, cursor}) => (
  <div style={{position: 'absolute', left: 130, right: 130, top, borderRadius: 34, background: '#fff', overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px'}}>
      <div style={{width: 60, height: 60, borderRadius: 99, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32}}>🧁</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111'}}>doces.da.ana</div>
    </div>
    <div style={{height: 380, background: 'linear-gradient(160deg, #FFD6E4 0%, #FF9EBB 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 210}}>🎂</div>
    <div style={{padding: '20px 24px 26px', fontFamily: INTER, fontWeight: 600, fontSize: 33, lineHeight: 1.35, color: '#111', minHeight: 110}}>
      <b>doces.da.ana</b>{' '}
      {legenda.map((p, i) => <span key={i} style={p.marca ? {background: 'rgba(62,198,255,.35)', borderRadius: 8, padding: '0 4px', fontWeight: 800} : {}}>{p.txt}</span>)}
      {cursor && <Cursor t={t} />}
    </div>
  </div>
);

// Tela de busca do Instagram: o que a pessoa digita e os resultados.
const Busca: React.FC<{t: number; e: number; top?: number; texto: string; cursor?: boolean; resultados?: {n: string; s: string; acha?: boolean}[]; riscado?: number}> = ({t, e, top = 470, texto, cursor, resultados = [], riscado = 0}) => (
  <div style={{position: 'absolute', left: 110, right: 110, top, borderRadius: 34, background: '#fff', padding: 26, opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 14, padding: '18px 22px', borderRadius: 18, background: '#EFEFEF', fontFamily: INTER, fontWeight: 600, fontSize: 34, color: texto ? '#111' : '#8E8E8E'}}>
      <span>🔍</span>
      <span>{texto || 'Pesquisar'}{cursor && <Cursor t={t} />}</span>
      {riscado > 0 && <div style={{position: 'absolute', left: 70, top: '50%', height: 6, width: `${riscado * 75}%`, background: COR.vermelho, borderRadius: 3}} />}
    </div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: resultados.length ? 22 : 0}}>
      {resultados.map((r, i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, padding: 8, borderRadius: 16, background: r.acha ? 'rgba(46,229,157,.2)' : 'transparent', border: r.acha ? `3px solid ${COR.verde}` : '3px solid transparent'}}>
          <div style={{width: 64, height: 64, borderRadius: 99, background: r.acha ? 'linear-gradient(135deg,#FFB347,#FF5E9C)' : '#DDD', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32}}>{r.acha ? '🧁' : '🍰'}</div>
          <div>
            <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111'}}>{r.n}</div>
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 24, color: '#737373'}}>{r.s}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const NOME = '✨ Sonho da Vovó ✨';
const PESQUISA = 'bolo de chocolate com morango';

// ---------- Abertura: o nome lindo ----------

// «e ninguém» saiu acelerado no clipe (2,16–2,40 s): motion até ali; a Luísa entra logo depois, antes de «acha».
const A0 = em('ninguém', T.a - 0.01) + 0.08;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e = mola(t, 0.02, 12, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Post t={t} e={e} top={430} legenda={[{txt: digitar(t, M.nome0 - 0.1, M.lindo0 + 0.2, NOME)}]} cursor={t < M.lindo0 + 0.2} />
      {t >= M.lindo0 - 0.1 && <Carimbo t={t} de={M.lindo0 - 0.05} cor={'#FF7AB6'} tamanho={52} rot={-5} style={centro(300)}>💖 NOME LINDO</Carimbo>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio) return null;
  const e = mola(t, M.ninguem0 - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  const ne = t >= M.ne0 - 0.08;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: ne ? COR.ciano : COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>{ne ? '🤔 É O SEU CASO?' : '🔍 NINGUÉM ACHA?'}</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🍓 O QUE O BOLO É', '📍 CIDADE E BAIRRO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: a busca procura palavras ----------

const LUGARES = [
  {k: 'perfil' as const, n: '👤 nome do perfil'},
  {k: 'bio' as const, n: '📝 bio'},
  {k: 'legenda1' as const, n: '💬 legenda'},
];

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const e = mola(t, T.meio + 0.05, 12, 220);
  const sonho = t >= M.sonho1 - 0.1;
  const texto = sonho ? digitar(t, M.sonho1 - 0.1, M.digita2 - 0.15, 'Sonho da Vovó') : digitar(t, M.bolo1 - 0.05, M.morango1 + 0.35, PESQUISA);
  const riscado = interpolate(t, [M.digita2 - 0.05, M.digita2 + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <Busca t={t} e={e} top={470} texto={texto} cursor={riscado === 0} riscado={riscado} />
      {t >= M.digita1 - 0.1 && t < M.busca1 - 0.1 && <Etiqueta t={t} de={M.digita1 - 0.05} cor={COR.ciano} tamanho={40} style={centro(300)}>⌨️ DIGITA O QUE QUER</Etiqueta>}
      {t >= M.busca1 - 0.1 && t < M.sonho1 - 0.1 && (
        <>
          <div style={{position: 'absolute', left: 110, right: 110, top: 720, display: 'flex', flexDirection: 'column', gap: 22}}>
            {LUGARES.map((l, i) => {
              const k = mola(t, (i === 0 ? M.palavras : M[l.k]) - 0.1, 12, 230);
              const on = t >= M[l.k] - 0.1;
              return <div key={l.n} style={{padding: '24px 30px', borderRadius: 26, ...caixa, border: `4px solid ${on ? COR.verde : 'rgba(255,255,255,.15)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: on ? COR.branco : COR.cinza, opacity: k, translate: `${(1 - k) * 120}px 0px`}}>{l.n}{on ? '  ✓' : ''}</div>;
            })}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', opacity: mola(t, M.busca1 - 0.1, 12, 220)}}>
            <div style={{padding: '12px 22px', borderRadius: 16, background: 'rgba(8,16,44,.95)', border: '3px solid rgba(255,255,255,.3)', fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.branco}}>📰 Fonte: Instagram · “Como funciona a busca do Instagram”</div>
          </div>
        </>
      )}
      {t >= M.busca1 - 0.1 && t < M.sonho1 - 0.1 && <Etiqueta t={t} de={M.busca1 - 0.05} cor={COR.ciano} tamanho={40} style={centro(300)}>🔍 A BUSCA PROCURA AS PALAVRAS</Etiqueta>}
      {t >= M.digita2 - 0.1 && <Carimbo t={t} de={M.digita2 - 0.05} cor={COR.vermelho} tamanho={54} rot={-5} style={centro(780)}>🙅 NINGUÉM DIGITA</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: o que o bolo é ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const e = mola(t, M.primeira + 0.1, 12, 220);
  const resto = t >= M.bolo2 - 0.1 ? digitar(t, M.bolo2 - 0.05, M.morango2 + 0.35, ': bolo de chocolate com morango 🍓') : '';
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Post t={t} e={e} top={560} legenda={[{txt: NOME}, {txt: resto, marca: !!resto}]} cursor={t >= M.bolo2 - 0.1 && t < M.morango2 + 0.35} />
      {t >= M.bonito - 0.1 && t < M.bolo2 - 0.1 && <Etiqueta t={t} de={M.bonito - 0.05} cor={'#FF7AB6'} tamanho={38} style={centro(1420)}>💖 O NOME BONITO FICA</Etiqueta>}
      {t >= M.morango2 + 0.35 && <Carimbo t={t} de={M.morango2 + 0.35} cor={COR.verde} tamanho={48} rot={-4} style={centro(1420)}>✓ NOME + O QUE É</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: cidade e bairro ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const busca = t >= M.perto - 0.25;
  const e = mola(t, M.segunda + 0.1, 12, 220) * (1 - prog(t, M.perto - 0.3, 0.2));
  const local = t >= M.entrego - 0.1 ? digitar(t, M.entrego - 0.05, M.pampulha + 0.35, ' 📍 Entrego em Belo Horizonte, na Pampulha') : '';
  const b = mola(t, M.perto - 0.25, 12, 220);
  const achou = t >= M.acha2 - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!busca && (
        <>
          <Post t={t} e={e} top={560} legenda={[{txt: 'Sonho da Vovó: '}, {txt: 'bolo de chocolate com morango 🍓', marca: true}, {txt: local, marca: !!local}]} cursor={t >= M.entrego - 0.1 && t < M.pampulha + 0.35} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1420, display: 'flex', justifyContent: 'center', gap: 22}}>
            {[{de: M.cidade, n: '🏙️ cidade'}, {de: M.bairro, n: '🏘️ bairro'}].map((c) => {
              const k = mola(t, c.de - 0.08, 12, 230);
              return k > 0.01 && t < M.entrego - 0.1 ? <div key={c.n} style={{padding: '16px 26px', borderRadius: 22, ...caixa, border: `4px solid ${COR.ciano}`, opacity: k, scale: String(interpolate(k, [0, 1], [1.4, 1])), fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.branco}}>{c.n}</div> : null;
            })}
          </div>
        </>
      )}
      {busca && <Busca t={t} e={b} top={560} texto={digitar(t, M.perto - 0.2, M.acha2 - 0.15, 'bolo pampulha')} cursor={!achou} resultados={achou ? [{n: 'doces.da.ana', s: 'Sonho da Vovó: bolo de chocolate com morango…', acha: true}, {n: 'bolos.bh', s: 'Bolos e doces'}] : []} />}
      {achou && <Carimbo t={t} de={M.acha2} cor={COR.verde} tamanho={56} rot={-4} style={centro(1240)}>✓ TE ACHA</Carimbo>}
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
        {linha(a, COR.amarelo, '✍️', 'PENSAR EM CADA PALAVRA', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post do bolo da semana, com nome, sabor e bairro na legenda. Sexta, 19h.';
const LEGENDA_POST = 'Sonho da Vovó 🍓 bolo de chocolate com morango. Entrego na Pampulha';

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
  {som: 'tecla', em: M.nome0 - 0.1, volume: 0.4},
  {som: 'impacto', em: M.lindo0 - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.ninguem0 - 0.05, volume: 0.45},
  {som: 'pop', em: M.ne0 - 0.08, volume: 0.45},
  // Porquê
  {som: 'pop', em: M.digita1 - 0.05, volume: 0.4},
  {som: 'tecla', em: M.bolo1 - 0.05, volume: 0.45},
  {som: 'pop', em: M.busca1 - 0.05, volume: 0.4},
  {som: 'pop', em: M.perfil - 0.1, volume: 0.4},
  {som: 'pop', em: M.bio - 0.1, volume: 0.4},
  {som: 'pop', em: M.legenda1 - 0.1, volume: 0.4},
  {som: 'tecla', em: M.sonho1 - 0.1, volume: 0.4},
  {som: 'risco', em: M.digita2 - 0.05, volume: 0.45},
  {som: 'impacto', em: M.digita2 - 0.05, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'whoosh_in', em: M.legenda2 - 0.3, volume: 0.4},
  {som: 'pop', em: M.bonito - 0.05, volume: 0.4},
  {som: 'tecla', em: M.bolo2 - 0.05, volume: 0.45},
  {som: 'ding', em: M.morango2 + 0.35, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.cidade - 0.08, volume: 0.4},
  {som: 'pop', em: M.bairro - 0.08, volume: 0.4},
  {som: 'tecla', em: M.entrego - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.perto - 0.5, volume: 0.4},
  {som: 'tecla', em: M.perto - 0.2, volume: 0.4},
  {som: 'ding', em: M.acha2, volume: 0.5},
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

// Abre com o post do "Sonho da Vovó" (fora de cena); a Luísa entra em «e ninguém acha…» e ganha punch-in em «né?».
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.06, 1.12], punch: true},
  {de: M.ne0 - 0.08, modo: 'cheia', escala: [1.2, 1.24], punch: true},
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
    // gancho: o post ocupa a área da legenda; com a Luísa, o rótulo resume e a legenda cairia no queixo
    [M.lindo0 - 0.1, T.meio],
    // porquê/dicas: a busca, o post e os carimbos ocupam a área da legenda; o que é dito está escrito
    [M.busca1 - 0.1, M.primeira - 0.15],
    [M.primeira + 0.6, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'busca,': COR.ciano, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
