import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 053 · Quantos clientes você perdeu só porque não mandou a segunda mensagem, né?
// A pessoa pede o orçamento, você responde e ela some: não desistiu, se distraiu. Dica 1: chama de novo no dia seguinte,
// com algo útil (não "e aí?"). Dica 2: anota numa lista nome, pedido e dia de chamar. Ponte: o Digo Social é um site;
// "Acesse digosocial.com". CTA de seguir. Código-base: 052. Cliente, loja e valores ilustrativos.

const T = TRECHOS;
const voltou = em('voltou');
const M = {
  clientes: em('clientes'),
  perdeu: em('perdeu'),
  so: em('só'),
  segunda0: em('segunda'),
  pediu: em('pediu', T.meio),
  orcamento: em('orçamento'),
  respondeu: em('respondeu'),
  voltou,
  nao2: em('não', voltou),
  distraiu: em('distraiu'),
  filho: em('filho'),
  mensagem1: em('mensagem', T.meio),
  esqueceu: em('esqueceu'),
  primeira: em('primeira'),
  chama: em('chama'),
  seguinte: em('seguinte'),
  ai: em('aí', T.meio),
  util: em('útil'),
  separei: em('separei'),
  perguntou: em('perguntou'),
  segunda: em('segunda', T.meio),
  anota: em('anota'),
  nome: em('nome'),
  pediu2: em('pediu', em('nome')),
  dia2: em('dia', em('nome')),
  ninguem: em('ninguém'),
  pronto: em('pronto'),
  lembra: em('lembra'),
  vende: em('vende'),
  ponte: em('e', em('vende')),
  fazer: em('correr'),
  postar: em('postar'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova'),
  acesse: em('acesse'),
  endereco: em('digosocial'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 049) ----------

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


// ---------- Peças do 053: a conversa do orçamento, os clientes perdidos e a lista ----------

const Balao: React.FC<{e: number; meu?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({e, meu = false, children, style}) => (
  <div style={{display: 'flex', justifyContent: meu ? 'flex-end' : 'flex-start', opacity: e, translate: `${(1 - e) * (meu ? 60 : -60)}px 0px`, ...style}}>
    <div style={{maxWidth: 640, padding: '20px 26px', borderRadius: 28, borderBottomRightRadius: meu ? 8 : 28, borderBottomLeftRadius: meu ? 28 : 8, background: meu ? '#2F7BFF' : '#FFFFFF', color: meu ? '#fff' : '#121735', fontFamily: INTER, fontWeight: 700, fontSize: 38, lineHeight: 1.25, boxShadow: '0 12px 40px rgba(0,0,0,.35)'}}>{children}</div>
  </div>
);

// Tela de conversa (ilustrativa) com o nome da cliente no topo.
const Conversa: React.FC<{e?: number; children: React.ReactNode; top?: number}> = ({e = 1, children, top = 520}) => (
  <div style={{position: 'absolute', left: 90, right: 90, top, padding: '24px 28px 30px', borderRadius: 36, background: 'rgba(8,16,44,.92)', border: '3px solid rgba(255,255,255,.18)', opacity: e, scale: String(0.9 + 0.1 * e)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 18, marginBottom: 20, borderBottom: '2px solid rgba(255,255,255,.12)'}}>
      <div style={{width: 64, height: 64, borderRadius: 99, background: 'linear-gradient(135deg, #FF8A5B, #E0487A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>👩🏽</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 34, color: COR.branco}}>Ana · cliente</div>
    </div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>{children}</div>
  </div>
);

// ---------- Abertura: quantos clientes você perdeu ----------

const A0 = M.so - 0.08;
// o sincronia.md marca 2,04–2,19 s («não») como artificial: a Luísa vai para o card antes do "não".
const A1 = em('não', M.so) - 0.12;

const SegundaMsg: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A1 - 0.1 || t >= T.meio + 0.15) return null;
  const sai = prog(t, T.meio - 0.1, 0.25);
  const e = mola(t, M.segunda0 - 0.05, 10, 230);
  return (
    <div style={{position: 'absolute', left: 64, width: 520, top: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, opacity: 1 - sai}}>
      {e > 0.01 && (
        <>
          <div style={{fontSize: 190, opacity: e, scale: String(interpolate(e, [0, 1], [1.8, 1]))}}>💬</div>
          <div style={{opacity: e, rotate: '-4deg'}}>
            <Pilula cor={COR.amarelo} tamanho={50}>2ª MENSAGEM</Pilula>
          </div>
        </>
      )}
    </div>
  );
};

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const perde = t >= M.perdeu - 0.05;
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 130, right: 130, top: 470, display: 'flex', flexWrap: 'wrap', gap: 26, justifyContent: 'center'}}>
        {['👩🏽', '👨🏻', '👩🏿', '👴🏽', '👩🏼', '👨🏾', '👩🏻', '🧑🏽'].map((emo, i) => {
          const e = mola(t, M.clientes - 0.1 + i * 0.05, 12, 220);
          const x = perde && i % 3 !== 1 ? prog(t, M.perdeu - 0.05 + i * 0.04, 0.2) : 0;
          return (
            <div key={i} style={{position: 'relative', width: 180, height: 180, borderRadius: 40, ...caixa, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110, opacity: e * (1 - 0.55 * x), scale: String(0.7 + 0.3 * e), filter: `grayscale(${x})`}}>
              {emo}
              {x > 0.01 && <div style={{position: 'absolute', right: 6, top: 0, fontSize: 60, color: COR.vermelho, fontFamily: MONT, fontWeight: 900, opacity: x}}>✕</div>}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho (família 4, pergunta), em ciano: sem alerta vermelho.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  return (
    <div style={{position: 'absolute', ...centro(250), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: COR.branco, whiteSpace: 'nowrap'}}>
        🤔 RESPONDE <span style={{color: COR.ciano}}>DE CABEÇA</span>
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📅 DIA SEGUINTE', '📝 LISTA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): pediu o orçamento, você respondeu, ela não voltou ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.nao2 - 0.15);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <Conversa e={mola(t, T.meio, 12, 210)}>
        <Balao e={mola(t, M.pediu - 0.05, 12, 220)}>Quanto fica o bolo de 2 andares? 🎂</Balao>
        <Balao meu e={mola(t, M.respondeu - 0.05, 12, 220)}>Fica R$ 180 😊 <span style={{fontSize: 26, opacity: 0.8}}>✓✓</span></Balao>
      </Conversa>
      <Carimbo t={t} de={M.voltou - 0.05} cor={COR.vermelho} tamanho={54} rot={-5} style={centro(1060)}>🦗 E ELA SUMIU</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): ela não desistiu, se distraiu ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.nao2 - 0.15, M.primeira - 0.15);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.nao2 - 0.1} top={440} tamanho={52}>ELA NÃO DESISTIU.<br /><span style={{color: COR.amarelo}}>SE DISTRAIU 😵‍💫</span></Titulo>
      <Etiqueta t={t} de={M.filho - 0.1} cor={COR.cinza} tamanho={36} style={{left: 100, top: 720, rotate: '-3deg'}}>👶 O filho chamou</Etiqueta>
      <Etiqueta t={t} de={M.mensagem1 - 0.1} cor={COR.cinza} tamanho={36} style={{right: 100, top: 850, rotate: '3deg'}}>📩 A mensagem desceu</Etiqueta>
      <Etiqueta t={t} de={M.esqueceu - 0.1} cor={COR.amarelo} tamanho={40} style={{left: 0, right: 0, top: 990, display: 'flex', justifyContent: 'center'}}>💭 …e esqueceu</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: chama de novo no dia seguinte, com algo útil ----------

const UTIL = 'Separei a foto do bolo de 2 andares que você perguntou 📸';

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const ruim = mola(t, M.ai - 0.15, 12, 220);
  const risco = suave(prog(t, M.ai + 0.25, 0.3));
  const bom = mola(t, M.separei - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Titulo t={t} de={M.chama - 0.1} top={540} tamanho={48}>📅 CHAMA DE NOVO <span style={{color: COR.amarelo}}>NO DIA SEGUINTE</span></Titulo>
      {ruim > 0.01 && (
        <div style={{position: 'absolute', left: 120, top: 700, opacity: ruim * (1 - 0.5 * bom)}}>
          <div style={{position: 'relative', padding: '20px 30px', borderRadius: 28, background: '#2F7BFF', fontFamily: INTER, fontWeight: 700, fontSize: 40, color: '#fff'}}>
            E aí? 👀
            <div style={{position: 'absolute', left: -10, top: '50%', height: 9, width: `${risco * 110}%`, borderRadius: 9, background: COR.vermelho, rotate: '-6deg'}} />
          </div>
        </div>
      )}
      {risco > 0.5 && <div style={{position: 'absolute', left: 420, top: 712, fontFamily: MONT, fontWeight: 900, fontSize: 52, color: COR.vermelho, opacity: risco}}>✕</div>}
      {bom > 0.01 && (
        <div style={{position: 'absolute', left: 120, right: 120, top: 850, opacity: bom, translate: `0px ${(1 - bom) * 60}px`}}>
          <div style={{padding: '22px 28px', borderRadius: 28, borderBottomRightRadius: 8, background: '#2F7BFF', fontFamily: INTER, fontWeight: 700, fontSize: 38, lineHeight: 1.25, color: '#fff', border: `4px solid ${COR.verde}`}}>
            {digitar(t, M.separei - 0.05, M.perguntou + 0.3, UTIL)}{t < M.perguntou + 0.3 && <Cursor t={t} />}
          </div>
        </div>
      )}
      <Etiqueta t={t} de={M.util - 0.1} cor={COR.verde} tamanho={34} style={{right: 110, top: 720, rotate: '3deg'}}>🎁 ALGO ÚTIL</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: anota numa lista ----------

const LINHAS: [string, string, string][] = [['Ana', 'bolo 2 andares', 'sáb'], ['Carla', '50 docinhos', 'seg'], ['Bia', 'torta de limão', 'qua']];

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const tab = mola(t, M.anota - 0.1, 12, 210);
  const cols: [string, number][] = [['👤 NOME', M.nome], ['🛍️ PEDIU', M.pediu2], ['📅 CHAMAR', M.dia2]];
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Titulo t={t} de={M.anota - 0.1} top={540} tamanho={52}>📝 ANOTA <span style={{color: COR.amarelo}}>NUMA LISTA</span></Titulo>
      <div style={{position: 'absolute', left: 80, right: 80, top: 660, padding: 26, borderRadius: 30, background: '#FFFDF5', opacity: tab, scale: String(0.9 + 0.1 * tab), rotate: '-1deg', boxShadow: '0 20px 60px rgba(0,0,0,.45)'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1.6fr 1fr', gap: '14px 10px', fontFamily: INTER, color: '#121735'}}>
          {cols.map(([c, de]) => <div key={c} style={{fontWeight: 900, fontSize: 28, color: '#2F7BFF', opacity: mola(t, de - 0.08, 12, 220)}}>{c}</div>)}
          {LINHAS.map((l, r) => l.map((v, c) => <div key={`${r}${c}`} style={{fontWeight: 700, fontSize: 32, opacity: mola(t, cols[c][1] + r * 0.12, 12, 220), borderTop: '2px solid #E6E1D3', paddingTop: 10}}>{v}</div>))}
        </div>
      </div>
      <Carimbo t={t} de={M.ninguem - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(1130)}>✓ NINGUÉM FICA PRA TRÁS</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Fecho: quem lembra do cliente é quem vende ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const a = mola(t, M.lembra - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(560), opacity: a, scale: String(0.7 + 0.3 * a)}}>
        <div style={{padding: '22px 40px', borderRadius: 30, ...caixa, fontFamily: MONT, fontWeight: 900, fontSize: 64, color: COR.branco}}>🧠 QUEM LEMBRA</div>
      </div>
      <Carimbo t={t} de={M.vende - 0.05} cor={COR.verde} tamanho={64} rot={-5} style={centro(780)}>💰 VENDE</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: editar o vídeo já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '🏃', 'CORRER ATRÁS DE CLIENTE', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o bolo de dois andares na sexta, 19h.';
const LEGENDA_POST = 'Bolo de 2 andares pra sua festa: encomendas abertas 🎂';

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
      <SegundaMsg t={t} />
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Fecho t={t} />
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
  // Abertura: os clientes e os que se perderam
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'pop', em: M.clientes - 0.1, volume: 0.45},
  {som: 'risco', em: M.perdeu - 0.05, volume: 0.45},
  {som: 'impacto', em: M.perdeu + 0.1, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.pediu - 0.05, volume: 0.4},
  {som: 'pop', em: M.respondeu - 0.05, volume: 0.4},
  {som: 'impacto', em: M.voltou - 0.05, volume: 0.55},
  {som: 'swoosh', em: M.nao2 - 0.3, volume: 0.35},
  {som: 'pop', em: M.filho - 0.1, volume: 0.4},
  {som: 'pop', em: M.mensagem1 - 0.1, volume: 0.4},
  {som: 'ding', em: M.esqueceu - 0.1, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.chama - 0.1, volume: 0.4},
  {som: 'pop', em: M.ai - 0.15, volume: 0.4},
  {som: 'risco', em: M.ai + 0.25, volume: 0.5},
  {som: 'pop', em: M.util - 0.1, volume: 0.4},
  {som: 'tecla', em: M.separei, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.anota - 0.1, volume: 0.4},
  {som: 'tecla', em: M.nome, volume: 0.35},
  {som: 'tecla', em: M.pediu2, volume: 0.35},
  {som: 'tecla', em: M.dia2, volume: 0.35},
  {som: 'ding', em: M.ninguem - 0.05, volume: 0.5},
  // Fecho
  {som: 'swoosh', em: M.pronto - 0.15, volume: 0.4},
  {som: 'pop', em: M.lembra - 0.1, volume: 0.4},
  {som: 'impacto', em: M.vende - 0.05, volume: 0.55},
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
    // Abre com os clientes que somem (fora de cena); a Luísa pergunta em tela cheia, com punch-in, e vai para o card no "não".
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.12, 1.18], punch: true},
    {de: A1, modo: 'card'},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'né?': COR.amarelo, 'voltou.': COR.vermelho, 'distraiu.': COR.amarelo, 'esqueceu.': COR.amarelo, 'seguinte.': COR.verde, 'aí.': COR.vermelho, 'útil,': COR.verde, 'lista': COR.amarelo, 'trás.': COR.verde, 'vende.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
