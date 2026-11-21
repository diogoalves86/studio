import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 082 · Black Friday chegando. E você vai postar só a porcentagem do desconto, né?
// Porquê: só o número não vende; quem vê "20% off" não sabe o que entrou, quanto custava nem até quando vale.
// Dica 1: avisa antes (hoje, preço normal; "sexta, dia 27, ele vai sair por tanto").
// Dica 2: no dia, preço de antes e de agora lado a lado + prazo (até domingo ou enquanto tiver estoque).
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 081. Preços e produto na tela são ilustrativos.

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const estoque = em('estoque');
const ponte = em('e', estoque);
const M = {
  black: em('black'),
  chegando: em('chegando'),
  voce0: em('você'),
  so0: em('só'),
  porcentagem: em('porcentagem'),
  desconto: em('desconto'),
  ne: em('né'),
  numero: em('número'),
  vende: em('vende'),
  vinte: em('20'),
  entrou: em('entrou'),
  custava: em('custava'),
  quando: em('quando'),
  atras: em('atrás'),
  primeira,
  avisa: em('avisa'),
  antes1: em('antes', primeira),
  posta: em('posta'),
  normal: em('normal'),
  sexta: em('sexta'),
  vinteesete: em('27'),
  tanto: em('tanto'),
  segunda,
  mostra: em('mostra'),
  antes2: em('antes', segunda),
  agora: em('agora'),
  lado: em('lado', segunda),
  prazo: em('prazo'),
  domingo: em('domingo'),
  estoque,
  ponte,
  fazer: em('fazer', ponte),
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

// ---------- Peças do 082 (posts recriados; produto e preços ilustrativos) ----------

// Post genérico de Black Friday: fundo preto, só a porcentagem.
const PostGenerico: React.FC<{e: number; top?: number}> = ({e, top = 520}) => (
  <div style={{position: 'absolute', left: 290, top, width: 500, height: 500, borderRadius: 30, background: '#0B0B0B', border: '4px solid #333', opacity: e, scale: String(0.85 + 0.15 * e), boxShadow: '0 30px 80px rgba(0,0,0,.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: '#fff', letterSpacing: 2}}>BLACK FRIDAY</div>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 140, color: '#FFD84D', lineHeight: 1}}>20%</div>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 60, color: '#fff'}}>OFF</div>
  </div>
);

// Post com o produto (bolo de pote) e um rodapé de preço.
const PostProduto: React.FC<{e: number; left?: number; top?: number; children?: React.ReactNode}> = ({e, left = 240, top = 560, children}) => (
  <div style={{position: 'absolute', left, top, width: 600, padding: 26, borderRadius: 30, background: '#fff', opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{height: 300, borderRadius: 20, background: 'linear-gradient(160deg, #FFE1EC, #FFD3A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 150}}>🍰</div>
    <div style={{marginTop: 16, fontFamily: MONT, fontWeight: 900, fontSize: 38, color: '#222'}}>Bolo de pote · ninho</div>
    {children}
  </div>
);

// ---------- Abertura: Black Friday chegando (calendário) ----------

const A0 = M.voce0; // a Luísa entra em «E você…» (ajustado depois da sincronia)

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const cal = mola(t, 0.03, 12, 220);
  const titulo = mola(t, M.black, 10, 230);
  const marca = mola(t, M.chegando - 0.05, 10, 240);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #1A1A1A 0%, #000 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 110, color: '#fff', letterSpacing: 4, opacity: titulo, scale: String(interpolate(titulo, [0, 1], [1.6, 1]))}}>BLACK FRIDAY</div>
      <div style={{position: 'absolute', left: 190, right: 190, top: 520, padding: 30, borderRadius: 34, background: '#141414', border: '3px solid #333', opacity: cal, translate: `0px ${(1 - cal) * 60}px`}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: '#FFD84D'}}>📅 NOVEMBRO</div>
        <div style={{marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10}}>
          {Array.from({length: 14}, (_, i) => {
            const dia = i + 16;
            const bf = dia === 27;
            return (
              <div key={i} style={{aspectRatio: '1', borderRadius: 12, background: bf ? `rgba(255,216,77,${0.25 + 0.75 * marca})` : 'rgba(255,255,255,.08)', border: bf ? '3px solid #FFD84D' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 26, color: bf && marca > 0.5 ? '#000' : '#fff', scale: String(bf ? 1 + 0.2 * marca : 1)}}>
                {dia}
              </div>
            );
          })}
        </div>
      </div>
      {t >= M.chegando - 0.05 && <Carimbo t={t} de={M.chegando - 0.05} cor={COR.amarelo} tamanho={54} rot={-6} style={centro(1080)}>⏳ SEXTA, 27/11</Carimbo>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.2, 0.15));
  if (e <= 0.01) return null;
  const pct = t >= M.ne - 0.15;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: pct ? '#0B0B0B' : '#FFFFFF', border: pct ? '4px solid #FFD84D' : 'none', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: pct ? '#FFD84D' : '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {pct ? '“20% OFF” E SÓ? 🤔' : '📣 SEU POST DE BLACK…'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📣 AVISA ANTES', '🏷️ DE → POR + PRAZO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// «só a porcentagem do desconto»: motion em tela cheia (boca acelerada no clipe).
const SoODesconto: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  const de = M.so0 + 0.2;
  if (t < de - 0.05 || t >= M.ne) return null;
  const e = mola(t, de, 12, 230);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #1A1A1A 0%, #000 75%)', opacity: Math.min(1, e * 2) * (1 - prog(t, M.ne - 0.15, 0.15))}}>
      <PostGenerico e={e} top={560} />
      {t >= M.desconto - 0.1 && <Carimbo t={t} de={M.desconto - 0.05} cor={COR.amarelo} tamanho={56} rot={-6} style={centro(1150)}>SÓ O DESCONTO? 🤔</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- O porquê: só o número não vende ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const duvidas: [number, string][] = [[M.entrou, '❓ O que entrou?'], [M.custava, '❓ Quanto custava?'], [M.quando, '❓ Até quando vale?']];
  const sobe = interpolate(t, [M.vinte - 0.2, M.vinte + 0.3], [0, 1], {...clamp});
  return (
    <AbsoluteFill style={st}>
      <div style={{translate: `0px ${-150 * sobe}px`, scale: String(1 - 0.25 * sobe)}}>
        <PostGenerico e={mola(t, T.meio + 0.05, 12, 220)} />
      </div>
      {t >= M.vende - 0.05 && t < M.vinte - 0.2 && <Carimbo t={t} de={M.vende - 0.05} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(1100)}>✕ NÃO VENDE</Carimbo>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
        {duvidas.map(([de, txt]) => {
          const e = mola(t, de - 0.12, 12, 230);
          return <div key={txt} style={{padding: '18px 30px', borderRadius: 26, ...caixa, border: `4px solid ${COR.amarelo}`, opacity: e, translate: `${(1 - e) * -100}px 0px`, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco}}>{txt}</div>;
        })}
      </div>
      {t >= M.atras - 0.1 && <Carimbo t={t} de={M.atras - 0.05} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1260)}>🤨 FICA COM UM PÉ ATRÁS</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: avisa antes ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const post = mola(t, M.posta - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {t >= M.avisa - 0.1 && t < M.posta - 0.1 && <Carimbo t={t} de={M.avisa - 0.05} cor={COR.amarelo} tamanho={64} rot={-5} style={centro(800)}>📣 AVISA ANTES</Carimbo>}
      {post > 0.01 && (
        <PostProduto e={post} top={540}>
          <div style={{marginTop: 12, fontFamily: INTER, fontWeight: 800, fontSize: 34, color: '#333', opacity: t >= M.normal - 0.1 ? 1 : 0}}>Hoje: R$ 15</div>
          {t >= M.sexta - 0.1 && (
            <div style={{marginTop: 14, padding: '16px 20px', borderRadius: 18, background: '#0B0B0B', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: '#FFD84D', opacity: mola(t, M.sexta - 0.1, 12, 220)}}>
              🖤 Sexta, 27/11{t >= M.tanto - 0.15 ? ': sai por R$ 12' : ''}
            </div>
          )}
        </PostProduto>
      )}
      {t >= M.vinteesete - 0.05 && <div style={{position: 'absolute', left: 0, right: 0, top: 1290, display: 'flex', justifyContent: 'center'}}><Etiqueta t={t} de={M.vinteesete - 0.05} cor={COR.ciano} tamanho={38} style={{position: 'relative'}}>⏳ faltam 6 dias</Etiqueta></div>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: de → por, lado a lado, e o prazo ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const post = mola(t, M.mostra - 0.1, 12, 220);
  const de = mola(t, M.antes2 - 0.1, 12, 230);
  const por = mola(t, M.agora - 0.1, 12, 230);
  const estoqueN = Math.round(interpolate(t, [M.estoque - 0.1, M.estoque + 0.6], [20, 12], {...clamp}));
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {post > 0.01 && (
        <PostProduto e={post} top={540}>
          <div style={{marginTop: 14, display: 'flex', gap: 16}}>
            <div style={{flex: 1, padding: '14px 10px', borderRadius: 18, background: '#F1F1F1', textAlign: 'center', opacity: de}}>
              <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 24, color: '#777'}}>ANTES</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: '#999', textDecoration: 'line-through', textDecorationColor: COR.vermelho, textDecorationThickness: 5}}>R$ 15</div>
            </div>
            <div style={{flex: 1, padding: '14px 10px', borderRadius: 18, background: '#0B0B0B', textAlign: 'center', opacity: por, scale: String(0.8 + 0.2 * por)}}>
              <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 24, color: '#FFD84D'}}>AGORA</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: '#FFD84D'}}>R$ 12</div>
            </div>
          </div>
        </PostProduto>
      )}
      {t >= M.lado - 0.1 && t < M.prazo - 0.1 && <Carimbo t={t} de={M.lado - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(1290)}>↔️ LADO A LADO</Carimbo>}
      {t >= M.prazo - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1270, display: 'flex', justifyContent: 'center', gap: 16}}>
          {t >= M.domingo - 0.1 && <Etiqueta t={t} de={M.domingo - 0.1} cor={COR.amarelo} tamanho={32} style={{position: 'relative'}}>⏰ Até domingo, 29/11</Etiqueta>}
          {t >= M.estoque - 0.15 && <Etiqueta t={t} de={M.estoque - 0.15} cor={COR.vermelho} tamanho={32} style={{position: 'relative'}}>📦 restam {estoqueN}</Etiqueta>}
        </div>
      )}
      {t >= M.prazo - 0.1 && t < M.domingo - 0.1 && <Carimbo t={t} de={M.prazo - 0.05} cor={COR.amarelo} tamanho={46} rot={-4} style={centro(1290)}>⏰ E O PRAZO</Carimbo>}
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
        {linha(a, COR.amarelo, '🏷️', 'FAZER PROMOÇÃO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Aviso da Black Friday: o que entra e o preço. Hoje, 19h.';
const LEGENDA_POST = 'Sexta, 27/11, esse aqui sai por R$ 12 🖤';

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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 hoje, 19h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ hoje, 19h' : 'Aprovar'}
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
      <SoODesconto t={t} />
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
  {som: 'whoosh_in', em: 0.03, volume: 0.35},
  {som: 'impacto', em: M.black, volume: 0.5},
  {som: 'ding', em: M.chegando - 0.05, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.porcentagem - 0.1, volume: 0.45},
  {som: 'impacto', em: M.desconto - 0.05, volume: 0.45},
  // Porquê
  {som: 'pop', em: T.meio + 0.05, volume: 0.4},
  {som: 'impacto', em: M.vende - 0.05, volume: 0.5},
  {som: 'pop', em: M.entrou - 0.12, volume: 0.4},
  {som: 'pop', em: M.custava - 0.12, volume: 0.4},
  {som: 'pop', em: M.quando - 0.12, volume: 0.4},
  {som: 'impacto', em: M.atras - 0.05, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'impacto', em: M.avisa - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.posta - 0.3, volume: 0.4},
  {som: 'tecla', em: M.normal - 0.1, volume: 0.4},
  {som: 'pop', em: M.sexta - 0.1, volume: 0.45},
  {som: 'tique', em: M.vinteesete - 0.05, volume: 0.5},
  {som: 'ding', em: M.tanto - 0.15, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'whoosh_in', em: M.mostra - 0.3, volume: 0.4},
  {som: 'risco', em: M.antes2 - 0.1, volume: 0.45},
  {som: 'pop', em: M.agora - 0.1, volume: 0.45},
  {som: 'impacto', em: M.lado - 0.05, volume: 0.4},
  {som: 'tique', em: M.prazo - 0.05, volume: 0.5},
  {som: 'pop', em: M.domingo - 0.1, volume: 0.4},
  {som: 'pop', em: M.estoque - 0.15, volume: 0.4},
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

// Abre com o calendário (fora de cena); a Luísa entra na pergunta com punch-in.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
  // «só a porcentagem do desconto» sai acelerado no clipe → o post "20% OFF" em tela cheia
  {de: M.so0 + 0.22, modo: 'fora'},
  {de: M.ne - 0.12, modo: 'cheia', escala: [1.2, 1.24], punch: true},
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
    // abertura: "BLACK FRIDAY" e o carimbo da data já escrevem a fala
    [0, A0 - 0.05],
    // gancho com a Luísa em tela cheia: o rótulo do topo resume a pergunta e a legenda cairia no queixo
    [A0 - 0.05, T.meio],
    // porquê: o post e as dúvidas ocupam a área da legenda
    [M.vinte + 0.2, M.primeira - 0.15],
    // dicas: os posts e as etiquetas ocupam a área da legenda; o que é dito está escrito
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'vende.': COR.vermelho, 'atrás.': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
