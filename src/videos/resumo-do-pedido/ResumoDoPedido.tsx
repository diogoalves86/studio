import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 080 · Duas encomendas iguais. Uma virou elogio. A outra, briga na entrega.
// A diferença: na segunda, tudo foi combinado no meio da conversa, e cada uma lembra de um sabor.
// Dica 1: resumo do pedido numa mensagem só (sabor, tamanho, dia, hora, valor, entrega ou retirada) + "Tá tudo certo?".
// Dica 2: sinal pra reservar a data (sem prejuízo se ela desistir). Ponte: "Acesse digosocial.com". CTA de seguir. Base: 079.

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const prejuizo = em('prejuízo');
const ponte = em('e', prejuizo);
const M = {
  encomendas: em('encomendas'),
  iguais: em('iguais'),
  elogio: em('elogio'),
  briga: em('briga'),
  a1: em('a', T.a),
  na: em('na', em('briga')),
  ficou: em('ficou'),
  combinado: em('combinado'),
  conversa: em('conversa'),
  lembra: em('lembra'),
  sabor0: em('sabor', T.meio),
  outro: em('outro'),
  primeira,
  resumo: em('resumo'),
  mensagem: em('mensagem'),
  sabor1: em('sabor', primeira),
  tamanho: em('tamanho'),
  dia: em('dia', primeira),
  hora: em('hora', primeira),
  valor: em('valor'),
  retirada: em('retirada'),
  termina: em('termina'),
  certo: em('certo'),
  segunda,
  sinal: em('sinal'),
  data: em('data'),
  desistir: em('desistir'),
  prejuizo,
  ponte,
  fazer: em('combinar', ponte),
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

// ---------- Peças do 080 (pedidos e conversa do direct recriados; ilustrativos) ----------

const Pedido: React.FC<{e: number; left: number; n: number; selo?: React.ReactNode}> = ({e, left, n, selo}) => (
  <div style={{position: 'absolute', left, top: 520, width: 420, padding: 28, borderRadius: 30, background: '#fff', opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: '#7B3FF2'}}>🧾 ENCOMENDA {n}</div>
    <div style={{marginTop: 18, height: 220, borderRadius: 20, background: 'linear-gradient(160deg, #FFE1EC, #FFD3A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130}}>🎂</div>
    <div style={{marginTop: 18, fontFamily: INTER, fontWeight: 700, fontSize: 28, lineHeight: 1.45, color: '#222'}}>Bolo de ninho<br />20 fatias · sábado</div>
    {selo}
  </div>
);

// Balão de conversa: `eu` à direita (azul), cliente à esquerda (cinza).
const Balao: React.FC<{e: number; eu?: boolean; children: React.ReactNode; cor?: string}> = ({e, eu = false, children, cor}) => (
  <div style={{display: 'flex', justifyContent: eu ? 'flex-end' : 'flex-start', opacity: e, translate: `${(1 - e) * (eu ? 60 : -60)}px 0px`}}>
    <div style={{maxWidth: 560, padding: '18px 24px', borderRadius: 28, background: cor ?? (eu ? '#3F6BFF' : '#2C3142'), fontFamily: INTER, fontWeight: 600, fontSize: 32, lineHeight: 1.3, color: '#fff'}}>{children}</div>
  </div>
);

const Direct: React.FC<{e: number; top?: number; altura?: number; children: React.ReactNode}> = ({e, top = 470, altura = 820, children}) => (
  <div style={{position: 'absolute', left: 130, top, width: 820, height: altura, borderRadius: 44, background: '#0E1220', border: '8px solid #1b2340', overflow: 'hidden', opacity: e, scale: String(0.88 + 0.12 * e), boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '20px 26px', borderBottom: '2px solid #22283a'}}>
      <div style={{width: 56, height: 56, borderRadius: 99, background: 'linear-gradient(135deg, #FFB347, #FF6F61)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>👩🏽</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#fff'}}>Cliente · direct</div>
    </div>
    <div style={{position: 'absolute', left: 26, right: 26, bottom: 26, display: 'flex', flexDirection: 'column', gap: 14}}>{children}</div>
  </div>
);

// ---------- Abertura: duas encomendas iguais (família 7, contraste) ----------

const A0 = M.a1; // a Luísa entra em «A outra» (o clipe tem momentos artificiais em «Uma virou elogio»)

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}>
        {t < M.elogio - 0.1 ? <Etiqueta t={t} de={M.iguais - 0.05} cor={COR.ciano} tamanho={40} style={{position: 'relative'}}>🟰 IGUAIS</Etiqueta> : <Etiqueta t={t} de={M.elogio - 0.1} cor={COR.verde} tamanho={40} style={{position: 'relative'}}>⭐ UMA VIROU ELOGIO</Etiqueta>}
      </div>
      <Pedido e={mola(t, 0.03, 12, 220)} left={80} n={1} selo={t >= M.elogio - 0.1 ? <div style={{marginTop: 16, padding: '12px 16px', borderRadius: 16, background: COR.verde, fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.marinho, textAlign: 'center', opacity: mola(t, M.elogio - 0.1, 10, 230)}}>⭐⭐⭐⭐⭐ ELOGIO</div> : undefined} />
      <div style={{opacity: t >= M.elogio - 0.1 ? 0.45 : 1}}>
        <Pedido e={mola(t, M.encomendas - 0.1, 12, 220)} left={580} n={2} selo={t >= M.elogio - 0.1 ? <div style={{marginTop: 16, padding: '12px 16px', borderRadius: 16, background: 'rgba(0,0,0,.08)', fontFamily: MONT, fontWeight: 900, fontSize: 28, color: '#555', textAlign: 'center'}}>❔ E ESSA?</div> : undefined} />
      </div>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= M.na) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, M.na - 0.2, 0.15));
  if (e <= 0.01) return null;
  const briga = t >= M.briga - 0.1;
  const elogio = false;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: briga ? COR.vermelho : elogio ? COR.verde : '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: briga ? COR.branco : '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {briga ? '😡 A OUTRA: BRIGA…' : '🧾 E A OUTRA…'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📋 RESUMO NUMA MENSAGEM', '🔒 SINAL PRA RESERVAR'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// «na entrega»: motion em tela cheia (o clipe acelera a boca nesse trecho).
const Entrega: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.na - 0.1 || t >= T.meio + 0.3) return null;
  const e = mola(t, M.na - 0.08, 12, 230);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #3A1220 0%, #0A0510 75%)', opacity: Math.min(1, e * 2) * (1 - prog(t, T.meio - 0.1, 0.25))}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 40, fontSize: 200, scale: String(0.8 + 0.2 * e)}}>
        <div>📦</div><div style={{rotate: `${Math.sin(t * 30) * 4}deg`}}>😡</div>
      </div>
      <Carimbo t={t} de={M.na - 0.05} cor={COR.vermelho} tamanho={60} rot={-6} style={centro(960)}>🚚 BRIGA NA ENTREGA</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- O porquê: tudo combinado no meio da conversa; cada uma lembra de um sabor ----------

