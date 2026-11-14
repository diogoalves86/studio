import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 061 · O seu vídeo acaba e a pessoa vai embora, né?
// Dá para fazer ela assistir de novo sem perceber: o vídeo em loop, o final emenda no começo. E o Instagram presta
// atenção em quanto tempo as pessoas assistem (Adam Mosseri). Dica 1: terminar com a frase que puxa o começo ("esse bolo
// não murcha" … "e é por isso que"). Dica 2: a última cena igual à primeira (mesmo lugar, mesmo enquadramento), para o
// corte sumir. Ponte: "Acesse digosocial.com". CTA de seguir. Base: 060.

const T = TRECHOS;
const primeira = em('primeira', T.meio - 0.01);
const segunda = em('segunda', T.meio - 0.01);
const murcha = em('murcha');
const some = em('some');
const so = em('só', some);
const M = {
  acaba: em('acaba'),
  pessoa: em('pessoa'),
  embora: em('embora'),
  ne: em('né'),
  da: em('dá', T.meio - 0.01),
  novo: em('novo'),
  perceber: em('perceber'),
  loop: em('loop'),
  final: em('final'),
  emenda: em('emenda'),
  comeco: em('começo'),
  instagram: em('instagram', T.meio - 0.01),
  tempo: em('tempo'),
  assistem: em('assistem'),
  chefe: em('chefe'),
  mosseri: em('mosseri'),
  primeira,
  termina: em('termina'),
  puxa: em('puxa'),
  comeca: em('começa'),
  bolo: em('bolo'),
  murcha,
  termina2: em('termina', murcha),
  isso: em('isso', murcha),
  recomeca: em('recomeça'),
  completa: em('completa'),
  segunda,
  ultima: em('última'),
  primeira2: em('primeira', segunda),
  lugar: em('lugar'),
  enquadramento: em('enquadramento'),
  corte: em('corte'),
  some,
  parece: em('parece', some),
  so,
  ponte: em('e', so),
  fazer: em('editar'),
  postar: em('postar', em('editar')),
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

// ---------- Peças do 061: Reels com barra de progresso, linha do tempo e cenas (telas recriadas, exemplo ilustrativo) ----------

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

// Celular com um Reels de loja (bolo) e a barra de progresso embaixo.
const Celular: React.FC<{e: number; top?: number; left?: number; largura?: number; progresso?: number; desloca?: number; children?: React.ReactNode}> = ({e, top = 460, left = 270, largura = 540, progresso = 0, desloca = 0, children}) => (
  <div style={{position: 'absolute', left, top, width: largura, height: largura * 1.42, borderRadius: 48, background: 'linear-gradient(165deg, #FFD1DC, #FF9A8B 60%, #FF6F61)', border: '8px solid #fff', boxShadow: '0 40px 90px rgba(0,0,0,.55)', opacity: e, scale: String(0.85 + 0.15 * e), overflow: 'hidden', translate: `0px ${desloca}px`}}>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: largura * 0.38}}>🎂</div>
    {children}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 12, background: 'rgba(255,255,255,.35)'}}>
      <div style={{height: '100%', width: `${progresso * 100}%`, background: '#fff'}} />
    </div>
  </div>
);

const Seta: React.FC<{o: number; giro?: number; tamanho?: number; style?: React.CSSProperties}> = ({o, giro = 0, tamanho = 150, style}) => (
  <div style={{position: 'absolute', fontSize: tamanho, opacity: o, rotate: `${giro}deg`, ...style}}>🔁</div>
);

// ---------- Abertura: o Reels chega ao fim e a pessoa vai embora (família 4, pergunta que cutuca) ----------

