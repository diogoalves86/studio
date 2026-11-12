import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 058 · Esse erro faz quem assiste perder metade do que você escreveu na tela.
// O texto do vídeo troca rápido demais: quem assiste ainda está na primeira linha e ele já sumiu; aí desiste de ler e,
// às vezes, do vídeo. Dica 1: antes de postar, ler o texto da tela em voz alta duas vezes; se não deu tempo, deixar mais
// tempo parado. Dica 2: uma ideia por tela, com poucas palavras; frase comprida vira duas telas. Ponte: o Digo Social é
// um site; "Acesse digosocial.com". CTA de seguir. Base: 057.

const T = TRECHOS;
const primeira = em('primeira', em('linha'));
const segunda = em('segunda', T.meio);
const outra = em('outra');
const M = {
  erro: em('erro'),
  perder: em('perder'),
  metade: em('metade'),
  escreveu: em('escreveu'),
  troca: em('troca'),
  rapido: em('rápido'),
  quem: em('quem', T.meio),
  lendo: em('lendo'),
  linha: em('linha'),
  sumiu: em('sumiu'),
  desiste: em('desiste'),
  desiste2: em('desiste', em('vezes')),
  video2: em('vídeo', em('vezes')),
  primeira,
  le: em('lê'),
  alta: em('alta'),
  duas: em('duas'),
  vezes2: em('vezes', primeira),
  se: em('se', primeira),
  mais: em('mais', primeira),
  parado: em('parado'),
  segunda,
  ideia: em('ideia'),
  poucas: em('poucas'),
  frase: em('frase'),
  quebra: em('quebra'),
  uma2: em('uma', em('quebra')),
  outra,
  ponte: em('e', outra),
  fazer: em('escrever'),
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

// ---------- Peças do 058: Reels com letreiro e linha do tempo (telas recriadas, texto ilustrativo) ----------

const LINHA1 = 'Três coisas que ninguém te conta';
const LINHA2 = 'antes de abrir uma loja';
const TROCAS = [LINHA1, LINHA2, 'e que eu aprendi', 'no primeiro mês'];

// Celular com um Reels e o letreiro no meio da tela.
const Celular: React.FC<{e: number; top?: number; children?: React.ReactNode; desloca?: number}> = ({e, top = 470, children, desloca = 0}) => (
  <div style={{position: 'absolute', left: 250, top, width: 580, height: 780, borderRadius: 54, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '8px solid #fff', boxShadow: '0 40px 90px rgba(0,0,0,.55)', opacity: e, scale: String(0.85 + 0.15 * e), overflow: 'hidden', translate: `0px ${desloca}px`}}>
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, gap: 14}}>{children}</div>
  </div>
);

const Letreiro: React.FC<{texto: string; o?: number; tamanho?: number}> = ({texto, o = 1, tamanho = 46}) => (
  <div style={{padding: '14px 20px', borderRadius: 16, background: 'rgba(0,0,0,.72)', fontFamily: MONT, fontWeight: 900, fontSize: tamanho, lineHeight: 1.15, color: COR.branco, textAlign: 'center', opacity: o}}>{texto}</div>
);

// ---------- Abertura: o letreiro some no meio da leitura e o olho fica olhando o vazio (família 1, erro com perda) ----------

