import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 076 · O cliente pede pra amanhã, você diz que não dá, e ele some, né?
// Só dizer "não" encerra a conversa, e o cliente procura outra loja que diga sim.
// Dica 1: troca o não por uma data ("Pra amanhã não consigo, mas no sábado eu faço. Quer que eu já reserve?").
// Dica 2: oferece o que já tem pronto ("O bolo não dá tempo, mas tenho brigadeiro pronto pra amanhã.").
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 075. Direct recriado (ilustrativo).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const ponte = em('e', em('volta'));
const M = {
  pede: em('pede'),
  amanha0: em('amanhã'),
  voce0: em('você'),
  diz0: em('diz'),
  da0: em('dá'),
  some: em('some'),
  ne: em('né'),
  nao1: em('não', T.meio),
  conversa: em('conversa'),
  acaba: em('acaba'),
  cliente1: em('cliente', T.meio),
  onde: em('onde'),
  procurar: em('procurar'),
  outra: em('outra'),
  sim: em('sim'),
  primeira,
  troca: em('troca'),
  data: em('data'),
  tipo: em('tipo'),
  consigo: em('consigo'),
  sabado: em('sábado'),
  quer: em('quer'),
  reserve: em('reserve'),
  segunda,
  oferece: em('oferece'),
  pronto1: em('pronto', segunda),
  bolo2: em('bolo', segunda),
  tenho: em('tenho'),
  brigadeiro: em('brigadeiro'),
  amanha2: em('amanhã', em('brigadeiro')),
  sai: em('sai'),
  alguma: em('alguma'),
  volta: em('volta'),
  ponte,
  fazer: em('responder', ponte),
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

// ---------- Peças do 076 (direct recriado, ilustrativo) ----------

type Msg = {de: 'cliente' | 'loja'; texto: string; em: number; ate?: number; digitado?: boolean};

// Balão de conversa. Mensagem da loja pode ser "digitada" de `em` até `ate`.
const Balao: React.FC<{t: number; m: Msg}> = ({t, m}) => {
  const mola = useMola();
  const e = mola(t, m.em, 12, 230);
  if (e <= 0.01) return null;
  const loja = m.de === 'loja';
  const texto = m.digitado && m.ate ? digitar(t, m.em, m.ate, m.texto) : m.texto;
  return (
    <div style={{display: 'flex', justifyContent: loja ? 'flex-end' : 'flex-start', opacity: e, translate: `${(1 - e) * (loja ? 60 : -60)}px 0px`, scale: String(0.9 + 0.1 * e)}}>
      <div style={{maxWidth: 560, padding: '18px 24px', borderRadius: 30, borderBottomRightRadius: loja ? 8 : 30, borderBottomLeftRadius: loja ? 30 : 8, background: loja ? 'linear-gradient(135deg, #7B3FF2, #2F7BFF)' : '#262B3D', fontFamily: INTER, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: '#fff'}}>
        {texto}
        {m.digitado && m.ate && t < m.ate && <Cursor t={t} />}
      </div>
    </div>
  );
};

// Tela do direct com o cliente. `sumiu` apaga o cliente (status "visto" e avatar cinza).
const Direct: React.FC<{t: number; e: number; msgs: Msg[]; top?: number; sumiu?: number; altura?: number}> = ({t, e, msgs, top = 470, sumiu = 0, altura = 820}) => (
  <div style={{position: 'absolute', left: 90, top, width: 900, height: altura, borderRadius: 50, background: '#0E1220', border: '8px solid #1b2340', overflow: 'hidden', opacity: e, scale: String(0.85 + 0.15 * e), translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 28px', borderBottom: '2px solid rgba(255,255,255,.08)'}}>
      <div style={{width: 74, height: 74, borderRadius: 99, background: 'linear-gradient(135deg, #FFB347, #FF6F61)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, filter: `grayscale(${sumiu}) brightness(${1 - 0.4 * sumiu})`}}>👩🏻</div>
      <div>
        <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 32, color: '#fff'}}>marina.costa</div>
        <div style={{fontFamily: INTER, fontWeight: 500, fontSize: 24, color: sumiu > 0.5 ? COR.vermelho : COR.verde}}>{sumiu > 0.5 ? 'Visto · saiu da conversa' : 'Online'}</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 28, right: 28, bottom: 30, display: 'flex', flexDirection: 'column', gap: 18}}>
      {msgs.map((m, i) => <Balao key={i} t={t} m={m} />)}
    </div>
  </div>
);

// ---------- Abertura: a conversa que morre (família 4, pergunta) ----------

const A0 = M.voce0;
// Corte para o direct na resposta "Não dá." (de «não» a «e ele»), antes do «some, né?» com a Luísa.
const I0 = em('não') - 0.05;
const I1 = M.some - 0.15;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Etiqueta t={t} de={M.amanha0 - 0.1} cor={COR.amarelo} tamanho={40} style={centro(300)}>⏰ PRA AMANHÃ?</Etiqueta>
      <Direct t={t} e={mola(t, 0.03, 12, 220)} msgs={[{de: 'cliente', texto: 'Oi! Faz um bolo de chocolate pra amanhã? 🎂', em: M.pede - 0.05}]} altura={600} top={520} />
    </AbsoluteFill>
  );
};

