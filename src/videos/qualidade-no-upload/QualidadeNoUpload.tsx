import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 044 · Quase ninguém percebe, mas o Instagram piora o seu vídeo na hora de postar.
// Para subir rápido, o Instagram comprime o arquivo, e vídeo com pouca visualização pode aparecer em qualidade mais baixa (Mosseri, out/2024).
// Abertura (o mesmo vídeo: galeria nítida × feed borrado) → o porquê (compressão; a fonte; sair no máximo)
// → dica 1: liga "Enviar na mais alta qualidade" → dica 2: nunca posta o vídeo que passou pelo WhatsApp → gravou = postou →
// ponte: o Digo Social é um site; acessa o Digo → CTA de seguir.
// Sem crédito extra: tudo animação (código-base: 043 muleta na fala).

const T = TRECHOS;
const esmaga = em('esmaga');
const M = {
  quase: em('quase'),
  mas: em('mas'),
  piora: em('piora'),
  postar0: em('postar'),
  subir: em('subir'),
  comprime: em('comprime'),
  arquivo: em('arquivo'),
  proprio: em('próprio'),
  chefe: em('chefe'),
  admitiu: em('admitiu'),
  video2: em('vídeo', T.meio),
  pouca: em('pouca'),
  pode: em('pode'),
  qual2: em('qualidade', em('pode')),
  baixa: em('baixa'),
  entao: em('então'),
  sair: em('sair'),
  maximo: em('máximo'),
  primeira: em('primeira', T.meio),
  liga: em('liga'),
  chave: em('chave'),
  config: em('configurações'),
  uso: em('uso'),
  midia: em('mídia'),
  ativa: em('ativa'),
  alta: em('alta'),
  desligada: em('desligada'),
  segunda: em('segunda'),
  nunca: em('nunca'),
  whats: em('whatsapp'),
  esmaga,
  posta2: em('posta', esmaga),
  original: em('original'),
  galeria: em('galeria'),
  pronto: em('pronto'),
  chega: em('chega'),
  feed: em('feed'),
  gravou: em('gravou'),
  falando: em('falando'),
  gravar: em('gravar'),
  postar2: em('postar', em('gravar')),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve2: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova', em('agenda')),
  acessa: em('acessa', em('agenda')),
  link: em('link'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 043) ----------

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

const Etiqueta: React.FC<{t: number; de: number; cor: string; children: React.ReactNode; style?: React.CSSProperties}> = ({t, de, cor, children, style}) => {
  const mola = useMola();
  const e = mola(t, de, 10, 240);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', opacity: e, scale: String(interpolate(e, [0, 1], [1.6, 1])), zIndex: 4, ...style}}>
      <div style={{padding: '12px 20px', borderRadius: 18, background: 'rgba(8,16,44,.95)', border: `4px solid ${cor}`, fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.branco, whiteSpace: 'nowrap', boxShadow: `0 0 30px ${cor}55`}}>{children}</div>
    </div>
  );
};

const digitar = (t: number, de: number, ate: number, texto: string) => {
  const L = Array.from(texto);
  return L.slice(0, Math.round(interpolate(t, [de, ate], [0, L.length], clamp))).join('');
};
const Cursor: React.FC<{t: number}> = ({t}) => <span style={{opacity: Math.round(t * 4) % 2 ? 1 : 0}}>▍</span>;

const centro = (top: number): React.CSSProperties => ({left: 0, right: 0, top, display: 'flex', justifyContent: 'center'});

// ---------- Peças do 044: o quadro do vídeo (nítido ou esmagado), o celular e o medidor de qualidade ----------