const BAGUNCA: [boolean, string][] = [
  [false, 'quero de ninho 😍'],
  [true, 'faço sim!'],
  [false, 'ah, e se for morango?'],
  [false, 'kkkk vou ver'],
  [true, 'sábado então?'],
  [false, 'ou domingo 🤔'],
];

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const lembra = t >= M.lembra - 0.1;
  const n = Math.round(interpolate(t, [M.ficou - 0.1, M.conversa + 0.3], [1, BAGUNCA.length], clamp));
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.combinado - 0.05} cor={COR.amarelo} tamanho={34} style={{position: 'relative'}}>💬 COMBINADO NO MEIO DA CONVERSA</Etiqueta>
      </div>
      {!lembra ? (
        <Direct e={mola(t, T.meio + 0.05, 12, 220)}>
          {BAGUNCA.slice(0, n).map(([eu, txt], i) => <Balao key={i} e={1} eu={eu}>{txt}</Balao>)}
        </Direct>
      ) : (
        <div style={{position: 'absolute', left: 90, right: 90, top: 520, display: 'flex', gap: 30}}>
          {[{q: '👩🏽 A CLIENTE', s: '🍓 morango', de: M.sabor0, cor: '#FF5E7E'}, {q: '🙋🏾‍♀️ VOCÊ', s: '🥛 ninho', de: M.outro, cor: COR.ciano}].map((c, i) => {
            const e = mola(t, c.de - 0.1, 12, 220);
            return (
              <div key={i} style={{flex: 1, padding: 30, borderRadius: 32, ...caixa, border: `4px solid ${c.cor}`, opacity: e, translate: `0px ${(1 - e) * 60}px`, textAlign: 'center'}}>
                <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.branco}}>{c.q}</div>
                <div style={{marginTop: 20, fontSize: 30, fontFamily: INTER, fontWeight: 700, color: COR.cinza}}>lembra de…</div>
                <div style={{marginTop: 20, padding: '20px 10px', borderRadius: 24, background: 'rgba(255,255,255,.08)', fontFamily: MONT, fontWeight: 900, fontSize: 46, color: c.cor}}>{c.s}</div>
              </div>
            );
          })}
        </div>
      )}
      {lembra && t >= M.outro - 0.05 && <Carimbo t={t} de={M.outro} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1060)}>😬 E AGORA?</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: resumo do pedido numa mensagem só ----------