const Insercao: React.FC<{t: number}> = ({t}) => {
  if (t < I0 - 0.05 || t >= I1 + 0.3) return null;
  const e = prog(t, I0 - 0.05, 0.12) * (1 - prog(t, I1 - 0.02, 0.25));
  return (
    <AbsoluteFill style={{opacity: e, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Direct t={t} e={1} altura={600} top={520} msgs={[{de: 'cliente', texto: 'Oi! Faz um bolo de chocolate pra amanhã? 🎂', em: -1}, {de: 'loja', texto: 'Não dá.', em: I0}]} />
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2 || (t >= I0 && t < I1)) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  const sumiu = t >= I1;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: sumiu ? COR.vermelho : '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: sumiu ? COR.branco : '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {sumiu ? '👻 E O CLIENTE SOME' : '🙅🏾‍♀️ "NÃO DÁ"'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📅 TROCA POR DATA', '🍫 O QUE TEM PRONTO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: a conversa acaba e o cliente vai pra outra loja ----------

const PEDIDO: Msg = {de: 'cliente', texto: 'Oi! Faz um bolo de chocolate pra amanhã? 🎂', em: -1};

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const vai = t >= M.onde - 0.1;
  const outra = mola(t, M.outra - 0.1, 11, 220);
  return (
    <AbsoluteFill style={st}>
      {!vai ? (
        <>
          <Direct t={t} e={mola(t, T.meio + 0.05, 12, 220)} top={470} altura={640} sumiu={interpolate(t, [M.acaba, M.acaba + 0.3], [0, 1], clamp)} msgs={[PEDIDO, {de: 'loja', texto: 'Não dá.', em: -1}]} />
          <Carimbo t={t} de={M.acaba - 0.05} cor={COR.vermelho} tamanho={52} rot={-5} style={centro(1150)}>🔚 A CONVERSA ACABA</Carimbo>
        </>
      ) : (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', opacity: mola(t, M.onde - 0.1, 12, 220)}}>
            <div style={{fontSize: 150}}>🚶🏻‍♀️</div>
          </div>
          <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', gap: 30}}>
            <div style={{flex: 1, padding: 28, borderRadius: 32, ...caixa, border: `4px solid ${COR.vermelho}`, textAlign: 'center', opacity: 0.55}}>
              <div style={{fontSize: 80}}>🎂</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco, marginTop: 8}}>sua loja</div>
              <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 30, color: COR.vermelho, marginTop: 8}}>"Não dá."</div>
            </div>
            <div style={{flex: 1, padding: 28, borderRadius: 32, ...caixa, border: `4px solid ${COR.verde}`, textAlign: 'center', opacity: outra, scale: String(0.7 + 0.3 * outra), translate: `${(1 - outra) * 120}px 0px`}}>
              <div style={{fontSize: 80}}>🧁</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco, marginTop: 8}}>outra loja</div>
              <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 30, color: COR.verde, marginTop: 8, opacity: t >= M.sim - 0.05 ? 1 : 0}}>"Faço, sim!"</div>
            </div>
          </div>
          <Carimbo t={t} de={M.outra + 0.35} cor={COR.vermelho} tamanho={50} rot={-4} style={centro(1060)}>💸 VENDA PERDIDA</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: troca o não por uma data ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const risco = interpolate(t, [M.data - 0.1, M.data + 0.2], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center', opacity: mola(t, M.troca - 0.1, 11, 220)}}>
        <div style={{position: 'relative', padding: '10px 22px', borderRadius: 16, border: `4px solid ${COR.vermelho}`, fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.vermelho}}>
          NÃO
          <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 7, background: COR.vermelho, transformOrigin: '0 50%', scale: `${risco} 1`, rotate: '-8deg'}} />
        </div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco, opacity: risco}}>→</div>
        <div style={{padding: '10px 22px', borderRadius: 16, border: `4px solid ${COR.verde}`, background: 'rgba(46,229,157,.12)', fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.verde, opacity: risco, scale: String(0.6 + 0.4 * risco)}}>📅 UMA DATA</div>
      </div>
      <Direct t={t} e={mola(t, M.primeira + 0.05, 12, 220)} top={650} altura={760} msgs={[
        PEDIDO,
        {de: 'loja', texto: 'Pra amanhã não consigo, mas no sábado eu faço. Quer que eu já reserve? 📅', em: M.tipo, ate: M.reserve + 0.2, digitado: true},
        {de: 'cliente', texto: 'Quero! Reserva pra mim 🙌', em: M.reserve + 0.45},
      ]} />
    </AbsoluteFill>
  );
};

