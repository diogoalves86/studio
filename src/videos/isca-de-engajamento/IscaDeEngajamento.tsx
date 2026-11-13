import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 060 · O Instagram mostra menos o post que pede isso aqui.
// "Comenta EU", "marca três amigos", "curte se você concorda": isca de engajamento. A Central de Ajuda do Instagram diz que
// pode deixar de recomendar, para quem ainda não segue, o post que pede curtida, comentário ou marcação só para inflar os
// números. Dica 1: trocar o pedido vazio por uma pergunta de verdade. Dica 2: se pedir uma palavra para mandar o link,
// mandar mesmo e conversar (o Instagram diz que conversar para vender não é isca). Ponte: "Acesse digosocial.com". CTA.
// Base: 058.

const T = TRECHOS;
const primeira = em('primeira', T.meio);
const segunda = em('segunda', T.meio);
const vez = em('vez');
const vender = em('vender');
const M = {
  instagram: em('instagram'),
  mostra: em('mostra'),
  menos: em('menos'),
  post0: em('post'),
  pede0: em('pede'),
  isso: em('isso'),
  comenta: em('comenta', T.meio - 0.01),
  marca: em('marca', T.meio - 0.01),
  curte: em('curte', T.meio - 0.01),
  nome: em('nome'),
  isca: em('isca'),
  central: em('central'),
  recomendar: em('recomendar'),
  segue0: em('segue', T.meio),
  curtida: em('curtida'),
  comentario: em('comentário'),
  marcacao: em('marcação'),
  inflar: em('inflar'),
  primeira,
  troca: em('troca'),
  vazio: em('vazio'),
  pergunta: em('pergunta', primeira),
  verdade: em('verdade'),
  vez,
  comenta2: em('comenta', vez),
  pergunta2: em('pergunta', vez),
  sabor: em('sabor'),
  fornada: em('fornada'),
  segunda,
  palavra: em('palavra'),
  link: em('link'),
  manda: em('manda', em('link')),
  conversa: em('conversa'),
  proprio: em('próprio'),
  conversar: em('conversar'),
  vender,
  isca2: em('isca', vender),
  ponte: em('e', em('isca', vender)),
  fazer: em('pensar'),
  postar: em('postar', em('pensar')),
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

// ---------- Peças do 060: post da loja, isca na legenda, direct (telas recriadas, nomes ilustrativos) ----------

const SeloFonte: React.FC<{t: number; de: number; children: React.ReactNode; top?: number}> = ({t, de, children, top = 1215}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 220);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', justifyContent: 'center', opacity: e, translate: `0px ${(1 - e) * 30}px`, zIndex: 6}}>
      <div style={{padding: '10px 20px', borderRadius: 16, background: 'rgba(255,255,255,.95)', fontFamily: INTER, fontWeight: 700, fontSize: 25, color: COR.marinho, textAlign: 'center', lineHeight: 1.25}}>{children}</div>
    </div>
  );
};