const A0 = M.perder - 0.1;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const cel = mola(t, 0, 14, 220);
  const some = prog(t, M.erro + 0.15, 0.2);
  const olho = interpolate(t, [0.1, M.erro + 0.3], [-120, 60], {...clamp, easing: suave});
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Celular e={cel}>
        <Letreiro texto={`${LINHA1} ${LINHA2}…`} o={1 - some} />
      </Celular>
      <div style={{position: 'absolute', left: 540 + olho - 60, top: 300, fontSize: 120}}>👀</div>
      <Etiqueta t={t} de={M.erro + 0.2} cor={COR.vermelho} tamanho={40} style={centro(1140)}>💨 SUMIU NO MEIO</Etiqueta>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala: a frase volta cortada ao meio em "metade".
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2) return null;
  const e = mola(t, M.metade - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 24px', borderRadius: 24, background: 'rgba(8,16,44,.92)', border: `4px solid ${COR.amarelo}`, fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.branco, whiteSpace: 'nowrap'}}>
        👀 Três coisas que ninguém <span style={{opacity: 0.18}}>te conta…</span>
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🗣️ LÊ 2 VEZES', '☝️ 1 IDEIA POR TELA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: o texto troca rápido demais; quem assiste ainda está na primeira linha e ele já sumiu ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.quem - 0.15;
  const fC = t >= M.desiste - 0.15;
  const cel = mola(t, T.meio, 12, 220);
  // Fase A: o letreiro troca a cada 0,3 s depois de "troca".
  const k = t < M.troca ? 0 : Math.floor((t - M.troca) / 0.3) % TROCAS.length;
  // Fase B: marca-texto andando na primeira linha; em "sumiu" o texto some e o marca-texto fica no vazio.
  const leitura = interpolate(t, [M.lendo, M.sumiu], [0.05, 0.5], clamp);
  const sumiu = prog(t, M.sumiu - 0.05, 0.2);
  // Fase C: o polegar passa o vídeo.
  const passa = suave(prog(t, M.video2 - 0.1, 0.4));
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <Celular e={cel} top={440}>
            <Letreiro texto={t < M.troca ? `${LINHA1} ${LINHA2}` : TROCAS[k]} />
          </Celular>
          <Carimbo t={t} de={M.rapido - 0.05} cor={COR.vermelho} tamanho={52} rot={-6} style={centro(1100)}>⚡ RÁPIDO DEMAIS</Carimbo>
        </>
      )}
      {fB && !fC && (
        <>
          <div style={{position: 'absolute', left: 80, right: 80, top: 560, padding: '40px 40px', ...caixa}}>
            <div style={{position: 'relative', fontFamily: MONT, fontWeight: 900, fontSize: 40, lineHeight: 1.3, color: COR.branco, whiteSpace: 'nowrap'}}>
              <div style={{position: 'absolute', left: -8, top: 1, height: 51, width: `${leitura * 100}%`, borderRadius: 10, background: 'rgba(255,210,94,.45)'}} />
              <div style={{position: 'relative', opacity: 1 - sumiu}}>{LINHA1}<br />{LINHA2}</div>
            </div>
          </div>
          <Etiqueta t={t} de={M.linha - 0.1} cor={COR.amarelo} tamanho={36} style={{left: 80, top: 470}}>👀 ainda na 1ª linha</Etiqueta>
          <Carimbo t={t} de={M.sumiu - 0.05} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(900)}>💨 JÁ SUMIU</Carimbo>
        </>
      )}
      {fC && (
        <>
          <Celular e={1} top={440} desloca={-1300 * passa}>
            <Letreiro texto="…" />
          </Celular>
          <Etiqueta t={t} de={M.desiste - 0.1} cor={COR.amarelo} tamanho={40} style={centro(1080)}>😩 desistiu de ler</Etiqueta>
          <Toque t={t} de={M.desiste2 - 0.1} toque={M.video2 - 0.1} x={470} y={900} />
          <Carimbo t={t} de={M.video2 - 0.05} cor={COR.vermelho} tamanho={52} rot={-5} style={centro(1180)}>👆 PASSOU O VÍDEO</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: lê o texto em voz alta duas vezes; se não deu tempo, deixa mais tempo parado ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const fB = t >= M.se - 0.15;
  const card = mola(t, M.le - 0.1, 12, 220);
  const l1 = interpolate(t, [M.le, M.duas], [0, 1], {...clamp, easing: suave});
  const l2 = interpolate(t, [M.duas, M.vezes2 + 0.5], [0, 1], {...clamp, easing: suave});
  const linha = mola(t, M.se - 0.1, 12, 220);
  const estica = suave(prog(t, M.mais - 0.05, 0.6));
  const leituras: [string, number][] = [['🗣️ 1ª', M.duas], ['🗣️ 2ª ✓', M.vezes2]];
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!fB && (
        <>
          <div style={{position: 'absolute', left: 80, right: 80, top: 570, padding: 40, ...caixa, opacity: card, scale: String(0.88 + 0.12 * card)}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.ciano, letterSpacing: 1}}>🗣️ LÊ EM VOZ ALTA</div>
            <div style={{position: 'relative', marginTop: 18, fontFamily: MONT, fontWeight: 900, fontSize: 54, lineHeight: 1.25, color: COR.branco}}>
              <div style={{position: 'absolute', left: -8, top: 0, bottom: 0, width: `${(t < M.duas ? l1 : l2) * 100}%`, borderRadius: 12, background: t < M.duas ? 'rgba(62,198,255,.3)' : 'rgba(46,229,157,.3)'}} />
              <div style={{position: 'relative'}}>{LINHA1} {LINHA2}</div>
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1010, display: 'flex', justifyContent: 'center', gap: 24}}>
            {leituras.map(([n, de]) => {
              const e = mola(t, de - 0.1, 11, 230);
              return e > 0.01 ? <div key={n} style={{padding: '14px 28px', borderRadius: 20, background: 'rgba(8,16,44,.95)', border: `4px solid ${COR.verde}`, fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco, opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1]))}}>{n}</div> : null;
            })}
          </div>
        </>
      )}
      {fB && (
        <>
          <Titulo t={t} de={M.se - 0.1} top={560} tamanho={48}>⏱️ NÃO DEU TEMPO?</Titulo>
          <div style={{position: 'absolute', left: 90, right: 90, top: 700, opacity: linha}}>
            <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.cinza, marginBottom: 12}}>linha do tempo do vídeo</div>
            <div style={{position: 'relative', height: 110, borderRadius: 18, background: 'rgba(255,255,255,.08)', border: '3px solid rgba(255,255,255,.2)'}}>
              <div style={{position: 'absolute', left: 14, top: 14, bottom: 14, width: `${18 + 44 * estica}%`, borderRadius: 12, background: estica > 0.5 ? 'rgba(46,229,157,.6)' : 'rgba(255,77,94,.55)', border: `3px solid ${estica > 0.5 ? COR.verde : COR.vermelho}`, display: 'flex', alignItems: 'center', paddingLeft: 18, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.branco, whiteSpace: 'nowrap', overflow: 'hidden'}}>
                🔤 texto · {estica > 0.5 ? '3s' : '1s'}
              </div>
            </div>
          </div>
          <Carimbo t={t} de={M.parado - 0.05} cor={COR.verde} tamanho={48} rot={-4} style={centro(980)}>⏱️ MAIS TEMPO PARADO</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: uma ideia por tela; frase comprida vira duas telas, uma depois da outra ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const fB = t >= M.frase - 0.15;
  const longa = mola(t, M.frase - 0.1, 12, 220);
  const parte = suave(prog(t, M.quebra - 0.05, 0.35));
  const t1 = mola(t, M.uma2 - 0.1, 11, 230);
  const t2 = mola(t, M.outra - 0.1, 11, 230);
  const tela = (n: number, texto: string, e: number, left: number) => (
    <div style={{position: 'absolute', left, top: 760, width: 430, height: 560, borderRadius: 40, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '6px solid #fff', opacity: e, scale: String(0.8 + 0.2 * e), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 26, gap: 18}}>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.marinho, letterSpacing: 2}}>TELA {n}</div>
      <Letreiro texto={texto} tamanho={42} />
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!fB && (
        <>
          <Titulo t={t} de={M.ideia - 0.1} top={600} tamanho={64}>☝️ UMA IDEIA<br /><span style={{color: COR.ciano}}>POR TELA</span></Titulo>
          <Etiqueta t={t} de={M.poucas - 0.1} cor={COR.amarelo} tamanho={40} style={centro(900)}>✂️ poucas palavras</Etiqueta>
        </>
      )}
      {fB && (
        <>
          <div style={{position: 'absolute', left: 70, right: 70, top: 560, padding: '26px 30px', ...caixa, border: `4px solid ${parte > 0.5 ? COR.verde : COR.vermelho}`, opacity: longa}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, lineHeight: 1.2, color: COR.branco, textAlign: 'center'}}>
              {LINHA1}
              <span style={{display: 'inline-block', width: 40 * parte, color: COR.amarelo}}>{parte > 0.3 ? ' ✂️ ' : ' '}</span>
              {LINHA2}
            </div>
          </div>
          {tela(1, LINHA1, t1, 80)}
          {tela(2, LINHA2, t2, 570)}
        </>
      )}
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
        {linha(a, COR.amarelo, '✍️', 'ESCREVER O TEXTO', 'já dá trabalho ✓')}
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
  {som: 'risco', em: M.erro + 0.15, volume: 0.45},
  {som: 'pop', em: M.erro + 0.2, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.metade - 0.05, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'whoosh_in', em: T.meio - 0.1, volume: 0.35},
  {som: 'tique', em: M.troca, volume: 0.45},
  {som: 'tique', em: M.troca + 0.3, volume: 0.45},
  {som: 'tique', em: M.troca + 0.6, volume: 0.45},
  {som: 'impacto', em: M.rapido - 0.05, volume: 0.5},
  {som: 'whoosh_in', em: M.quem - 0.4, volume: 0.4},
  {som: 'risco', em: M.lendo, volume: 0.4},
  {som: 'pop', em: M.linha - 0.1, volume: 0.4},
  {som: 'impacto', em: M.sumiu - 0.05, volume: 0.55},
  {som: 'pop', em: M.desiste - 0.1, volume: 0.4},
  {som: 'toque', em: M.video2 - 0.1, volume: 0.6},
  {som: 'whoosh_out', em: M.video2 - 0.1, volume: 0.45},
  {som: 'impacto', em: M.video2 - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.le - 0.1, volume: 0.4},
  {som: 'risco', em: M.le, volume: 0.35},
  {som: 'pop', em: M.duas - 0.1, volume: 0.45},
  {som: 'ding', em: M.vezes2, volume: 0.4},
  {som: 'whoosh_in', em: M.se - 0.4, volume: 0.4},
  {som: 'risco', em: M.mais - 0.05, volume: 0.45},
  {som: 'impacto', em: M.parado - 0.05, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.ideia - 0.1, volume: 0.45},
  {som: 'pop', em: M.poucas - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.frase - 0.4, volume: 0.4},
  {som: 'risco', em: M.quebra - 0.05, volume: 0.5},
  {som: 'pop', em: M.uma2 - 0.1, volume: 0.45},
  {som: 'pop', em: M.outra - 0.1, volume: 0.45},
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
    // Abre com o letreiro sumindo (fora de cena); a Luísa entra em "perder" com punch-in em "metade".
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.02, 1.05]},
    {de: M.metade - 0.05, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'erro': COR.vermelho, 'metade': COR.amarelo, 'demais.': COR.vermelho, 'sumiu.': COR.vermelho, 'duas': COR.verde, 'parado.': COR.verde, 'ideia': COR.ciano, 'quebra': COR.amarelo, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