// ---------- Dica 2: oferece o que já tem pronto ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const volta = t >= M.volta - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.pronto1 - 0.1} cor={COR.amarelo} tamanho={34} style={{position: 'relative'}}>🍫 o que já está pronto</Etiqueta>
      </div>
      <Direct t={t} e={mola(t, M.segunda + 0.05, 12, 220)} top={650} altura={760} msgs={[
        PEDIDO,
        {de: 'loja', texto: 'O bolo não dá tempo, mas tenho brigadeiro pronto pra amanhã 🍫', em: M.bolo2 - 0.05, ate: M.amanha2 + 0.3, digitado: true},
        {de: 'cliente', texto: 'Oba! Separa 20 pra mim 😋', em: M.alguma - 0.1},
        ...(volta ? [{de: 'cliente' as const, texto: 'E o bolo eu encomendo pro sábado 🎂', em: M.volta}] : []),
      ]} />
      {volta && <Carimbo t={t} de={M.volta + 0.1} cor={COR.verde} tamanho={50} rot={-4} style={centro(1440)}>🔁 VOLTA PRO BOLO</Carimbo>}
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
        {linha(a, COR.amarelo, '💬', 'RESPONDER CLIENTE', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels "Pronta-entrega da semana": brigadeiro e bolo no pote. Sexta, 19h.';
const LEGENDA_POST = 'Pronta-entrega da semana: brigadeiro e bolo no pote 🍫';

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
  {som: 'whoosh_in', em: 0.03, volume: 0.35},
  {som: 'pop', em: M.pede - 0.05, volume: 0.45},
  {som: 'tique', em: M.amanha0 - 0.1, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.4},
  {som: 'pop', em: I0, volume: 0.45},
  {som: 'whoosh_out', em: I1 - 0.2, volume: 0.4},
  {som: 'impacto', em: I1, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'impacto', em: M.acaba - 0.05, volume: 0.5},
  {som: 'whoosh_in', em: M.onde - 0.2, volume: 0.4},
  {som: 'pop', em: M.outra - 0.1, volume: 0.45},
  {som: 'impacto', em: M.outra + 0.35, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'risco', em: M.data - 0.1, volume: 0.45},
  {som: 'pop', em: M.data + 0.1, volume: 0.4},
  {som: 'tecla', em: M.tipo, volume: 0.35},
  {som: 'tecla', em: M.consigo, volume: 0.35},
  {som: 'tecla', em: M.sabado, volume: 0.35},
  {som: 'tecla', em: M.quer, volume: 0.35},
  {som: 'ding', em: M.reserve + 0.45, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.pronto1 - 0.1, volume: 0.45},
  {som: 'tecla', em: M.bolo2, volume: 0.35},
  {som: 'tecla', em: M.tenho, volume: 0.35},
  {som: 'tecla', em: M.brigadeiro, volume: 0.35},
  {som: 'ding', em: M.alguma - 0.1, volume: 0.5},
  {som: 'pop', em: M.volta, volume: 0.45},
  {som: 'impacto', em: M.volta + 0.1, volume: 0.45},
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
    // Abre com o pedido no direct (fora de cena); a Luísa entra em «você»; corte para a resposta "Não dá.";
    // ela volta com punch-in em «some, né?».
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
    // no gancho, o rótulo do topo resume a frase e a legenda cairia na boca
    [A0 - 0.05, T.meio],
    // o carimbo da conversa e a comparação das lojas ocupam a área da legenda
    [M.acaba - 0.1, M.primeira - 0.15],
    // dicas: a conversa ocupa a área da legenda; a frase pronta está escrita no balão
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'não,': COR.vermelho, 'ali.': COR.vermelho, 'sim.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