// Sem clipe A (Higgsfield fora do ar na execução): gancho todo em motion, com o card de voz da Luísa desde o primeiro quadro.
const A0 = T.meio;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const cel = mola(t, 0, 14, 220);
  const progresso = interpolate(t, [0, M.acaba + 0.25], [0.55, 1], {...clamp, easing: suave});
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Celular e={cel} top={440} progresso={progresso} desloca={-1400 * suave(prog(t, M.embora - 0.1, 0.45))} />
      {t < M.embora - 0.1 && <Etiqueta t={t} de={M.acaba - 0.05} cor={COR.amarelo} tamanho={44} style={centro(1200)}>🔚 ACABOU</Etiqueta>}
      <Toque t={t} de={M.pessoa - 0.1} toque={M.embora - 0.1} x={470} y={900} />
      <Etiqueta t={t} de={M.embora - 0.05} cor={COR.vermelho} tamanho={44} style={centro(760)}>👋 viu 1 vez e foi embora</Etiqueta>
      <Carimbo t={t} de={M.ne - 0.05} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(940)}>⏭️ PRÓXIMO</Carimbo>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= 0) return null;
  const e = mola(t, M.embora - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 26px', borderRadius: 24, background: 'rgba(8,16,44,.92)', border: `4px solid ${COR.vermelho}`, fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.branco, whiteSpace: 'nowrap'}}>
        👋 viu 1 vez e foi embora
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🔚 FRASE QUE PUXA', '🎞️ CENA IGUAL'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: o vídeo em loop (o final emenda no começo) e o tempo assistido (Mosseri) ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.loop - 0.15;
  const fC = t >= M.instagram - 0.15;
  const cel = mola(t, T.meio, 12, 220);
  // Fase A: a barra chega ao fim e recomeça sozinha (2ª vez).
  const volta = t >= M.novo - 0.1;
  const progresso = volta ? interpolate(t, [M.novo - 0.1, M.loop], [0, 0.6], clamp) : interpolate(t, [T.meio, M.novo - 0.1], [0.75, 1], clamp);
  const linha = mola(t, M.final - 0.1, 12, 220);
  const emenda = suave(prog(t, M.emenda - 0.05, 0.6));
  const tempo = interpolate(t, [M.tempo, M.assistem + 0.6], [0.2, 0.85], {...clamp, easing: suave});
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <Celular e={cel} top={440} progresso={progresso}>
            {volta && <div style={{position: 'absolute', left: 0, right: 0, top: 26, display: 'flex', justifyContent: 'center'}}><Pilula cor={COR.ciano} tamanho={34}>▶️ 2ª VEZ</Pilula></div>}
          </Celular>
          <Etiqueta t={t} de={M.perceber - 0.1} cor={COR.ciano} tamanho={40} style={centro(1240)}>😶 sem nem perceber</Etiqueta>
        </>
      )}
      {fB && !fC && (
        <>
          <Seta o={mola(t, M.loop - 0.1, 10, 220)} giro={t * 140} style={{left: 465, top: 470}} />
          <Titulo t={t} de={M.loop - 0.1} top={660} tamanho={76}>VÍDEO EM <span style={{color: COR.ciano}}>LOOP</span></Titulo>
          <div style={{position: 'absolute', left: 110, right: 110, top: 860, opacity: linha}}>
            <div style={{position: 'relative', height: 110, display: 'flex', gap: 12}}>
              {['▶️ COMEÇO', '…', '🔚 FINAL'].map((n, i) => (
                <div key={n} style={{flex: i === 1 ? 1.2 : 1, borderRadius: 18, background: i === 1 ? 'rgba(255,255,255,.08)' : 'rgba(8,16,44,.95)', border: `3px solid ${i === 0 ? COR.verde : i === 2 ? COR.amarelo : 'rgba(255,255,255,.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco}}>{n}</div>
              ))}
            </div>
            <svg width={860} height={150} style={{position: 'absolute', left: 0, top: 110, overflow: 'visible'}}>
              <path d="M 740 0 C 740 140, 120 140, 120 0" fill="none" stroke={COR.ciano} strokeWidth={10} strokeLinecap="round" strokeDasharray="1100" strokeDashoffset={1100 * (1 - emenda)} />
              {emenda > 0.95 && <path d="M 100 30 L 120 0 L 142 30" fill="none" stroke={COR.ciano} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
            </svg>
          </div>
          <Etiqueta t={t} de={M.emenda - 0.05} cor={COR.ciano} tamanho={36} style={centro(1150)}>🔗 o final emenda no começo</Etiqueta>
        </>
      )}
      {fC && (
        <>
          <Titulo t={t} de={M.instagram - 0.1} top={540} tamanho={48} cor={COR.cinza}>O INSTAGRAM OLHA:</Titulo>
          <div style={{position: 'absolute', left: 110, right: 110, top: 650, padding: 34, ...caixa, opacity: mola(t, M.tempo - 0.1, 12, 220)}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>⏱️ TEMPO ASSISTIDO</div>
            <div style={{marginTop: 20, height: 40, borderRadius: 99, background: 'rgba(255,255,255,.12)', overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${tempo * 100}%`, borderRadius: 99, background: `linear-gradient(90deg, ${COR.azul}, ${COR.verde})`}} />
            </div>
          </div>
          <div style={{position: 'absolute', left: 110, right: 110, top: 900, display: 'flex', alignItems: 'center', gap: 22, padding: '24px 30px', ...caixa, opacity: mola(t, M.chefe - 0.1, 12, 220)}}>
            <div style={{width: 90, height: 90, borderRadius: 99, background: 'linear-gradient(135deg, #833AB4, #FD1D1D 60%, #FCB045)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, flexShrink: 0}}>🎙️</div>
            <div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>Adam Mosseri</div>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 28, color: COR.cinza}}>chefe do Instagram</div>
            </div>
          </div>
          <SeloFonte t={t} de={M.mosseri - 0.1} top={1110}>📰 Fonte: Adam Mosseri, jan/2025 (via Social Media Today) · sinais de ranking</SeloFonte>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: termina com a frase que puxa o começo ----------

const Cartao: React.FC<{e: number; cor: string; rotulo: string; texto: string; top: number}> = ({e, cor, rotulo, texto, top}) => (
  <div style={{position: 'absolute', left: 100, right: 100, top, padding: '24px 30px', borderRadius: 28, background: 'rgba(8,16,44,.95)', border: `4px solid ${cor}`, opacity: e, scale: String(0.9 + 0.1 * e), translate: `${(1 - e) * 80}px 0px`}}>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: cor, letterSpacing: 2}}>{rotulo}</div>
    <div style={{marginTop: 8, fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.branco}}>{texto}</div>
  </div>
);

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const fB = t >= M.comeca - 0.15;
  const inicio = mola(t, M.bolo - 0.1, 12, 220);
  const fim = mola(t, M.termina2 - 0.1, 12, 220);
  const volta = suave(prog(t, M.recomeca - 0.05, 0.6));
  const junta = mola(t, M.completa - 0.1, 11, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!fB && (
        <>
          <Titulo t={t} de={M.termina - 0.1} top={600} tamanho={60}>🔚 TERMINA COM A FRASE</Titulo>
          <Titulo t={t} de={M.puxa - 0.1} top={760} tamanho={60} cor={COR.ciano}>QUE PUXA O COMEÇO</Titulo>
        </>
      )}
      {fB && (
        <>
          <Cartao e={inicio} cor={COR.verde} rotulo="▶️ COMEÇO DO VÍDEO" texto="“Esse bolo não murcha.”" top={560} />
          <Cartao e={fim} cor={COR.amarelo} rotulo="🔚 FIM DO VÍDEO" texto="“…e é por isso que”" top={770} />
          {volta > 0.01 && (
            <svg width={120} height={260} style={{position: 'absolute', left: 940, top: 620, overflow: 'visible', opacity: 1 - 0.6 * junta}}>
              <path d="M 0 230 C 110 230, 110 20, 0 20" fill="none" stroke={COR.ciano} strokeWidth={10} strokeLinecap="round" strokeDasharray="420" strokeDashoffset={420 * (1 - volta)} />
            </svg>
          )}
          {junta > 0.01 && (
            <div style={{position: 'absolute', left: 70, right: 70, top: 990, padding: '22px 26px', borderRadius: 26, background: 'rgba(5,40,20,.95)', border: `4px solid ${COR.verde}`, opacity: junta, scale: String(interpolate(junta, [0, 1], [1.3, 1])), fontFamily: MONT, fontWeight: 900, fontSize: 38, lineHeight: 1.25, color: COR.branco, textAlign: 'center'}}>
              “…e é por isso que <span style={{color: COR.verde}}>esse bolo não murcha.</span>” ✓
            </div>
          )}
          <Carimbo t={t} de={M.completa + 0.25} cor={COR.ciano} tamanho={44} rot={-5} style={centro(1180)}>🔁 A FRASE SE COMPLETA</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: a última cena igual à primeira; o corte some ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const ult = mola(t, M.ultima - 0.1, 12, 220);
  const pri = mola(t, M.primeira2 - 0.1, 12, 220);
  const corte = mola(t, M.corte - 0.1, 12, 220);
  const sumiu = suave(prog(t, M.some - 0.05, 0.4));
  const junta = suave(prog(t, M.parece - 0.1, 0.5));
  const legenda = (txt: string, cor: string) => <div style={{position: 'absolute', left: 0, right: 0, top: 18, display: 'flex', justifyContent: 'center'}}><Pilula cor={cor} tamanho={26}>{txt}</Pilula></div>;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Celular e={ult} top={560} left={90 + 115 * junta} largura={400} progresso={1}>{legenda('ÚLTIMA CENA', COR.amarelo)}</Celular>
      <Celular e={pri} top={560} left={590 - 115 * junta} largura={400} progresso={0.02}>{legenda('1ª CENA', COR.verde)}</Celular>
      {corte > 0.01 && (
        <div style={{position: 'absolute', left: 537, top: 540, width: 6, height: 610, background: COR.vermelho, opacity: corte * (1 - sumiu), boxShadow: `0 0 20px ${COR.vermelho}`}}>
          <div style={{position: 'absolute', left: -32, top: 270, fontSize: 60}}>✂️</div>
        </div>
      )}
      <Etiqueta t={t} de={M.lugar - 0.1} cor={COR.ciano} tamanho={32} style={{left: 90, top: 1170}}>📍 mesmo lugar</Etiqueta>
      <Etiqueta t={t} de={M.enquadramento - 0.1} cor={COR.ciano} tamanho={32} style={{left: 470, top: 1170}}>📐 mesmo enquadramento</Etiqueta>
      <Carimbo t={t} de={M.parece - 0.05} cor={COR.verde} tamanho={46} rot={-5} style={centro(820)}>🎞️ PARECE UM VÍDEO SÓ</Carimbo>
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
        {linha(a, COR.amarelo, '✂️', 'EDITAR O VÍDEO', 'já dá trabalho ✓')}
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
  {som: 'ding', em: M.acaba - 0.05, volume: 0.35},
  {som: 'pop', em: M.acaba - 0.05, volume: 0.45},
  {som: 'toque', em: M.embora - 0.1, volume: 0.6},
  {som: 'whoosh_out', em: M.embora - 0.1, volume: 0.45},
  {som: 'impacto', em: M.ne - 0.05, volume: 0.5},
  {som: 'pop', em: M.embora - 0.05, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'whoosh_in', em: M.novo - 0.2, volume: 0.4},
  {som: 'pop', em: M.novo - 0.1, volume: 0.45},
  {som: 'pop', em: M.perceber - 0.1, volume: 0.4},
  {som: 'impacto', em: M.loop - 0.1, volume: 0.55},
  {som: 'pop', em: M.final - 0.1, volume: 0.4},
  {som: 'risco', em: M.emenda - 0.05, volume: 0.5},
  {som: 'whoosh_in', em: M.instagram - 0.4, volume: 0.4},
  {som: 'tique', em: M.tempo, volume: 0.4},
  {som: 'tique', em: M.tempo + 0.3, volume: 0.4},
  {som: 'tique', em: M.tempo + 0.6, volume: 0.4},
  {som: 'pop', em: M.chefe - 0.1, volume: 0.45},
  {som: 'pop', em: M.mosseri - 0.1, volume: 0.35},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.termina - 0.1, volume: 0.45},
  {som: 'pop', em: M.puxa - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.comeca - 0.4, volume: 0.4},
  {som: 'pop', em: M.bolo - 0.1, volume: 0.45},
  {som: 'pop', em: M.termina2 - 0.1, volume: 0.45},
  {som: 'risco', em: M.recomeca - 0.05, volume: 0.5},
  {som: 'ding', em: M.completa - 0.1, volume: 0.45},
  {som: 'impacto', em: M.completa + 0.25, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.ultima - 0.1, volume: 0.45},
  {som: 'pop', em: M.primeira2 - 0.1, volume: 0.45},
  {som: 'pop', em: M.lugar - 0.1, volume: 0.4},
  {som: 'pop', em: M.enquadramento - 0.1, volume: 0.4},
  {som: 'risco', em: M.corte - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.parece - 0.3, volume: 0.4},
  {som: 'impacto', em: M.parece - 0.05, volume: 0.5},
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
    // Gancho todo em motion (sem clipe A hoje); a Luísa aparece falando no CTA (clipe aprovado do 015).
    {de: T.a, modo: 'fora'},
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
  corEspecial: {'embora,': COR.vermelho, 'loop.': COR.ciano, 'emenda': COR.ciano, 'tempo': COR.verde, 'puxa': COR.ciano, 'completa.': COR.verde, 'igual': COR.ciano, 'some': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