const ITENS: {k: keyof typeof M; txt: string}[] = [
  {k: 'sabor1', txt: '🍰 Sabor: ninho com morango'},
  {k: 'tamanho', txt: '📏 Tamanho: 20 fatias'},
  {k: 'dia', txt: '📅 Dia: sábado'},
  {k: 'hora', txt: '⏰ Hora: 15h'},
  {k: 'valor', txt: '💰 Valor: R$ 120'},
  {k: 'retirada', txt: '🛍️ Retirada no ateliê'},
];

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const resumo = mola(t, M.resumo - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Direct e={mola(t, M.primeira + 0.05, 12, 220)} top={540} altura={880}>
        {resumo > 0.01 && (
          <Balao e={resumo} eu>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, marginBottom: 10}}>📋 RESUMO DO PEDIDO</div>
            {ITENS.map((it) => (
              <div key={it.k} style={{fontSize: 30, opacity: t >= (M[it.k] as number) - 0.1 ? 1 : 0, height: t >= (M[it.k] as number) - 0.1 ? undefined : 0, overflow: 'hidden'}}>{it.txt}</div>
            ))}
            {t >= M.termina - 0.1 && <div style={{marginTop: 10, fontFamily: MONT, fontWeight: 900, fontSize: 32}}>Tá tudo certo? 😊</div>}
          </Balao>
        )}
        {t >= M.certo + 0.3 && <Balao e={mola(t, M.certo + 0.3, 12, 220)}>Tudo certo! ✅</Balao>}
      </Direct>
      {t >= M.mensagem - 0.1 && t < M.sabor1 - 0.1 && <Carimbo t={t} de={M.mensagem - 0.05} cor={COR.ciano} tamanho={44} rot={-4} style={centro(1450)}>1️⃣ MENSAGEM SÓ</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: sinal pra reservar a data ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const reservado = t >= M.data - 0.1;
  const desistiu = t >= M.desistir - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 170, right: 170, top: 560, padding: 30, borderRadius: 34, ...caixa, opacity: mola(t, M.segunda + 0.05, 12, 220)}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.ciano}}>📅 NOVEMBRO</div>
        <div style={{marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10}}>
          {Array.from({length: 14}, (_, i) => {
            const sab = i === 12;
            return (
              <div key={i} style={{aspectRatio: '1', borderRadius: 12, background: sab && reservado ? COR.verde : sab ? 'rgba(255,216,77,.35)' : 'rgba(255,255,255,.08)', border: sab ? `3px solid ${reservado ? COR.verde : COR.amarelo}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 24, color: sab && reservado ? COR.marinho : '#fff'}}>
                {sab && reservado ? '🔒' : i + 16}
              </div>
            );
          })}
        </div>
        {t >= M.sinal - 0.1 && (
          <div style={{marginTop: 22, padding: '16px 20px', borderRadius: 20, background: '#3F6BFF', fontFamily: INTER, fontWeight: 700, fontSize: 30, color: '#fff', opacity: mola(t, M.sinal - 0.1, 12, 220)}}>💸 Sinal de R$ 60 no Pix pra reservar o sábado</div>
        )}
      </div>
      {reservado && !desistiu && <Carimbo t={t} de={M.data - 0.05} cor={COR.verde} tamanho={48} rot={-4} style={centro(1200)}>🔒 DATA RESERVADA</Carimbo>}
      {desistiu && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1180, display: 'flex', justifyContent: 'center', gap: 16}}>
          <Etiqueta t={t} de={M.desistir - 0.05} cor={COR.vermelho} tamanho={32} style={{position: 'relative'}}>❌ SE ELA DESISTIR</Etiqueta>
        </div>
      )}
      {t >= M.prejuizo - 0.1 && <Carimbo t={t} de={M.prejuizo - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(1300)}>✅ SEM PREJUÍZO</Carimbo>}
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
        {linha(a, COR.amarelo, '🤝', 'COMBINAR PEDIDO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels mostrando como você confirma cada encomenda. Terça, 19h.';
const LEGENDA_POST = 'Seu pedido do jeitinho que você pediu 🎂';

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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 terça, 19h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ terça, 19h' : 'Aprovar'}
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
      <Entrega t={t} />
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
  {som: 'pop', em: M.encomendas - 0.1, volume: 0.45},
  {som: 'pop', em: M.iguais - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.4},
  {som: 'ding', em: M.elogio - 0.1, volume: 0.4},
  {som: 'impacto', em: M.briga - 0.1, volume: 0.45},
  {som: 'impacto', em: M.na - 0.05, volume: 0.5},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.combinado - 0.05, volume: 0.4},
  {som: 'tecla', em: M.ficou, volume: 0.35},
  {som: 'tecla', em: M.conversa, volume: 0.35},
  {som: 'whoosh_in', em: M.lembra - 0.2, volume: 0.4},
  {som: 'pop', em: M.sabor0 - 0.1, volume: 0.4},
  {som: 'pop', em: M.outro - 0.1, volume: 0.4},
  {som: 'impacto', em: M.outro, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.resumo - 0.1, volume: 0.45},
  {som: 'tecla', em: M.sabor1 - 0.1, volume: 0.4},
  {som: 'tecla', em: M.tamanho - 0.1, volume: 0.4},
  {som: 'tecla', em: M.dia - 0.1, volume: 0.4},
  {som: 'tecla', em: M.hora - 0.1, volume: 0.4},
  {som: 'tecla', em: M.valor - 0.1, volume: 0.4},
  {som: 'tecla', em: M.retirada - 0.1, volume: 0.4},
  {som: 'pop', em: M.termina - 0.1, volume: 0.4},
  {som: 'ding', em: M.certo + 0.3, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.sinal - 0.1, volume: 0.45},
  {som: 'toque', em: M.data - 0.1, volume: 0.5},
  {som: 'impacto', em: M.data - 0.05, volume: 0.4},
  {som: 'pop', em: M.desistir - 0.05, volume: 0.4},
  {som: 'ding', em: M.prejuizo - 0.05, volume: 0.5},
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

// Abre com as duas encomendas (fora de cena); a Luísa entra em «Uma» com punch-in.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
  {de: M.na - 0.08, modo: 'fora'},
  {de: T.b, modo: 'fora'},
  {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
  {de: B2, modo: 'fora'},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: ESTADOS,
  semLegenda: [
    // abertura: as etiquetas "ENCOMENDA 1 / 2 · IGUAIS" já escrevem a fala
    [0, A0 - 0.05],
    // no gancho, o rótulo do topo resume a frase e a legenda cairia na boca
    [A0 - 0.05, T.meio],
    // «Uma virou elogio» já está escrito na etiqueta
    // a conversa e os cartões ocupam a área da legenda
    [M.ficou - 0.1, M.primeira - 0.15],
    // dicas: o direct, o calendário e as etiquetas ocupam a área da legenda; o que é dito está escrito
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'elogio.': COR.verde, 'briga': COR.vermelho, 'outro.': COR.vermelho, 'prejuízo.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