// Um quadro do "vídeo da loja" desenhado: bolo no suporte com brilho. `q` = qualidade (1 nítido, 0 esmagado).
const Quadro: React.FC<{q: number; largura: number; altura: number; t: number}> = ({q, largura, altura, t}) => {
  const ruim = 1 - q;
  const bloco = Math.round(interpolate(ruim, [0, 1], [2, 34]));
  return (
    <div style={{position: 'relative', width: largura, height: altura, overflow: 'hidden', background: 'linear-gradient(180deg, #F6D7B8 0%, #E9B98F 60%, #B9825C 100%)'}}>
      <div style={{position: 'absolute', inset: -20, filter: `blur(${9 * ruim}px) saturate(${1 - 0.35 * ruim}) contrast(${1 - 0.25 * ruim})`}}>
        <svg width="100%" height="100%" viewBox="0 0 300 520" preserveAspectRatio="xMidYMid slice">
          <circle cx={235} cy={95} r={42} fill="#FFF3C4" opacity={0.85} />
          <rect x={0} y={360} width={300} height={160} fill="#8A5A3C" />
          <rect x={0} y={352} width={300} height={14} fill="#6E4329" />
          <rect x={138} y={300} width={24} height={56} fill="#F3EDE6" />
          <ellipse cx={150} cy={300} rx={96} ry={14} fill="#FFFFFF" />
          <rect x={72} y={200} width={156} height={94} rx={14} fill="#5B2E1C" />
          <rect x={72} y={236} width={156} height={16} fill="#F5C2D3" />
          <path d="M 72 212 Q 90 230 104 212 Q 120 232 136 212 Q 152 232 168 212 Q 184 232 200 212 Q 214 230 228 212 L 228 200 L 72 200 Z" fill="#F7E7EE" />
          {[100, 128, 156, 184, 208].map((x, i) => (
            <circle key={x} cx={x} cy={196 - (i % 2) * 6} r={9} fill="#D7263D" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <text key={i} x={60 + i * 62} y={150 + (i % 2) * 30} fontSize={26} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i))} fill="#FFFFFF">✦</text>
          ))}
        </svg>
      </div>
      {/* blocos de compressão por cima do quadro esmagado */}
      <div style={{position: 'absolute', inset: 0, opacity: 0.7 * ruim, backgroundImage: `linear-gradient(rgba(0,0,0,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.18) 1px, transparent 1px)`, backgroundSize: `${bloco}px ${bloco}px`, mixBlendMode: 'multiply'}} />
    </div>
  );
};

const Celular: React.FC<{q: number; t: number; rotulo: string; cor: string; style?: React.CSSProperties; largura?: number}> = ({q, t, rotulo, cor, style, largura = 360}) => {
  const altura = Math.round(largura * 1.6);
  return (
    <div style={{position: 'absolute', ...style}}>
      <div style={{textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: largura * 0.11, color: cor, marginBottom: 14, whiteSpace: 'nowrap'}}>{rotulo}</div>
      <div style={{padding: 12, borderRadius: 44, background: '#0B0F1C', border: `4px solid ${cor}`, boxShadow: `0 24px 60px rgba(0,0,0,.55), 0 0 40px ${cor}44`}}>
        <div style={{borderRadius: 32, overflow: 'hidden'}}>
          <Quadro q={q} largura={largura} altura={altura} t={t} />
        </div>
      </div>
    </div>
  );
};

const Medidor: React.FC<{nivel: number; rotulo: string; texto?: string; style?: React.CSSProperties}> = ({nivel, rotulo, texto, style}) => {
  const cor = nivel < 0.4 ? COR.vermelho : nivel < 0.75 ? COR.amarelo : COR.verde;
  return (
    <div style={{position: 'absolute', left: 120, right: 120, ...style}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco, marginBottom: 12}}>
        <span>{rotulo}</span>
        <span style={{color: cor}}>{texto ?? `${Math.round(nivel * 100)}%`}</span>
      </div>
      <div style={{height: 40, borderRadius: 99, background: 'rgba(255,255,255,.12)', border: '3px solid rgba(255,255,255,.25)', overflow: 'hidden'}}>
        <div style={{width: `${nivel * 100}%`, height: '100%', borderRadius: 99, background: cor, boxShadow: `0 0 30px ${cor}`}} />
      </div>
    </div>
  );
};

// ---------- Abertura: o mesmo vídeo, nítido na galeria e esmagado no feed ----------

