import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 066 · Mesma foto, mesmo bolo. Só uma legenda vende.
// A legenda que só descreve ("Bolo de chocolate 🍫") repete o que a foto já mostra; a que vende conta o que a foto
// não mostra (serve 10, recheio, encomenda até quinta). Quem fica com dúvida nem sempre pergunta: passa.
// Dica 1: escreve tamanho, sabor e pra quantas pessoas. Dica 2: responde a dúvida antes (entrega, prazo) na legenda.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 065. Bolo, loja e textos ilustrativos.

const T = TRECHOS;
const passa = em('passa');
const primeira = em('primeira', passa);
const segunda = em('segunda', T.meio - 0.01);
const encomendar = em('encomendar');
const legenda2 = em('legenda', encomendar);
const ponte = em('e', legenda2);
const M = {
  mesma: em('mesma'),
  foto0: em('foto'),
  mesmo: em('mesmo'),
  bolo0: em('bolo'),
  so0: em('só'),
  legenda0: em('legenda'),
  vende: em('vende'),
  diz: em('diz'),
  chocolate: em('chocolate'),
  emoji: em('emoji'),
  isso: em('isso'),
  mostra1: em('mostra', T.meio),
  outra: em('outra'),
  nao1: em('não', em('outra')),
  serve: em('serve'),
  dez: em('dez'),
  recheio: em('recheio'),
  encomenda: em('encomenda'),
  quinta: em('quinta'),
  quem: em('quem'),
  duvida1: em('dúvida'),
  pergunta: em('pergunta'),
  passa,
  primeira,
  escreve1: em('escreve', primeira),
  tamanho: em('tamanho'),
  sabor: em('sabor'),
  quantas: em('quantas'),
  pessoas2: em('pessoas', em('quantas') - 0.01),
  segunda,
  responde: em('responde'),
  duvidaAntes: em('dúvida', segunda),
  antes: em('antes'),
  chegar: em('chegar'),
  entrega: em('entrega'),
  encomendar,
  ja: em('já', encomendar),
  legenda2,
  ponte,
  fazer: em('escrever', ponte),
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

// ---------- Peças do 066 (ilustrativas) ----------

// Post com foto (bolo) e legenda embaixo.
const Post: React.FC<{e: number; children?: React.ReactNode; apagado?: number; borda?: string; style?: React.CSSProperties}> = ({e, children, apagado = 0, borda = 'rgba(255,255,255,.25)', style}) => (
  <div style={{width: 450, borderRadius: 28, overflow: 'hidden', background: '#fff', border: `5px solid ${borda}`, opacity: e * (1 - 0.55 * apagado), scale: String(0.75 + 0.25 * e), filter: `grayscale(${apagado})`, boxShadow: '0 24px 60px rgba(0,0,0,.5)', ...style}}>
    <div style={{height: 300, background: 'linear-gradient(160deg, #6B3A2A, #2A140C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 170}}>🎂</div>
    <div style={{padding: '18px 22px', minHeight: 210, fontFamily: INTER, fontWeight: 600, fontSize: 30, lineHeight: 1.35, color: '#111'}}>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 24, color: '#666', marginBottom: 6}}>sua.loja</div>
      {children}
    </div>
  </div>
);

const Linha: React.FC<{t: number; de: number; children: React.ReactNode}> = ({t, de, children}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 230);
  if (e <= 0.01) return null;
  return <div style={{opacity: e, translate: `${(1 - e) * 40}px 0px`}}>{children}</div>;
};

// ---------- Abertura: mesma foto, mesmo bolo (família 7, contraste) ----------

