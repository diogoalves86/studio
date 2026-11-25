import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 093 · Mesmo bolo de Natal, mesmo preço. Uma loja lotou a agenda, e a outra ficou esperando pedido.
// Porquê: sem data limite, a cliente pensa "depois eu vejo" e compra em outro lugar.
// Dica 1: posta hoje a data limite ("Encomendas de Natal até o dia 20"). Dica 2: diz quantas encomendas ainda cabem e atualiza nos Stories.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 092. Telas recriadas (ilustrativas).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const corre = em('corre');
const ponte = em('e', corre);
const M = {
  natal0: em('natal'),
  mesmo2: em('mesmo', em('natal')),
  preco: em('preço'),
  uma: em('uma'),
  lotou: em('lotou'),
  agenda0: em('agenda'),
  outra: em('outra'),
  esperando: em('esperando'),
  pedido0: em('pedido'),
  post1: em('post', T.meio - 0.01),
  avisa: em('avisa'),
  quando: em('quando'),
  sem: em('sem'),
  pensa: em('pensa'),
  depois: em('depois'),
  compra: em('compra'),
  lugar: em('lugar'),
  primeira,
  posta: em('posta'),
  limite: em('limite'),
  encomendas1: em('encomendas', primeira),
  vinte: em('20'),
  escrito: em('escrito'),
  decide: em('decide'),
  segunda,
  quantas: em('quantas'),
  cabem: em('cabem'),
  atualiza: em('atualiza'),
  stories: em('stories'),
  restam: em('restam'),
  oito: em('oito'),
  numero: em('número'),
  cai: em('cai'),
  duvida: em('dúvida'),
  corre,
  ponte,
  fazer: em('fim', ponte),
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

// ---------- Peças do 093 (Instagram recriado; ilustrativo) ----------

type Trecho = {txt: string; marca?: boolean};
const Post: React.FC<{t: number; e: number; top?: number; legenda: Trecho[]; cursor?: boolean; foto?: number}> = ({t, e, top = 470, legenda, cursor, foto = 330}) => (
  <div style={{position: 'absolute', left: 130, right: 130, top, borderRadius: 34, background: '#fff', overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px'}}>
      <div style={{width: 60, height: 60, borderRadius: 99, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32}}>🧁</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111'}}>doces.da.ana</div>
    </div>
    <div style={{height: foto, background: 'linear-gradient(160deg, #1E6B47 0%, #0F3D2A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: foto * 0.5}}>🎄<span style={{fontSize: foto * 0.42}}>🎂</span></div>
    <div style={{padding: '20px 24px 26px', fontFamily: INTER, fontWeight: 600, fontSize: 33, lineHeight: 1.35, color: '#111', minHeight: 100}}>
      <b>doces.da.ana</b>{' '}
      {legenda.map((p, i) => <span key={i} style={p.marca ? {background: 'rgba(62,198,255,.35)', borderRadius: 8, padding: '0 4px', fontWeight: 800} : {}}>{p.txt}</span>)}
      {cursor && <Cursor t={t} />}
    </div>
  </div>
);

// Cartão de uma loja na abertura (contraste: mesmo bolo, mesmo preço, resultado oposto).
const Loja: React.FC<{t: number; e: number; x: number; nome: string; preco: number; resultado: number; bom: boolean}> = ({t, e, x, nome, preco, resultado, bom}) => {
  const cor = bom ? COR.verde : COR.vermelho;
  return (
    <div style={{position: 'absolute', left: x, top: 520, width: 430, borderRadius: 30, background: '#fff', overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 90}px`, boxShadow: resultado > 0 ? `0 0 50px ${cor}88` : '0 30px 80px rgba(0,0,0,.5)', border: `6px solid ${resultado > 0 ? cor : '#fff'}`}}>
      <div style={{padding: '16px 20px', fontFamily: INTER, fontWeight: 800, fontSize: 28, color: '#111'}}>{nome}</div>
      <div style={{height: 300, background: 'linear-gradient(160deg, #1E6B47 0%, #0F3D2A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 150}}>🎂</div>
      <div style={{padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 26, color: '#333'}}>Bolo de Natal</div>
        <div style={{padding: '6px 14px', borderRadius: 12, background: COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.marinho, opacity: preco, scale: String(interpolate(preco, [0, 1], [1.6, 1]))}}>R$ 120</div>
      </div>
      {resultado > 0 && (
        <div style={{padding: '14px 0', textAlign: 'center', background: cor, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: bom ? COR.marinho : '#fff', opacity: resultado}}>
          {bom ? '📅 AGENDA LOTADA' : `⏳ 0 PEDIDOS${Math.round(t * 2) % 2 ? '' : ' '}`}
        </div>
      )}
    </div>
  );
};

// ---------- Abertura: mesmo bolo, mesmo preço ----------

// O clipe A disse "loja muito antiga" no lugar de "loja lotou a agenda", e «Uma»/«e» saíram artificiais:
// motion até depois de «e»; a Luísa entra em «a outra ficou esperando pedido» (boca confere).
const A0 = M.outra - 0.12;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e1 = mola(t, 0.02, 12, 220);
  const e2 = mola(t, 0.15, 12, 220);
  const preco = mola(t, M.preco - 0.08, 10, 240);
  const igual = mola(t, M.mesmo2 - 0.08, 10, 240);
  const lotou = mola(t, M.lotou - 0.08, 10, 240);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 20, opacity: e1}}>
        <Pilula cor={COR.ciano} tamanho={44}>🎄 MESMO BOLO</Pilula>
        {igual > 0.01 && <div style={{opacity: igual, scale: String(interpolate(igual, [0, 1], [1.6, 1]))}}><Pilula cor={COR.amarelo} tamanho={44}>💰 MESMO PREÇO</Pilula></div>}
      </div>
      <Loja t={t} e={e1} x={60} nome="loja 1" preco={preco} resultado={lotou} bom />
      <Loja t={t} e={e2} x={590} nome="loja 2" preco={preco} resultado={0} bom={false} />
      {lotou > 0.01 && <Carimbo t={t} de={M.agenda0 - 0.05} cor={COR.verde} tamanho={46} rot={-5} style={centro(1260)}>📅 LOJA 1 LOTOU</Carimbo>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala: o resultado de cada loja.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  const ruim = t >= M.esperando - 0.08;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: ruim ? '3deg' : '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: ruim ? COR.vermelho : COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: ruim ? '#fff' : COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>{ruim ? '⏳ LOJA 2: ESPERANDO PEDIDO' : '🤔 E A LOJA 2?'}</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📅 DATA LIMITE', '🔢 QUANTAS AINDA CABEM'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: sem data, "depois eu vejo" ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const e = mola(t, M.post1 - 0.1, 12, 220) * (1 - prog(t, M.pensa - 0.2, 0.25));
  const pens = mola(t, M.pensa - 0.1, 12, 220);
  const riscado = interpolate(t, [M.compra - 0.05, M.compra + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      {t < M.pensa && <Post t={t} e={e} top={470} foto={300} legenda={[{txt: 'Encomendas de Natal abertas! 🎄 '}, {txt: t >= M.quando - 0.1 ? '(até quando?)' : '', marca: true}]} />}
      {t >= M.avisa - 0.1 && t < M.sem - 0.1 && <Etiqueta t={t} de={M.avisa - 0.05} cor={COR.ciano} tamanho={40} style={centro(300)}>📅 ATÉ QUANDO DÁ?</Etiqueta>}
      {t >= M.sem - 0.1 && t < M.pensa && <Carimbo t={t} de={M.sem - 0.05} cor={COR.vermelho} tamanho={60} rot={-6} style={centro(760)}>SEM DATA ✕</Carimbo>}
      {pens > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, opacity: pens}}>
          <div style={{fontSize: 170, scale: String(interpolate(pens, [0, 1], [0.6, 1]))}}>🤷🏽‍♀️</div>
          <div style={{position: 'relative', padding: '30px 46px', borderRadius: 60, background: '#fff', fontFamily: MONT, fontWeight: 900, fontSize: 62, color: COR.marinho, opacity: mola(t, M.depois - 0.1, 11, 230), scale: String(interpolate(mola(t, M.depois - 0.1, 11, 230), [0, 1], [0.7, 1]))}}>
            💭 “depois eu vejo…”
            {riscado > 0 && <div style={{position: 'absolute', left: 40, top: '50%', height: 8, width: `${riscado * 88}%`, background: COR.vermelho, borderRadius: 4}} />}
          </div>
        </div>
      )}
      {t >= M.compra - 0.05 && <Carimbo t={t} de={M.compra - 0.05} cor={COR.vermelho} tamanho={50} rot={-4} style={centro(1000)}>🛒 COMPROU EM OUTRO LUGAR</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: a data limite ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const e = mola(t, M.posta - 0.1, 12, 220);
  const texto = t >= M.encomendas1 - 0.1 ? digitar(t, M.encomendas1 - 0.05, M.vinte + 0.35, 'Encomendas de Natal até o dia 20 🎄') : '';
  const cal = mola(t, M.vinte - 0.05, 9, 250);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Post t={t} e={e} top={560} foto={260} legenda={[{txt: texto, marca: t >= M.vinte + 0.35}]} cursor={t >= M.encomendas1 - 0.1 && t < M.vinte + 0.35} />
      {t >= M.limite - 0.1 && t < M.vinte - 0.1 && <Etiqueta t={t} de={M.limite - 0.05} cor={COR.amarelo} tamanho={40} style={centro(1240)}>📅 A DATA LIMITE, HOJE</Etiqueta>}
      {cal > 0.01 && t < M.decide - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1170, display: 'flex', justifyContent: 'center', opacity: cal, scale: String(interpolate(cal, [0, 1], [1.8, 1])), rotate: `${-4 + (1 - cal) * 10}deg`}}>
          <div style={{width: 230, borderRadius: 26, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(0,0,0,.5)', textAlign: 'center'}}>
            <div style={{padding: '10px 0', background: COR.vermelho, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: '#fff'}}>DEZ</div>
            <div style={{padding: '6px 0 12px', fontFamily: MONT, fontWeight: 900, fontSize: 110, color: COR.marinho, lineHeight: 1}}>20</div>
          </div>
        </div>
      )}
      {t >= M.decide - 0.1 && <Carimbo t={t} de={M.decide - 0.05} cor={COR.verde} tamanho={56} rot={-4} style={centro(1240)}>✓ DECIDE AGORA</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: quantas ainda cabem, atualizado nos Stories ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const e = mola(t, M.quantas - 0.1, 12, 220);
  const story = mola(t, M.stories - 0.15, 12, 220);
  // número real da agenda: 8 e depois cai (só ilustrativo).
  const n = t < M.cai - 0.05 ? 8 : t < M.cai + 0.35 ? 6 : t < M.duvida ? 4 : 3;
  const num = t >= M.restam - 0.1;
  const pulo = mola(t, n === 8 ? M.oito - 0.05 : M.cai - 0.05, 9, 260);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {t < M.stories - 0.15 && (
        <div style={{position: 'absolute', left: 110, right: 110, top: 640, display: 'flex', flexDirection: 'column', gap: 26, opacity: e}}>
          <div style={{padding: '30px 34px', borderRadius: 30, ...caixa, border: `4px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.branco, textAlign: 'center'}}>🔢 QUANTAS AINDA CABEM?</div>
          {t >= M.cabem - 0.1 && <div style={{padding: '20px 30px', borderRadius: 24, ...caixa, fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.cinza, textAlign: 'center', opacity: mola(t, M.cabem - 0.1, 12, 220)}}>a conta de verdade da sua agenda</div>}
        </div>
      )}
      {story > 0.01 && (
        <div style={{position: 'absolute', left: 270, width: 540, top: 560, height: 790, borderRadius: 40, overflow: 'hidden', background: 'linear-gradient(170deg, #0F3D2A 0%, #1E6B47 55%, #C8102E 100%)', opacity: story, scale: String(interpolate(story, [0, 1], [0.85, 1])), boxShadow: '0 30px 80px rgba(0,0,0,.55)', border: '4px solid rgba(255,255,255,.85)'}}>
          <div style={{display: 'flex', gap: 6, padding: '18px 18px 0'}}>{[0, 1, 2].map((i) => <div key={i} style={{flex: 1, height: 6, borderRadius: 3, background: i === 0 ? '#fff' : 'rgba(255,255,255,.4)'}} />)}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px'}}>
            <div style={{width: 46, height: 46, borderRadius: 99, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24}}>🧁</div>
            <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#fff'}}>doces.da.ana</div>
          </div>
          <div style={{textAlign: 'center', fontSize: 120, marginTop: 20}}>🎄</div>
          <div style={{textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 44, color: '#fff', marginTop: 10}}>ENCOMENDAS DE NATAL</div>
          {num && (
            <div style={{margin: '36px auto 0', width: 400, padding: '20px 0 26px', borderRadius: 30, background: '#fff', textAlign: 'center'}}>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.vermelho}}>RESTAM</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 170, lineHeight: 1, color: COR.marinho, scale: String(interpolate(pulo, [0, 1], [1.5, 1]))}}>{n}</div>
            </div>
          )}
        </div>
      )}
      {t >= M.atualiza - 0.1 && t < M.restam - 0.1 && <Etiqueta t={t} de={M.atualiza - 0.05} cor={COR.ciano} tamanho={38} style={centro(1410)}>📲 ATUALIZA NOS STORIES</Etiqueta>}
      {t >= M.numero - 0.1 && t < M.corre - 0.1 && <Etiqueta t={t} de={M.numero - 0.05} cor={COR.amarelo} tamanho={40} style={centro(1410)}>📉 O NÚMERO CAI…</Etiqueta>}
      {t >= M.corre - 0.1 && <Carimbo t={t} de={M.corre - 0.05} cor={COR.verde} tamanho={44} rot={-4} style={centro(1410)}>🏃🏽‍♀️ QUEM TAVA EM DÚVIDA CORRE</Carimbo>}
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
        {linha(a, COR.amarelo, '🎄', 'O FIM DE ANO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post das encomendas de Natal, com a data limite na legenda. Hoje, 19h.';
const LEGENDA_POST = 'Encomendas de Natal até o dia 20 🎄 Garante o seu!';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🎄</div>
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
  {som: 'pop', em: M.mesmo2 - 0.08, volume: 0.45},
  {som: 'impacto', em: M.preco - 0.08, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'ding', em: M.lotou - 0.08, volume: 0.45},
  {som: 'impacto', em: M.agenda0 - 0.05, volume: 0.45},
  {som: 'pop', em: A0, volume: 0.4},
  {som: 'impacto', em: M.esperando - 0.08, volume: 0.45},
  // Porquê
  {som: 'whoosh_in', em: M.post1 - 0.35, volume: 0.4},
  {som: 'pop', em: M.avisa - 0.05, volume: 0.4},
  {som: 'impacto', em: M.sem - 0.05, volume: 0.5},
  {som: 'pop', em: M.depois - 0.1, volume: 0.45},
  {som: 'risco', em: M.compra - 0.05, volume: 0.45},
  {som: 'impacto', em: M.compra - 0.05, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'whoosh_in', em: M.posta - 0.35, volume: 0.4},
  {som: 'pop', em: M.limite - 0.05, volume: 0.4},
  {som: 'tecla', em: M.encomendas1 - 0.05, volume: 0.45},
  {som: 'impacto', em: M.vinte - 0.05, volume: 0.45},
  {som: 'ding', em: M.decide - 0.05, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.quantas - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.stories - 0.4, volume: 0.4},
  {som: 'pop', em: M.atualiza - 0.05, volume: 0.4},
  {som: 'impacto', em: M.oito - 0.05, volume: 0.45},
  {som: 'tique', em: M.cai - 0.05, volume: 0.5},
  {som: 'tique', em: M.cai + 0.35, volume: 0.5},
  {som: 'tique', em: M.duvida, volume: 0.5},
  {som: 'ding', em: M.corre - 0.05, volume: 0.5},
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

// Abre com as duas lojas (fora de cena); a Luísa entra em «Uma loja lotou…» e ganha punch-in em «esperando».
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.06, 1.12], punch: true},
  {de: M.esperando - 0.08, modo: 'cheia', escala: [1.2, 1.24], punch: true},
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
    // abertura: as lojas e as pílulas ocupam a área da legenda; com a Luísa, o rótulo resume
    [0.3, T.meio],
    // porquê/dicas: post, balão e carimbos ocupam a área da legenda; o que é dito está escrito
    [M.sem - 0.1, M.primeira - 0.15],
    [M.primeira + 0.6, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'data': COR.ciano, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