// Post do feed de uma loja (ilustrativo): cabeçalho, foto e a legenda/figurinha passada em `children`.
const Post: React.FC<{e: number; top?: number; children?: React.ReactNode; cinza?: number; foto?: number}> = ({e, top = 470, children, cinza = 0, foto = 420}) => (
  <div style={{position: 'absolute', left: 170, top, width: 740, borderRadius: 36, background: '#fff', boxShadow: '0 40px 90px rgba(0,0,0,.55)', opacity: e, scale: String(0.85 + 0.15 * e), overflow: 'hidden', filter: `grayscale(${cinza}) brightness(${1 - 0.35 * cinza})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px'}}>
      <div style={{width: 64, height: 64, borderRadius: 99, background: 'linear-gradient(135deg, #FF8FA3, #FFB347)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>🍰</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111'}}>doces.da.ana</div>
    </div>
    <div style={{position: 'relative', height: foto, background: 'linear-gradient(160deg, #FFD1DC, #FF9A8B 60%, #FF6F61)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 190}}>
      🎂
      {children}
    </div>
  </div>
);

const Figurinha: React.FC<{texto: string; e?: number; rot?: number}> = ({texto, e = 1, rot = -5}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', justifyContent: 'center', opacity: e, scale: String(0.6 + 0.4 * e), rotate: `${rot}deg`}}>
    <div style={{padding: '14px 26px', borderRadius: 18, background: '#FFE14D', fontFamily: MONT, fontWeight: 900, fontSize: 46, color: '#111', boxShadow: '0 10px 30px rgba(0,0,0,.3)', whiteSpace: 'nowrap'}}>{texto}</div>
  </div>
);

const Balao: React.FC<{e: number; lado: 'eu' | 'ela'; children: React.ReactNode}> = ({e, lado, children}) => (
  <div style={{display: 'flex', justifyContent: lado === 'eu' ? 'flex-end' : 'flex-start', opacity: e, translate: `${(1 - e) * (lado === 'eu' ? 80 : -80)}px 0px`}}>
    <div style={{maxWidth: 640, padding: '20px 28px', borderRadius: 30, background: lado === 'eu' ? 'linear-gradient(135deg, #7B5CFF, #2F7BFF)' : 'rgba(255,255,255,.14)', fontFamily: INTER, fontWeight: 600, fontSize: 36, lineHeight: 1.25, color: COR.branco}}>{children}</div>
  </div>
);

// ---------- Abertura: o post com "COMENTA EU 👇" e o alcance caindo (família 5, revelação) ----------

// O clipe tem momentos artificiais em «o post que» (1,50–2,09 s): a Luísa só entra em "pede".
const A0 = M.pede0;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const post = mola(t, 0, 14, 220);
  const fig = mola(t, 0.15, 10, 240);
  const cai = suave(prog(t, M.menos - 0.05, 0.45));
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Post e={post} top={440} cinza={0.6 * cai}>
        <Figurinha texto="COMENTA “EU” 👇" e={fig} />
      </Post>
      <div style={{position: 'absolute', left: 170, right: 170, top: 1080, opacity: post}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.cinza, marginBottom: 10}}>👀 ALCANCE</div>
        <div style={{height: 34, borderRadius: 99, background: 'rgba(255,255,255,.12)', overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${100 - 72 * cai}%`, borderRadius: 99, background: cai > 0.4 ? COR.vermelho : COR.verde}} />
        </div>
      </div>
      <Etiqueta t={t} de={M.menos - 0.05} cor={COR.vermelho} tamanho={40} style={centro(330)}>📉 MOSTRA MENOS</Etiqueta>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala: em "isso", o pedido aparece.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2) return null;
  const e = mola(t, M.isso - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 20, background: '#FFE14D', fontFamily: MONT, fontWeight: 900, fontSize: 44, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        COMENTA “EU” 👇
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['❓ PERGUNTA DE VERDADE', '📋 MANDA MESMO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: os três pedidos, o nome (isca de engajamento) e o que a Central de Ajuda diz ----------

const ISCAS: [string, string][] = [['💬', 'COMENTA “EU”'], ['👥', 'MARCA 3 AMIGOS'], ['❤️', 'CURTE SE CONCORDA']];

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.nome - 0.15;
  const fC = t >= M.central - 0.15;
  const marcas = [M.comenta, M.marca, M.curte];
  const anzol = mola(t, M.isca - 0.05, 9, 240);
  const cinza = suave(prog(t, M.recomendar - 0.05, 0.5));
  const pedidos: [string, string, number][] = [['❤️', 'curtida', M.curtida], ['💬', 'comentário', M.comentario], ['👥', 'marcação', M.marcacao]];
  const infla = interpolate(t, [M.inflar, M.inflar + 0.8], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <div style={{position: 'absolute', left: 110, right: 110, top: 540, display: 'flex', flexDirection: 'column', gap: 34}}>
          {ISCAS.map(([ic, txt], i) => {
            const e = mola(t, marcas[i] - 0.08, 10, 240);
            return (
              <div key={txt} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 32px', borderRadius: 26, background: '#FFE14D', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: `${i % 2 ? 3 : -3}deg`, boxShadow: '0 14px 40px rgba(0,0,0,.4)'}}>
                <div style={{fontSize: 62}}>{ic}</div>
                <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 50, color: '#111', whiteSpace: 'nowrap'}}>{txt}</div>
              </div>
            );
          })}
        </div>
      )}
      {fB && !fC && (
        <>
          <Titulo t={t} de={M.nome - 0.1} top={560} tamanho={52} cor={COR.cinza}>ISSO TEM NOME:</Titulo>
          <div style={{position: 'absolute', left: 0, right: 0, top: 680, display: 'flex', justifyContent: 'center', fontSize: 170, opacity: anzol, rotate: `${Math.sin(t * 5) * 8}deg`, transformOrigin: '50% 0%'}}>🎣</div>
          <Titulo t={t} de={M.isca - 0.05} top={900} tamanho={78} cor={COR.amarelo}>ISCA DE<br />ENGAJAMENTO</Titulo>
        </>
      )}
      {fC && (
        <>
          <SeloFonte t={t} de={M.central - 0.1} top={470}>📰 Fonte: Central de Ajuda do Instagram · Diretrizes de recomendação</SeloFonte>
          <Post e={mola(t, M.central, 12, 220)} top={570} cinza={cinza} foto={300}>
            <Figurinha texto="COMENTA “EU” 👇" rot={-4} />
          </Post>
          <Etiqueta t={t} de={M.segue0 - 0.1} cor={COR.ciano} tamanho={32} style={centro(1020)}>🆕 pra quem ainda não te segue</Etiqueta>
          {t < M.inflar - 0.1 ? (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1110, display: 'flex', justifyContent: 'center', gap: 16}}>
              {pedidos.map(([ic, nome, de]) => {
                const e = mola(t, de - 0.08, 10, 240);
                return e > 0.01 ? <div key={nome} style={{padding: '10px 18px', borderRadius: 16, background: 'rgba(8,16,44,.95)', border: `3px solid ${COR.amarelo}`, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.branco, opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1]))}}>{ic} {nome}</div> : null;
              })}
            </div>
          ) : (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1090, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
              <div style={{fontSize: 70 + 70 * infla}}>🎈</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: COR.amarelo}}>+{Math.round(12 + 488 * infla)}</div>
            </div>
          )}
          <Carimbo t={t} de={em('números') - 0.05} cor={COR.vermelho} tamanho={50} rot={-6} style={centro(760)}>🚫 NÃO RECOMENDA</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: troca o pedido vazio por uma pergunta de verdade ----------