// Até "mas" a abertura cobre a Luísa: o começo congelado do clipe e o momento artificial «mas» (1,26–1,40 s no sincronia.md).
const A0 = M.mas + 0.08;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const afasta = prog(t, A0 - 0.3, 0.3, suave);
  const envio = interpolate(t, [0.25, 1.15], [0, 1], clamp);
  const lupa = mola(t, 0.95, 11, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, scale: String(1 + 0.25 * afasta), filter: `blur(${14 * afasta}px)`}}>
        <Celular q={1} t={t} rotulo="📱 GALERIA" cor={COR.verde} largura={380} style={{left: 70, top: 440, opacity: mola(t, 0, 12, 200)}} />
        <Celular q={1 - envio} t={t} rotulo="📲 NO FEED" cor={envio > 0.5 ? COR.vermelho : COR.cinza} largura={380} style={{left: 590, top: 440, opacity: mola(t, 0.1, 12, 200)}} />
        <div style={{position: 'absolute', left: 600, width: 400, top: 1130}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.branco, marginBottom: 10}}>{envio < 1 ? `Enviando… ${Math.round(envio * 100)}%` : 'Postado ✓'}</div>
          <div style={{height: 22, borderRadius: 99, background: 'rgba(255,255,255,.14)', overflow: 'hidden'}}>
            <div style={{width: `${envio * 100}%`, height: '100%', background: COR.ciano}} />
          </div>
        </div>
        {lupa > 0.01 && <div style={{position: 'absolute', left: 820, top: 700, fontSize: 150, opacity: lupa, scale: String(interpolate(lupa, [0, 1], [1.8, 1])), rotate: `${-12 + Math.sin(t * 4) * 6}deg`, filter: 'drop-shadow(0 12px 24px rgba(0,0,0,.6))'}}>🔍</div>}
      </div>
    </AbsoluteFill>
  );
};

// Revelação (sem alerta vermelho): a etiqueta de cima fica durante o gancho todo.
const Revelacao: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, M.quase, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  const brilho = 0.5 + 0.5 * Math.abs(Math.sin(t * 4));
  return (
    <div style={{position: 'absolute', ...centro(270), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, boxShadow: `0 0 ${30 + 30 * brilho}px rgba(255,210,94,.45)`, fontFamily: MONT, fontWeight: 900, fontSize: 50, color: COR.branco, whiteSpace: 'nowrap'}}>
        👀 QUASE <span style={{color: COR.amarelo}}>NINGUÉM</span> PERCEBE
      </div>
    </div>
  );
};