// A0 = quando a Luísa entra em tela cheia (definido pelo sincronia.md).
const A0 = M.so0;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const a = mola(t, 0.05, 12, 220);
  const b = mola(t, M.foto0 - 0.05, 12, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Etiqueta t={t} de={0.02} cor={'#FFD84D'} tamanho={40} style={centro(300)}>📸 MESMA FOTO</Etiqueta>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 40}}>
        <Post e={a} style={{width: 440, rotate: '-3deg'}}><div style={{color: '#bbb'}}>legenda A…</div></Post>
        <Post e={b} style={{width: 440, rotate: '3deg'}}><div style={{color: '#bbb'}}>legenda B…</div></Post>
      </div>
      <Carimbo t={t} de={M.bolo0 - 0.05} cor={COR.ciano} tamanho={50} rot={-4} style={centro(1090)}>🎂 = MESMO BOLO</Carimbo>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        ✍️ SÓ A LEGENDA MUDOU
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📝 O QUE A FOTO NÃO MOSTRA', '💬 RESPONDE ANTES'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: legenda que descreve × legenda que conta ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.quem - 0.15;
  const a = mola(t, T.meio + 0.05, 12, 220);
  const b = mola(t, M.outra - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', gap: 30, alignItems: 'flex-start'}}>
            <Post e={a} apagado={t >= M.outra ? 0.6 : 0} borda={COR.vermelho}>
              {digitar(t, M.diz, M.emoji + 0.1, 'Bolo de chocolate 🍫')}
              {t >= M.diz && t < M.emoji + 0.1 && <Cursor t={t} />}
            </Post>
            {b > 0.01 && (
              <Post e={b} borda={COR.verde}>
                <Linha t={t} de={M.dez - 0.1}>👥 Serve 10 pessoas</Linha>
                <Linha t={t} de={M.recheio - 0.1}>🍫 Recheio de brigadeiro</Linha>
                <Linha t={t} de={M.encomenda - 0.1}>📅 Encomenda até quinta</Linha>
              </Post>
            )}
          </div>
          <Carimbo t={t} de={M.isso - 0.05} cor={COR.vermelho} tamanho={40} rot={-6} style={{left: 60, top: 390}}>👀 A FOTO JÁ MOSTRA</Carimbo>
          <Etiqueta t={t} de={M.nao1 - 0.1} cor={COR.verde} tamanho={34} style={centro(1080)}>✨ o que a foto não mostra</Etiqueta>
        </>
      )}
      {fB && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30}}>
            <Post e={1} borda={COR.vermelho} style={{width: 360, rotate: `${-4 - 30 * suave(prog(t, M.passa, 0.4))}deg`, translate: `${-700 * suave(prog(t, M.passa, 0.4))}px 0px`}}>Bolo de chocolate 🍫</Post>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: mola(t, M.quem - 0.1, 12, 220)}}>
              <div style={{padding: '18px 24px', borderRadius: 30, background: '#fff', fontFamily: INTER, fontWeight: 700, fontSize: 32, color: COR.marinho, opacity: mola(t, M.duvida1 - 0.1, 12, 220)}}>serve quantas? 🤔</div>
              <div style={{fontSize: 200, marginTop: 10}}>👩🏽</div>
            </div>
          </div>
          <Etiqueta t={t} de={M.pergunta - 0.1} cor={COR.vermelho} tamanho={36} style={centro(1060)}>💬 nem sempre pergunta</Etiqueta>
          <Carimbo t={t} de={M.passa - 0.05} cor={COR.vermelho} tamanho={60} rot={-6} style={centro(1150)}>👆 PASSOU ✕</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: escreve o que a foto não mostra ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const caixaE = mola(t, M.escreve1 - 0.1, 12, 220);
  const itens: [number, string][] = [[M.tamanho, '📏 tamanho'], [M.sabor, '🍫 sabor'], [M.quantas, '👥 pra quantas pessoas']];
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 570, padding: 30, ...caixa, border: `4px solid ${COR.ciano}`, opacity: caixaE, translate: `0px ${(1 - caixaE) * 60}px`}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.ciano, letterSpacing: 2}}>✍️ LEGENDA</div>
        <div style={{marginTop: 12, fontFamily: INTER, fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: COR.branco, minHeight: 160}}>
          {digitar(t, M.tamanho - 0.05, M.pessoas2 + 0.3, 'Bolo de 20 cm, chocolate com brigadeiro. Serve 10 pessoas 🎂')}
          {t < M.pessoas2 + 0.3 && <Cursor t={t} />}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
        {itens.map(([de, txt]) => (
          <Etiqueta key={txt} t={t} de={de - 0.1} cor={COR.verde} tamanho={38} style={{position: 'relative'}}>{txt} ✓</Etiqueta>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: responde a dúvida antes de ela chegar ----------

const Pergunta: React.FC<{t: number; de: number; riscar: number; children: React.ReactNode}> = ({t, de, riscar, children}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 230);
  const r = suave(prog(t, riscar, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{alignSelf: 'flex-start', position: 'relative', padding: '20px 30px', borderRadius: '30px 30px 30px 8px', background: '#2A3550', fontFamily: INTER, fontWeight: 700, fontSize: 40, color: COR.branco, opacity: e * (1 - 0.5 * r), scale: String(0.7 + 0.3 * e)}}>
      {children}
      <div style={{position: 'absolute', left: 20, top: '50%', height: 6, width: `${r * 88}%`, background: COR.verde, borderRadius: 4}} />
    </div>
  );
};

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const resp = mola(t, M.ja - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Etiqueta t={t} de={M.duvidaAntes - 0.1} cor={'#FFD84D'} tamanho={34} style={centro(560)}>⏱️ antes da pergunta chegar</Etiqueta>
      <div style={{position: 'absolute', left: 90, right: 90, top: 660, display: 'flex', flexDirection: 'column', gap: 20}}>
        <Pergunta t={t} de={M.entrega - 0.1} riscar={M.legenda2}>💬 Tem entrega?</Pergunta>
        <Pergunta t={t} de={M.encomendar - 0.25} riscar={M.legenda2 + 0.1}>💬 Até quando dá pra encomendar?</Pergunta>
      </div>
      {resp > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 940, padding: 28, ...caixa, border: `4px solid ${COR.verde}`, opacity: resp, translate: `0px ${(1 - resp) * 80}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.verde, letterSpacing: 2}}>✍️ JÁ NA LEGENDA</div>
          <div style={{marginTop: 12, fontFamily: INTER, fontWeight: 700, fontSize: 36, lineHeight: 1.4, color: COR.branco}}>
            <div>🛵 Entregamos no bairro</div>
            <div>📅 Encomendas até quinta</div>
          </div>
        </div>
      )}
      <Carimbo t={t} de={M.legenda2 + 0.1} cor={COR.verde} tamanho={44} rot={-5} style={centro(1240)}>✅ RESPONDIDO ANTES</Carimbo>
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
        {linha(a, COR.amarelo, '✍️', 'ESCREVER LEGENDA', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Bolo de chocolate com tamanho e prazo. Sexta, 19h.';
const LEGENDA_POST = 'Bolo de 20 cm, serve 10 🍫 Encomendas até quinta!';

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
  {som: 'pop', em: 0.05, volume: 0.45},
  {som: 'pop', em: M.foto0 - 0.05, volume: 0.45},
  {som: 'impacto', em: M.bolo0 - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'tecla', em: M.diz, volume: 0.35},
  {som: 'impacto', em: M.isso - 0.05, volume: 0.5},
  {som: 'whoosh_in', em: M.outra - 0.1, volume: 0.4},
  {som: 'pop', em: M.nao1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.dez - 0.1, volume: 0.4},
  {som: 'pop', em: M.recheio - 0.1, volume: 0.4},
  {som: 'pop', em: M.encomenda - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.quem - 0.15, volume: 0.4},
  {som: 'pop', em: M.duvida1 - 0.1, volume: 0.4},
  {som: 'risco', em: M.pergunta - 0.1, volume: 0.35},
  {som: 'whoosh_out', em: M.passa - 0.1, volume: 0.45},
  {som: 'impacto', em: M.passa - 0.05, volume: 0.55},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'whoosh_in', em: M.escreve1 - 0.1, volume: 0.4},
  {som: 'tecla', em: M.tamanho, volume: 0.35},
  {som: 'ding', em: M.tamanho - 0.1, volume: 0.35},
  {som: 'ding', em: M.sabor - 0.1, volume: 0.35},
  {som: 'ding', em: M.quantas - 0.1, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.duvidaAntes - 0.1, volume: 0.4},
  {som: 'pop', em: M.entrega - 0.1, volume: 0.45},
  {som: 'pop', em: M.encomendar - 0.25, volume: 0.45},
  {som: 'whoosh_in', em: M.ja - 0.1, volume: 0.4},
  {som: 'risco', em: M.legenda2, volume: 0.4},
  {som: 'impacto', em: M.legenda2 + 0.1, volume: 0.5},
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
    // Abre com as duas fotos iguais (fora de cena); a Luísa entra com punch-in (A0, ver sincronia.md).
    // No CTA, o clipe aprovado do 015 (momentos artificiais fora da janela em tela cheia).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // no punch-in do gancho a legenda cairia na boca; o rótulo do topo resume a frase
    [A0 - 0.05, T.meio],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'vende.': COR.verde, 'passa.': COR.vermelho, 'legenda.': '#FFD84D', 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