const PERGUNTA = 'Qual sabor você quer na próxima fornada? 🍰';
const RESPOSTAS = ['🍓 morango!', '🍫 brigadeiro', '🥛 ninho, por favor'];

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const fB = t >= M.vez - 0.15;
  const ruim = mola(t, M.troca - 0.1, 12, 220);
  const risco = suave(prog(t, M.vazio - 0.05, 0.3));
  const bom = mola(t, M.pergunta - 0.1, 12, 220);
  const caixaB = mola(t, M.vez - 0.1, 12, 220);
  const riscoB = suave(prog(t, M.comenta2, 0.3));
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!fB && (
        <>
          <div style={{position: 'absolute', left: 110, right: 110, top: 580, padding: '30px 34px', borderRadius: 28, background: 'rgba(60,10,20,.9)', border: `4px solid ${COR.vermelho}`, opacity: ruim, scale: String(0.9 + 0.1 * ruim)}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.vermelho, letterSpacing: 2}}>✕ PEDIDO VAZIO</div>
            <div style={{position: 'relative', marginTop: 10, fontFamily: MONT, fontWeight: 900, fontSize: 56, color: COR.branco, display: 'inline-block'}}>
              Comenta “EU” 👇
              <div style={{position: 'absolute', left: -6, top: '52%', height: 8, width: `${risco * 104}%`, borderRadius: 9, background: COR.vermelho}} />
            </div>
          </div>
          <div style={{position: 'absolute', left: 110, right: 110, top: 860, padding: '30px 34px', borderRadius: 28, background: 'rgba(5,40,20,.92)', border: `4px solid ${COR.verde}`, opacity: bom, scale: String(0.9 + 0.1 * bom), translate: `0px ${(1 - bom) * 60}px`}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.verde, letterSpacing: 2}}>✓ PERGUNTA DE VERDADE</div>
            <div style={{marginTop: 10, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco}}>❓ que a pessoa quer responder</div>
          </div>
        </>
      )}
      {fB && (
        <>
          <div style={{position: 'absolute', left: 90, right: 90, top: 560, padding: 32, ...caixa, opacity: caixaB}}>
            <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: COR.cinza}}>doces.da.ana · legenda</div>
            <div style={{position: 'relative', marginTop: 14, fontFamily: MONT, fontWeight: 800, fontSize: 40, color: COR.branco, display: 'inline-block', opacity: 1 - 0.55 * riscoB}}>
              Comenta “EU” 👇
              <div style={{position: 'absolute', left: -6, top: '52%', height: 6, width: `${riscoB * 104}%`, borderRadius: 9, background: COR.vermelho}} />
            </div>
            <div style={{marginTop: 16, minHeight: 100, fontFamily: MONT, fontWeight: 900, fontSize: 46, lineHeight: 1.2, color: COR.amarelo}}>
              {digitar(t, M.pergunta2, M.fornada + 0.3, PERGUNTA)}
              {t >= M.pergunta2 && t < M.fornada + 0.3 && <Cursor t={t} />}
            </div>
          </div>
          <div style={{position: 'absolute', left: 110, right: 110, top: 900, display: 'flex', flexDirection: 'column', gap: 18}}>
            {RESPOSTAS.map((r, i) => {
              const e = mola(t, M.fornada + 0.35 + i * 0.3, 11, 230);
              return e > 0.01 ? (
                <div key={r} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: e, translate: `${(1 - e) * -60}px 0px`}}>
                  <div style={{width: 54, height: 54, borderRadius: 99, background: ['#FF8FA3', '#9B6BFF', '#3EC6FF'][i], flexShrink: 0}} />
                  <div style={{padding: '12px 22px', borderRadius: 22, background: 'rgba(255,255,255,.12)', fontFamily: INTER, fontWeight: 700, fontSize: 34, color: COR.branco}}>{r}</div>
                </div>
              ) : null;
            })}
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: pediu uma palavra para mandar o link? Manda mesmo, e conversa ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const coment = mola(t, M.palavra - 0.1, 12, 220);
  const dm = mola(t, M.link - 0.1, 12, 220);
  const b1 = mola(t, M.manda - 0.05, 11, 230);
  const b2 = mola(t, M.conversa - 0.05, 11, 230);
  const b3 = mola(t, M.conversa + 0.6, 11, 230);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 540, display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px', ...caixa, opacity: coment, scale: String(0.9 + 0.1 * coment)}}>
        <div style={{width: 56, height: 56, borderRadius: 99, background: '#9B6BFF', flexShrink: 0}} />
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, color: COR.branco}}><b>cliente.nova</b> comentou: <span style={{color: COR.amarelo, fontWeight: 900}}>CARDÁPIO</span></div>
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 680, padding: '26px 26px 30px', borderRadius: 36, background: 'rgba(8,16,44,.95)', border: '3px solid rgba(255,255,255,.15)', opacity: dm, translate: `0px ${(1 - dm) * 70}px`, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: COR.cinza}}>✉️ Direct · cliente.nova</div>
        <Balao e={b1} lado="eu">Oi! Aqui o cardápio 📋🔗</Balao>
        <Balao e={b2} lado="eu">Qual sabor você quer? 😊</Balao>
        <Balao e={b3} lado="ela">Ninho! Pra sábado 🙌</Balao>
      </div>
      <Carimbo t={t} de={M.manda - 0.05} cor={COR.verde} tamanho={44} rot={5} style={{left: 560, top: 1030}}>✓ MANDA MESMO</Carimbo>
      <SeloFonte t={t} de={M.proprio - 0.1} top={1135}>📰 Fonte: Instagram para criadores (via Social Media Today)</SeloFonte>
      <Carimbo t={t} de={M.isca2 - 0.05} cor={COR.verde} tamanho={50} rot={-5} style={centro(1210)}>💬 CONVERSAR NÃO É ISCA</Carimbo>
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
        {linha(a, COR.amarelo, '💡', 'PENSAR NO POST', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste um Reels curto do bastidor na sexta, 19h.';
const LEGENDA_POST = 'Do forno pra sua mesa em 15 segundos ✨';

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
      <CardVoz t={t} />
      <Marcador t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura
  {som: 'pop', em: 0.05, volume: 0.45},
  {som: 'pop', em: 0.2, volume: 0.45},
  {som: 'risco', em: M.menos - 0.05, volume: 0.45},
  {som: 'pop', em: M.menos - 0.05, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.isso - 0.05, volume: 0.5},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.comenta - 0.08, volume: 0.5},
  {som: 'pop', em: M.marca - 0.08, volume: 0.5},
  {som: 'pop', em: M.curte - 0.08, volume: 0.5},
  {som: 'whoosh_in', em: M.nome - 0.4, volume: 0.4},
  {som: 'impacto', em: M.isca - 0.05, volume: 0.55},
  {som: 'whoosh_in', em: M.central - 0.4, volume: 0.4},
  {som: 'pop', em: M.central - 0.1, volume: 0.4},
  {som: 'risco', em: M.recomendar - 0.05, volume: 0.4},
  {som: 'pop', em: M.segue0 - 0.1, volume: 0.4},
  {som: 'pop', em: M.curtida - 0.08, volume: 0.4},
  {som: 'pop', em: M.comentario - 0.08, volume: 0.4},
  {som: 'pop', em: M.marcacao - 0.08, volume: 0.4},
  {som: 'tique', em: M.inflar, volume: 0.4},
  {som: 'tique', em: M.inflar + 0.3, volume: 0.4},
  {som: 'impacto', em: em('números') - 0.05, volume: 0.55},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.troca - 0.1, volume: 0.4},
  {som: 'risco', em: M.vazio - 0.05, volume: 0.5},
  {som: 'ding', em: M.pergunta - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.vez - 0.4, volume: 0.4},
  {som: 'risco', em: M.comenta2, volume: 0.45},
  {som: 'tecla', em: M.pergunta2, volume: 0.35},
  {som: 'tecla', em: M.sabor, volume: 0.35},
  {som: 'pop', em: M.fornada + 0.35, volume: 0.4},
  {som: 'pop', em: M.fornada + 0.65, volume: 0.4},
  {som: 'pop', em: M.fornada + 0.95, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.palavra - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.link - 0.3, volume: 0.4},
  {som: 'pop', em: M.manda - 0.05, volume: 0.45},
  {som: 'impacto', em: M.manda - 0.05, volume: 0.45},
  {som: 'pop', em: M.conversa - 0.05, volume: 0.45},
  {som: 'pop', em: M.conversa + 0.6, volume: 0.45},
  {som: 'pop', em: M.proprio - 0.1, volume: 0.4},
  {som: 'ding', em: M.isca2 - 0.05, volume: 0.5},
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
    // Abre com o post e o alcance caindo (fora de cena); a Luísa entra em "pede" com punch-in em "isso".
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.02, 1.05]},
    {de: M.isso - 0.05, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // os três pedidos já estão escritos em cartões; o endereço "digosocial.com" já está escrito grande
    [T.meio, M.nome - 0.15],
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'menos': COR.vermelho, 'isca': COR.amarelo, 'recomendar': COR.vermelho, 'vazio': COR.vermelho, 'verdade.': COR.verde, 'mesmo.': COR.verde, 'conversa.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