const Flagra: React.FC<{t: number}> = ({t}) => {
  if (t < A0 || t >= T.meio + 0.1) return null;
  const e = 1 - prog(t, T.meio - 0.15, 0.25);
  return (
    <div style={{opacity: e}}>
      <Carimbo t={t} de={M.postar0 - 0.05} cor={COR.vermelho} tamanho={50} rot={-6} style={centro(1300)}>📉 PIORA AO POSTAR</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🔘 ALTA QUALIDADE', '🎬 ARQUIVO ORIGINAL'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): pra subir rápido, ele comprime o arquivo ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.meio, M.proprio - 0.15);
  if (!st) return null;
  const aperta = prog(t, M.comprime - 0.05, 0.6, suave);
  const mb = Math.round(interpolate(aperta, [0, 1], [120, 8]));
  const vibra = aperta > 0 && aperta < 1 ? Math.sin(t * 60) * 4 : 0;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.subir - 0.1} top={440} tamanho={56}>⚡ PRA SUBIR <span style={{color: COR.amarelo}}>RÁPIDO</span></Titulo>
      {/* a prensa: duas chapas que fecham sobre o arquivo */}
      <div style={{position: 'absolute', left: 170, right: 170, top: 590 + 150 * aperta, height: 34, borderRadius: 10, background: 'linear-gradient(180deg, #FFD25E, #C99A2E)', boxShadow: '0 10px 30px rgba(0,0,0,.5)', zIndex: 3}} />
      <div style={{position: 'absolute', left: 170, right: 170, top: 1110 - 150 * aperta, height: 34, borderRadius: 10, background: 'linear-gradient(0deg, #FFD25E, #C99A2E)', boxShadow: '0 -10px 30px rgba(0,0,0,.5)', zIndex: 3}} />
      <div style={{position: 'absolute', left: 210, right: 210, top: 640 + 150 * aperta, height: 460 - 300 * aperta, translate: `${vibra}px 0px`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', borderRadius: 28, ...caixa, border: `4px solid ${aperta > 0.5 ? COR.vermelho : COR.ciano}`, overflow: 'hidden'}}>
        <div style={{fontSize: 110 - 50 * aperta}}>🎬</div>
        <div>
          <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 34, color: COR.cinza}}>seu-video.mp4</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 72, color: aperta > 0.5 ? COR.vermelho : COR.branco}}>{mb} MB</div>
        </div>
      </div>
      <Carimbo t={t} de={M.arquivo - 0.05} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1180)}>🗜️ COMPRIMIDO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): o chefe do Instagram já admitiu (fonte na tela) ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.proprio - 0.15, M.entao - 0.15);
  if (!st) return null;
  const fonte = mola(t, M.chefe - 0.1, 11, 210);
  const post = mola(t, M.video2 - 0.1, 12, 200);
  const views = Math.round(interpolate(t, [M.pouca - 0.05, M.pouca + 0.5], [0, 87], clamp));
  const cai = prog(t, M.qual2 - 0.05, 0.5, suave);
  return (
    <AbsoluteFill style={st}>
      {fonte > 0.01 && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 440, padding: '22px 28px', borderRadius: 26, ...caixa, border: `4px solid ${COR.amarelo}`, opacity: fonte, translate: `0px ${(1 - fonte) * -50}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.amarelo, letterSpacing: 2}}>📰 FONTE</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco, marginTop: 6}}>Adam Mosseri, chefe do Instagram</div>
          <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 28, color: COR.cinza, marginTop: 4}}>perguntas e respostas no Instagram · out/2024</div>
        </div>
      )}
      <Etiqueta t={t} de={M.admitiu - 0.1} cor={COR.amarelo} style={{left: 680, top: 410, rotate: '4deg'}}>🗣️ admitiu</Etiqueta>
      {post > 0.01 && (
        <div style={{position: 'absolute', left: 150, top: 690, display: 'flex', gap: 34, alignItems: 'center', opacity: post, translate: `${(1 - post) * -120}px 0px`}}>
          <div style={{borderRadius: 26, overflow: 'hidden', border: '4px solid rgba(255,255,255,.3)'}}>
            <Quadro q={1 - 0.85 * cai} largura={270} altura={400} t={t} />
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
            <div style={{opacity: t >= M.pouca - 0.1 ? 1 : 0, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco}}>👁️ {views}<div style={{fontFamily: INTER, fontWeight: 600, fontSize: 26, color: COR.cinza}}>visualizações</div></div>
            <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
              <div style={{padding: '10px 18px', borderRadius: 14, border: `4px solid ${cai > 0.5 ? COR.vermelho : COR.verde}`, fontFamily: MONT, fontWeight: 900, fontSize: 40, color: cai > 0.5 ? COR.vermelho : COR.verde}}>{cai > 0.5 ? 'SD' : 'HD'}</div>
              {cai > 0.5 && <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: COR.vermelho}}>↓</div>}
            </div>
          </div>
        </div>
      )}
      <Etiqueta t={t} de={M.pode - 0.1} cor={COR.amarelo} style={{left: 160, top: 1130}}>⚠️ pode aparecer em qualidade mais baixa</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (3): então o seu tem que sair do celular no máximo ----------

const Porque3: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.entao - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const sobe = prog(t, M.sair - 0.1, 0.7, saida);
  const nivel = interpolate(t, [M.sair, M.maximo + 0.2], [0.3, 1], clamp);
  const max = mola(t, M.maximo - 0.05, 10, 230);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 390, top: 480, fontSize: 90, opacity: sobe * (1 - prog(t, M.maximo, 0.3)), translate: `0px ${-120 * sobe}px`}}>⬆️</div>
      <div style={{position: 'absolute', left: 360, top: 560, borderRadius: 30, overflow: 'hidden', border: `5px solid ${COR.verde}`, boxShadow: `0 0 50px ${COR.verde}55`}}>
        <Quadro q={1} largura={300} altura={440} t={t} />
      </div>
      <Medidor nivel={nivel} rotulo="📤 QUALIDADE NO ENVIO" texto={nivel >= 0.99 ? 'MÁX' : undefined} style={{top: 1050}} />
      {max > 0.01 && (
        <div style={{position: 'absolute', ...centro(1180), opacity: max, scale: String(interpolate(max, [0, 1], [1.7, 1])), rotate: `${-3 + (1 - max) * 8}deg`}}>
          <Pilula cor={COR.verde} tamanho={48} fundo="linear-gradient(135deg, #18B37A, #2EE59D)">📤 SAI NO MÁXIMO</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: liga "Enviar na mais alta qualidade" (tela de configurações recriada) ----------

const Linha: React.FC<{icone: string; texto: string; destaque?: number; seta?: boolean; children?: React.ReactNode}> = ({icone, texto, destaque = 0, seta = false, children}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '24px 26px', borderRadius: 18, background: `rgba(62,198,255,${0.2 * destaque})`, border: `3px solid rgba(62,198,255,${destaque})`}}>
    <div style={{fontSize: 40}}>{icone}</div>
    <div style={{flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 32, color: COR.branco}}>{texto}</div>
    {seta && <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 40, color: COR.cinza}}>›</div>}
    {children}
  </div>
);

const Chave: React.FC<{ligada: number}> = ({ligada}) => (
  <div style={{width: 110, height: 62, borderRadius: 99, background: ligada > 0.5 ? COR.verde : 'rgba(255,255,255,.22)', position: 'relative', flexShrink: 0, boxShadow: ligada > 0.5 ? `0 0 30px ${COR.verde}` : 'none'}}>
    <div style={{position: 'absolute', top: 6, left: 6 + 48 * ligada, width: 50, height: 50, borderRadius: 99, background: '#fff'}} />
  </div>
);

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const tela = mola(t, M.config - 0.1, 12, 200);
  const marca = prog(t, M.uso - 0.05, 0.25);
  // depois de "mídia", a tela desliza para a página de dentro
  const entra = prog(t, M.midia + 0.25, 0.4, suave);
  const ligada = prog(t, M.ativa + 0.05, 0.25, suave);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Titulo t={t} de={M.chave - 0.1} top={575} tamanho={44}>🔑 LIGA A <span style={{color: COR.amarelo}}>CHAVE ESCONDIDA</span></Titulo>
      {tela > 0.01 && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 670, height: 480, borderRadius: 34, overflow: 'hidden', background: '#0B0F1C', border: '4px solid rgba(255,255,255,.18)', opacity: tela, translate: `0px ${(1 - tela) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
          <div style={{position: 'absolute', inset: 0, padding: 26, translate: `${-920 * entra}px 0px`}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.branco, marginBottom: 18}}>⚙️ Configurações</div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
              <Linha icone="🔔" texto="Notificações" seta />
              <Linha icone="🔒" texto="Privacidade da conta" seta />
              <Linha icone="📶" texto="Uso de dados e qualidade da mídia" seta destaque={marca} />
              <Linha icone="♿" texto="Acessibilidade" seta />
            </div>
          </div>
          <div style={{position: 'absolute', inset: 0, padding: 26, translate: `${920 * (1 - entra)}px 0px`}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco, marginBottom: 18}}>‹ Uso de dados e qualidade</div>
            <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.cinza, margin: '10px 4px 12px'}}>Qualidade do envio</div>
            <Linha icone="📤" texto="Enviar na mais alta qualidade" destaque={t >= M.ativa - 0.2 ? 1 : 0}>
              <Chave ligada={ligada} />
            </Linha>
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 24, lineHeight: 1.35, color: COR.cinza, margin: '16px 6px'}}>O nome pode mudar um pouco conforme a versão do app.</div>
          </div>
        </div>
      )}
      <Toque t={t} de={M.uso - 0.3} toque={M.uso + 0.25} x={800} y={970} />
      <Toque t={t} de={M.ativa - 0.45} toque={M.ativa + 0.05} x={850} y={860} />
      <Carimbo t={t} de={M.desligada - 0.1} cor={COR.amarelo} tamanho={44} rot={-4} style={centro(1190)}>⚠️ VEM DESLIGADA</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: nunca posta o vídeo que passou pelo WhatsApp; posta o original da galeria ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const fluxo = mola(t, M.nunca - 0.1, 12, 200);
  const passa = prog(t, M.whats - 0.2, 0.6, suave);
  const amassa = prog(t, M.esmaga - 0.05, 0.4, suave);
  const troca = prog(t, M.posta2 - 0.15, 0.3, suave);
  const galeria = mola(t, M.posta2 - 0.05, 12, 200);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {fluxo > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: fluxo * (1 - troca), scale: String(1 + 0.2 * troca), filter: `blur(${14 * troca}px)`}}>
          <div style={{position: 'absolute', left: 70, top: 640, borderRadius: 22, overflow: 'hidden', border: `4px solid ${COR.verde}`}}>
            <Quadro q={1} largura={220} altura={330} t={t} />
          </div>
          <div style={{position: 'absolute', left: 70, width: 228, top: 990, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.verde}}>120 MB</div>
          <div style={{position: 'absolute', left: 318, top: 760, fontSize: 60, color: COR.cinza, opacity: passa}}>➜</div>
          <div style={{position: 'absolute', left: 400, top: 700, width: 260, padding: '26px 18px', borderRadius: 30, background: '#1F8F4E', textAlign: 'center', opacity: mola(t, M.whats - 0.2, 11, 220), boxShadow: '0 20px 50px rgba(0,0,0,.5)'}}>
            <div style={{fontSize: 70}}>💬</div>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: '#fff'}}>WhatsApp</div>
          </div>
          <div style={{position: 'absolute', left: 680, top: 760, fontSize: 60, color: COR.cinza, opacity: passa}}>➜</div>
          {passa > 0.5 && (
            <>
              <div style={{position: 'absolute', left: 770, top: 640 + 60 * amassa, borderRadius: 22, overflow: 'hidden', border: `4px solid ${COR.vermelho}`, scale: `1 ${1 - 0.35 * amassa}`}}>
                <Quadro q={1 - 0.2 * passa - 0.75 * amassa} largura={220} altura={330} t={t} />
              </div>
              <div style={{position: 'absolute', left: 770, width: 228, top: 990, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.vermelho}}>{Math.round(interpolate(amassa, [0, 1], [120, 6]))} MB</div>
            </>
          )}
          <Carimbo t={t} de={M.esmaga - 0.05} cor={COR.vermelho} tamanho={48} rot={-5} style={centro(1110)}>🗜️ ESMAGADO ✕</Carimbo>
        </div>
      )}
      {galeria > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: galeria}}>
          <div style={{position: 'absolute', left: 150, right: 150, top: 600, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, padding: 14, borderRadius: 28, background: '#0B0F1C', border: '4px solid rgba(255,255,255,.18)'}}>
            {Array.from({length: 6}, (_, i) => {
              const certo = i === 0;
              const ok = certo && t >= M.original - 0.1;
              return (
                <div key={i} style={{position: 'relative', height: 220, borderRadius: 12, overflow: 'hidden', outline: ok ? `6px solid ${COR.verde}` : 'none', outlineOffset: -6, scale: String(ok ? 1.04 : 1), zIndex: ok ? 2 : 1}}>
                  {certo ? <Quadro q={1} largura={248} altura={220} t={t} /> : <div style={{width: '100%', height: '100%', background: ['#3B4A7A', '#6B4A5C', '#2E5E58', '#5C5A3A', '#4A3B6B'][i - 1]}} />}
                  {certo && <div style={{position: 'absolute', right: 10, bottom: 8, fontFamily: INTER, fontWeight: 700, fontSize: 22, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,.8)'}}>▶ 0:32</div>}
                </div>
              );
            })}
          </div>
          <Etiqueta t={t} de={M.original - 0.1} cor={COR.verde} style={{left: 110, top: 1110}}>🎬 ARQUIVO ORIGINAL ✓</Etiqueta>
          <Etiqueta t={t} de={M.galeria - 0.1} cor={COR.ciano} style={{left: 560, top: 1110}}>🖼️ DIRETO DA GALERIA</Etiqueta>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fecho: o vídeo chega no feed do jeito que você gravou ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.falando - 0.15);
  if (!st) return null;
  const ok = mola(t, M.pronto - 0.05, 10, 230);
  const igual = mola(t, M.feed - 0.1, 10, 230);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(430), opacity: ok, scale: String(interpolate(ok, [0, 1], [1.6, 1]))}}>
        <Pilula cor={COR.verde} tamanho={54}>PRONTO ✓</Pilula>
      </div>
      <Celular q={1} t={t} rotulo="🎥 GRAVOU" cor={COR.verde} largura={290} style={{left: 110, top: 560, opacity: mola(t, M.pronto, 12, 200)}} />
      <Celular q={1} t={t} rotulo="📲 NO FEED" cor={COR.verde} largura={290} style={{left: 650, top: 560, opacity: mola(t, M.chega - 0.1, 12, 200)}} />
      {igual > 0.01 && <div style={{position: 'absolute', left: 495, top: 780, fontFamily: MONT, fontWeight: 900, fontSize: 110, color: COR.verde, opacity: igual, scale: String(interpolate(igual, [0, 1], [2, 1]))}}>=</div>}
      <Carimbo t={t} de={M.gravou - 0.1} cor={COR.verde} tamanho={46} rot={-4} style={centro(1150)}>GRAVOU = POSTOU ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: gravar já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.falando - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.gravar - 0.1, 11, 220);
  const b = mola(t, M.postar2 - 0.1, 11, 220);
  const linha = (e: number, cor: string, icone: string, verbo: string, resto: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 36px', borderRadius: 32, ...caixa, border: `4px solid ${cor}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
      <div style={{fontSize: 90}}>{icone}</div>
      <div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '🎬', 'GRAVAR?', 'já deu trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o Reels do bolo de pote na quinta, 19h.';
const LEGENDA_POST = 'Bolo de pote saindo agora! Comenta "EU" pra reservar 🍫';

const RostoPost: React.FC = () => (
  <svg width={116} height={128} viewBox="0 0 200 220">
    <circle cx={100} cy={82} r={86} fill="#1C1210" />
    <path d="M 10 220 Q 20 170 100 166 Q 180 170 190 220 Z" fill={COR.azul} />
    <rect x={84} y={150} width={32} height={30} fill="#6B3F26" />
    <ellipse cx={100} cy={112} rx={58} ry={66} fill="#7A4A2E" />
    <path d="M 78 150 Q 100 166 122 150" stroke="#3A1E12" strokeWidth={5} fill="#3A1E12" strokeLinecap="round" />
  </svg>
);

const Ponte2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.digo1 - 0.15, T.b - 0.1);
  if (!st) return null;
  const logo = mola(t, M.digo1 - 0.1, 11, 190);
  const sug = mola(t, M.sugere - 0.1, 12, 200);
  const pronto = mola(t, M.escreve2 - 0.1, 12, 200);
  const agenda = mola(t, M.agenda - 0.1, 10, 230);
  const aprovado = t >= M.aprova + 0.12;
  const site = mola(t, M.site - 0.1, 10, 230);
  const acessa = mola(t, M.acessa - 0.12, 10, 230);
  const bio = mola(t, M.link - 0.15, 10, 230);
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
          {digitar(t, M.sugere, M.escreve2 - 0.15, SUGESTAO)}
          {t < M.escreve2 - 0.15 && <Cursor t={t} />}
        </div>
      </div>
      {pronto > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 790, padding: 30, ...caixa, border: `4px solid ${COR.verde}`, opacity: pronto * (1 - 0.5 * acessa), translate: `0px ${(1 - pronto) * 80}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.verde, letterSpacing: 2}}>POST PRONTO</div>
          <div style={{marginTop: 14, display: 'flex', gap: 20, alignItems: 'center'}}>
            <div style={{position: 'relative', width: 120, height: 190, borderRadius: 16, overflow: 'hidden', background: 'linear-gradient(180deg, #CDBB9F, #A8977E)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
              <RostoPost />
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,.6)'}}>▶</div>
            </div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 30, lineHeight: 1.3, color: COR.branco, minHeight: 80}}>
                {digitar(t, M.legenda - 0.1, M.agenda - 0.2, LEGENDA_POST)}
                {t >= M.legenda - 0.1 && t < M.agenda - 0.2 && <Cursor t={t} />}
              </div>
              {agenda > 0.01 && (
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 quinta, 19h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ quinta, 19h' : 'Aprovar'}
          </div>
        </div>
      )}
      <Toque t={t} de={M.agenda + 0.1} toque={M.aprova} x={540} y={1125} />
      {acessa > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1190, display: 'flex', justifyContent: 'center', opacity: acessa, scale: String(interpolate(acessa, [0, 1], [1.7, 1])), rotate: `${-3 + (1 - acessa) * 8}deg`, zIndex: 6}}>
          <Pilula cor={COR.verde} tamanho={56} fundo="linear-gradient(135deg, #18B37A, #2EE59D)">👉 ACESSA O DIGO</Pilula>
        </div>
      )}
      {bio > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', opacity: bio, scale: String(interpolate(bio, [0, 1], [1.7, 1])), rotate: `${3 - (1 - bio) * 8}deg`, zIndex: 6}}>
          <Pilula cor={COR.ciano} tamanho={56} fundo="linear-gradient(135deg, #2F7BFF, #1FB5E8 60%, #2EE59D)">🔗 LINK NA BIO</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fechamento: seguir (mesmo CTA e mesmo clipe do 015) ----------

const B1 = M.segue + 0.2;
const B2 = M.toda - 0.2;

const CartaoResumo: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.b, B1 - 0.02, 0);
  if (!st) return null;
  return (
    <AbsoluteFill style={{...st, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: 820, padding: '34px 40px', borderRadius: 36, ...caixa, marginTop: -260}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: COR.ciano, marginBottom: 18}}>📤 POSTA SEM PERDER</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>🔘 Liga "Enviar na mais alta qualidade"<br />🎬 Posta o original, nunca o do WhatsApp</div>
      </div>
    </AbsoluteFill>
  );
};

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
      <Revelacao t={t} />
      <Flagra t={t} />
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Porque3 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Fecho t={t} />
      <Ponte1 t={t} />
      <Ponte2 t={t} />
      <CardVoz t={t} />
      <Marcador t={t} />
      <CartaoResumo t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura: os dois celulares, o envio e a lupa
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'pop', em: 0.12, volume: 0.4},
  {som: 'tecla', em: 0.3, volume: 0.3},
  {som: 'impacto', em: 0.95, volume: 0.45},
  {som: 'pop', em: M.quase, volume: 0.35},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: M.postar0 - 0.05, volume: 0.6},
  // Porquê
  {som: 'pop', em: M.subir - 0.1, volume: 0.4},
  {som: 'risco', em: M.comprime - 0.05, volume: 0.45},
  {som: 'impacto', em: M.arquivo - 0.05, volume: 0.5},
  {som: 'swoosh', em: M.proprio - 0.3, volume: 0.4},
  {som: 'pop', em: M.chefe - 0.1, volume: 0.45},
  {som: 'pop', em: M.admitiu - 0.1, volume: 0.35},
  {som: 'whoosh_in', em: M.video2 - 0.15, volume: 0.35},
  {som: 'tique', em: M.pouca, volume: 0.4},
  {som: 'risco', em: M.baixa - 0.1, volume: 0.45},
  {som: 'pop', em: M.pode - 0.1, volume: 0.3},
  {som: 'swoosh', em: M.entao - 0.3, volume: 0.35},
  {som: 'whoosh_in', em: M.sair - 0.15, volume: 0.35},
  {som: 'ding', em: M.maximo - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.chave - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.config - 0.15, volume: 0.35},
  {som: 'toque', em: M.uso + 0.25, volume: 0.6},
  {som: 'whoosh_in', em: M.midia + 0.2, volume: 0.35},
  {som: 'toque', em: M.ativa + 0.05, volume: 0.65},
  {som: 'ding', em: M.ativa + 0.15, volume: 0.5},
  {som: 'impacto', em: M.desligada - 0.1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.nunca - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.whats - 0.2, volume: 0.4},
  {som: 'risco', em: M.esmaga - 0.05, volume: 0.5},
  {som: 'impacto', em: M.esmaga, volume: 0.45},
  {som: 'swoosh', em: M.posta2 - 0.3, volume: 0.35},
  {som: 'ding', em: M.original - 0.1, volume: 0.5},
  {som: 'pop', em: M.galeria - 0.1, volume: 0.4},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'pop', em: M.chega - 0.1, volume: 0.35},
  {som: 'impacto', em: M.feed - 0.1, volume: 0.4},
  {som: 'ding', em: M.gravou - 0.1, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.falando - 0.15, volume: 0.4},
  {som: 'pop', em: M.gravar - 0.1, volume: 0.4},
  {som: 'pop', em: M.postar2 - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.digo1 - 0.1, volume: 0.45},
  {som: 'pop', em: M.site - 0.1, volume: 0.45},
  {som: 'tecla', em: M.sugere, volume: 0.35},
  {som: 'pop', em: M.escreve2 - 0.1, volume: 0.4},
  {som: 'tecla', em: M.legenda, volume: 0.35},
  {som: 'pop', em: M.agenda - 0.1, volume: 0.4},
  {som: 'toque', em: M.aprova, volume: 0.6},
  {som: 'ding', em: M.aprova + 0.12, volume: 0.55},
  {som: 'impacto', em: M.acessa - 0.12, volume: 0.5},
  {som: 'pop', em: M.link - 0.15, volume: 0.45},
  // CTA
  {som: 'pop', em: T.b + 0.1, volume: 0.4},
  {som: 'swoosh', em: B1, volume: 0.4},
  {som: 'toque', em: M.digo, volume: 0.7},
  {som: 'ding', em: M.digo + 0.05, volume: 0.5},
  {som: 'impacto', em: B2, volume: 0.5},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: [
    // Até "mas" a abertura (galeria × feed) cobre a Luísa, o começo congelado e o momento artificial «mas».
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.1, 1.14], punch: true},
    {de: M.piora + 0.03, modo: 'cheia', escala: [1.2, 1.24], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o carimbo "GRAVOU = POSTOU" já diz o que ela fala
    [M.gravou - 0.1, M.falando - 0.15],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acessa - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'piora': COR.vermelho, 'comprime': COR.vermelho, 'baixa.': COR.vermelho, 'máximo.': COR.verde, 'desligada.': COR.amarelo, 'WhatsApp.': COR.vermelho, 'esmaga': COR.vermelho, 'original,': COR.verde, 'galeria.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
