import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 043 · Esse erro faz quem assiste achar que você não sabe do que está falando.
// A muleta ("é…", "tipo", "né") entre uma frase e outra soa como dúvida: parece que você está procurando a resposta.
// Abertura (o balão de fala enchendo de muleta) → o porquê (as muletas entre as frases; o medidor de certeza caindo)
// → dica 1: troca a muleta pelo silêncio → dica 2: grava uma frase por vez e corta o pedaço ruim → menos muleta, mais certeza →
// ponte: o Digo Social é um site; acessa o Digo → CTA de seguir.
// Sem crédito extra: tudo animação (código-base: 042 roupa listrada).

const T = TRECHOS;
const aquele = em('aquele');
const M = {
  assiste: em('assiste'),
  achar: em('achar'),
  sabe: em('sabe'),
  falando: em('falando'),
  erro2: em('erro', T.meio),
  muleta: em('muleta', T.meio),
  e: em('é', aquele),
  tipo: em('tipo'),
  ne: em('né'),
  entre: em('entre'),
  outra: em('outra'),
  cada: em('cada'),
  duvida: em('dúvida'),
  procurando: em('procurando'),
  passa: em('passa'),
  primeira: em('primeira', T.meio),
  troca: em('troca'),
  silencio: em('silêncio'),
  branco: em('branco'),
  fecha: em('fecha'),
  respira1: em('respira'),
  meioSeg: em('meio'),
  calado: em('calado'),
  certeza1: em('certeza'),
  segunda: em('segunda'),
  grava: em('grava'),
  vez: em('vez'),
  engasgou: em('engasgou'),
  para: em('para'),
  respira2: em('respira', em('para')),
  comeca: em('começa'),
  novo: em('novo'),
  cortar: em('cortar'),
  ruim: em('ruim'),
  pronto: em('pronto'),
  menos: em('menos'),
  certeza2: em('certeza', em('pronto')),
  falar: em('falar'),
  postar: em('postar'),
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

// ---------- Peças comuns (iguais ao 042) ----------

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

// ---------- Peças do 043: a muleta (balãozinho vermelho), a fala em blocos e o medidor de certeza ----------

const Muleta: React.FC<{t: number; de: number; texto: string; tamanho?: number; style?: React.CSSProperties}> = ({t, de, texto, tamanho = 64, style}) => {
  const mola = useMola();
  const e = mola(t, de, 9, 250);
  if (e <= 0.01) return null;
  const balanca = Math.sin((t - de) * 6) * 3;
  return (
    <div style={{position: 'absolute', opacity: e, scale: String(interpolate(e, [0, 1], [1.9, 1])), rotate: `${balanca + (1 - e) * 12}deg`, ...style}}>
      <div style={{position: 'relative', padding: `${tamanho * 0.22}px ${tamanho * 0.45}px`, borderRadius: tamanho * 0.5, background: 'rgba(40,6,12,.94)', border: `${Math.max(3, tamanho * 0.07)}px solid ${COR.vermelho}`, fontFamily: MONT, fontWeight: 900, fontSize: tamanho, color: COR.vermelho, whiteSpace: 'nowrap', boxShadow: `0 0 34px ${COR.vermelho}55`}}>
        {texto}
        <div style={{position: 'absolute', left: tamanho * 0.5, bottom: -tamanho * 0.28, width: tamanho * 0.42, height: tamanho * 0.42, background: 'rgba(40,6,12,.94)', borderRight: `${Math.max(3, tamanho * 0.07)}px solid ${COR.vermelho}`, borderBottom: `${Math.max(3, tamanho * 0.07)}px solid ${COR.vermelho}`, rotate: '45deg'}} />
      </div>
    </div>
  );
};

// Um pedaço da fala: frase (azul), muleta (vermelha) ou pausa (verde, vazia). `largura` anima a troca.
type Pedaco = {tipo: 'frase' | 'muleta' | 'pausa'; texto: string; largura: number; opacidade?: number};

const Trilha: React.FC<{pedacos: Pedaco[]; style?: React.CSSProperties}> = ({pedacos, style}) => (
  <div style={{position: 'absolute', display: 'flex', alignItems: 'center', gap: 10, ...style}}>
    {pedacos.map((p, i) => {
      const cor = p.tipo === 'frase' ? COR.azul : p.tipo === 'muleta' ? COR.vermelho : COR.verde;
      return (
        <div
          key={i}
          style={{
            width: p.largura, height: 104, borderRadius: 22, flexShrink: 0, overflow: 'hidden', opacity: p.opacidade ?? 1,
            background: p.tipo === 'frase' ? 'linear-gradient(135deg, #2F7BFF, #1FB5E8)' : p.tipo === 'muleta' ? 'rgba(60,8,16,.95)' : 'rgba(5,40,20,.6)',
            border: p.tipo === 'frase' ? 'none' : `4px ${p.tipo === 'pausa' ? 'dashed' : 'solid'} ${cor}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: MONT, fontWeight: 900, fontSize: 34, color: p.tipo === 'muleta' ? COR.vermelho : COR.branco, whiteSpace: 'nowrap',
          }}
        >
          {p.texto}
        </div>
      );
    })}
  </div>
);

const Medidor: React.FC<{nivel: number; style?: React.CSSProperties}> = ({nivel, style}) => {
  const cor = nivel < 0.4 ? COR.vermelho : nivel < 0.7 ? COR.amarelo : COR.verde;
  return (
    <div style={{position: 'absolute', left: 120, right: 120, ...style}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco, marginBottom: 12}}>
        <span>💪 CERTEZA</span>
        <span style={{color: cor}}>{Math.round(nivel * 100)}%</span>
      </div>
      <div style={{height: 40, borderRadius: 99, background: 'rgba(255,255,255,.12)', border: '3px solid rgba(255,255,255,.25)', overflow: 'hidden'}}>
        <div style={{width: `${nivel * 100}%`, height: '100%', borderRadius: 99, background: cor, boxShadow: `0 0 30px ${cor}`}} />
      </div>
    </div>
  );
};

// ---------- Abertura: o balão de fala enchendo de muleta ----------

// Até a Luísa entrar, a abertura cobre o começo do clipe.
const A0 = M.assiste - 0.05;
const ABERTURA = [
  {texto: 'é…', de: 0.05, x: 130, y: 520, tam: 96},
  {texto: 'tipo…', de: 0.25, x: 560, y: 640, tam: 84},
  {texto: 'né?', de: 0.45, x: 210, y: 840, tam: 90},
  {texto: 'éé…', de: 0.62, x: 600, y: 1000, tam: 80},
  {texto: 'aí…', de: 0.78, x: 170, y: 1130, tam: 78},
];

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const afasta = prog(t, A0 - 0.3, 0.3, suave);
  const n = ABERTURA.filter((m) => t >= m.de).length;
  const conta = mola(t, ABERTURA[Math.max(0, n - 1)].de, 9, 260);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #2A0A14 0%, #05091A 70%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, scale: String(1 + 0.25 * afasta), filter: `blur(${14 * afasta}px)`}}>
        {ABERTURA.map((m) => (
          <Muleta key={m.texto} t={t} de={m.de} texto={m.texto} tamanho={m.tam} style={{left: m.x, top: m.y}} />
        ))}
      </div>
      <div style={{position: 'absolute', ...centro(1400)}}>
        <div style={{padding: '14px 30px', borderRadius: 20, background: 'rgba(20,4,8,.9)', border: `4px solid ${COR.vermelho}`, fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.branco, scale: String(1 + 0.15 * (1 - conta))}}>
          MULETAS: <span style={{color: COR.vermelho}}>{n}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Alerta: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0, 12, 200) * (1 - prog(t, T.meio - 0.15, 0.3));
  const pulso = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
  const texto = mola(t, M.sabe - 0.1, 11, 220);
  return (
    <>
      <AbsoluteFill style={{pointerEvents: 'none', boxShadow: `inset 0 0 ${140 * pulso}px rgba(255,40,60,${0.7 * e})`, border: `${8 * e}px solid rgba(255,77,94,${0.8 * pulso * e})`}} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 270, textAlign: 'center', opacity: texto * (1 - prog(t, T.meio - 0.15, 0.3)), scale: String(interpolate(texto, [0, 1], [1.6, 1])), zIndex: 7}}>
        <div style={{display: 'inline-block', padding: '14px 26px', borderRadius: 24, background: 'rgba(20,4,8,.88)', border: `4px solid ${COR.vermelho}`, boxShadow: `0 0 ${40 * pulso}px rgba(255,77,94,.6)`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: COR.branco}}>
            <span style={{scale: String(1 + 0.12 * pulso), display: 'inline-block'}}>🤔</span> NÃO SABE<br /><span style={{color: COR.vermelho}}>DO QUE FALA?</span>
          </div>
        </div>
      </div>
    </>
  );
};

const Flagra: React.FC<{t: number}> = ({t}) => {
  if (t < A0 || t >= T.meio + 0.1) return null;
  const e = 1 - prog(t, T.meio - 0.15, 0.25);
  return (
    <div style={{opacity: e}}>
      <Carimbo t={t} de={M.falando - 0.1} cor={COR.vermelho} tamanho={52} rot={-6} style={centro(1290)}>🗯️ É… TIPO… NÉ…</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🤫 SILÊNCIO', '🎬 FRASE POR FRASE'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): a muleta entre uma frase e outra ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.cada - 0.3);
  if (!st) return null;
  // em "entre uma frase e outra" as muletas descem para a trilha da fala
  const trilha = mola(t, M.entre - 0.1, 12, 200);
  const sobe = prog(t, M.entre - 0.1, 0.4, suave);
  const p = (tipo: Pedaco['tipo'], texto: string, largura: number): Pedaco => ({tipo, texto, largura});
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.erro2 - 0.1} top={440} tamanho={56}>O ERRO: <span style={{color: COR.vermelho}}>A MULETA</span></Titulo>
      <div style={{position: 'absolute', inset: 0, translate: `0px ${-120 * sobe}px`, scale: String(1 - 0.15 * sobe)}}>
        <Muleta t={t} de={M.e - 0.08} texto="é…" tamanho={88} style={{left: 140, top: 640}} />
        <Muleta t={t} de={M.tipo - 0.08} texto="tipo" tamanho={88} style={{left: 600, top: 700}} />
        <Muleta t={t} de={M.ne - 0.08} texto="né" tamanho={88} style={{left: 380, top: 870}} />
      </div>
      {trilha > 0.01 && (
        <div style={{opacity: trilha, translate: `${(1 - trilha) * 120}px 0px`}}>
          <Trilha pedacos={[p('frase', 'FRASE', 230), p('muleta', 'é…', 130), p('frase', 'FRASE', 230), p('muleta', 'né', 130), p('frase', '…', 120)]} style={{left: 70, top: 1010}} />
          <Etiqueta t={t} de={M.outra - 0.1} cor={COR.amarelo} style={{left: 300, top: 1150}}>↔️ entre uma frase e outra</Etiqueta>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): cada muleta soa como dúvida; a certeza cai e a pessoa passa ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.cada - 0.3, M.primeira - 0.15);
  if (!st) return null;
  const vira = t >= M.duvida - 0.05;
  const nivel = interpolate(t, [M.cada, M.duvida + 0.3, M.procurando, M.passa], [0.85, 0.45, 0.45, 0.12], clamp);
  const lupa = prog(t, M.procurando - 0.1, 0.3, saida);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.cada - 0.1} top={440} tamanho={50}>CADA MULETA = <span style={{color: COR.vermelho}}>❓ DÚVIDA</span></Titulo>
      <Muleta t={t} de={M.cada - 0.1} texto={vira ? '❓' : 'é…'} tamanho={84} style={{left: 140, top: 600}} />
      <Muleta t={t} de={M.cada + 0.05} texto={vira ? '❓' : 'tipo'} tamanho={84} style={{left: 440, top: 640}} />
      <Muleta t={t} de={M.cada + 0.2} texto={vira ? '❓' : 'né'} tamanho={84} style={{left: 760, top: 600}} />
      <Medidor nivel={nivel} style={{top: 830}} />
      {lupa > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: lupa, scale: String(0.8 + 0.2 * lupa)}}>
          <div style={{fontSize: 80, rotate: `${Math.sin(t * 5) * 14}deg`, translate: `${Math.sin(t * 3) * 30}px 0px`}}>🔍</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.branco}}>procurando a resposta…</div>
        </div>
      )}
      <Carimbo t={t} de={M.passa - 0.1} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1130)}>👆 PASSOU ✕</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: troca a muleta pelo silêncio ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  // em "troca" as muletas vermelhas viram pausas verdes, vazias
  const troca = prog(t, M.troca - 0.05, 0.5, suave);
  const nivel = interpolate(t, [M.primeira, M.certeza1 - 0.2, M.certeza1 + 0.4], [0.12, 0.3, 0.92], clamp);
  const lacuna = (texto: string): Pedaco => (troca < 0.5 ? {tipo: 'muleta', texto, largura: interpolate(troca, [0, 0.5], [130, 100])} : {tipo: 'pausa', texto: '🤫', largura: 100});
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Trilha pedacos={[{tipo: 'frase', texto: 'FRASE', largura: 230}, lacuna('é…'), {tipo: 'frase', texto: 'FRASE', largura: 230}, lacuna('né'), {tipo: 'frase', texto: 'FRASE', largura: 200}]} style={{left: 75, top: 580}} />
      <Carimbo t={t} de={M.silencio - 0.1} cor={COR.verde} tamanho={46} rot={-4} style={centro(730)}>🤫 SILÊNCIO ✓</Carimbo>
      <Etiqueta t={t} de={M.branco - 0.1} cor={COR.amarelo} style={{left: 60, top: 880}}>😶 deu branco?</Etiqueta>
      <Etiqueta t={t} de={M.fecha - 0.1} cor={COR.ciano} style={{left: 390, top: 880}}>🤐 fecha a boca</Etiqueta>
      <Etiqueta t={t} de={M.respira1 - 0.1} cor={COR.ciano} style={{left: 740, top: 880}}>🌬️ respira</Etiqueta>
      <Etiqueta t={t} de={M.meioSeg - 0.1} cor={COR.verde} style={{left: 400, top: 990}}>⏱️ ½ segundo</Etiqueta>
      {t >= M.calado - 0.2 && <Medidor nivel={nivel} style={{top: 1110}} />}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: grava uma frase por vez; a tomada que engasgou sai no corte ----------

const Tomada: React.FC<{t: number; de: number; n: number; texto: string; ruim?: boolean; corte?: number; style?: React.CSSProperties}> = ({t, de, n, texto, ruim = false, corte = 0, style}) => {
  const mola = useMola();
  const e = mola(t, de, 11, 220);
  if (e <= 0.01) return null;
  const cor = ruim ? COR.vermelho : COR.verde;
  return (
    <div style={{position: 'absolute', left: 90, right: 90, height: 110, opacity: e * (1 - corte), translate: `${(1 - e) * 160 + corte * 900}px 0px`, rotate: `${corte * 12}deg`, ...style}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, height: '100%', padding: '0 28px', borderRadius: 24, ...caixa, border: `4px solid ${cor}`}}>
        <div style={{fontSize: 52}}>🎬</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.cinza, width: 150}}>TAKE {n}</div>
        <div style={{flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 34, color: COR.branco}}>{texto}</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: cor}}>{ruim ? '✕' : '✓'}</div>
      </div>
    </div>
  );
};

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const corte = prog(t, M.cortar + 0.1, 0.45, suave);
  // as tomadas de baixo sobem para fechar o buraco
  const fecha = prog(t, M.cortar + 0.45, 0.35, suave);
  const tesoura = prog(t, M.cortar - 0.1, 0.4, saida);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Titulo t={t} de={M.grava - 0.1} top={560} tamanho={46}>🎬 UMA <span style={{color: COR.amarelo}}>FRASE</span> POR VEZ</Titulo>
      <Tomada t={t} de={M.vez - 0.1} n={1} texto="frase 1" style={{top: 680}} />
      <Tomada t={t} de={M.engasgou - 0.1} n={2} texto="frase 2… é… 😵" ruim corte={corte} style={{top: 810}} />
      <Tomada t={t} de={M.comeca - 0.1} n={3} texto="frase 2 de novo" style={{top: 940 - 130 * fecha}} />
      <Etiqueta t={t} de={M.para - 0.1} cor={COR.amarelo} style={{left: 110, top: 1080 - 130 * fecha}}>⏸️ para</Etiqueta>
      <Etiqueta t={t} de={M.respira2 - 0.1} cor={COR.ciano} style={{left: 340, top: 1080 - 130 * fecha}}>🌬️ respira</Etiqueta>
      <Etiqueta t={t} de={M.comeca - 0.1} cor={COR.verde} style={{left: 640, top: 1080 - 130 * fecha}}>🔁 de novo</Etiqueta>
      {tesoura > 0.01 && t < M.cortar + 0.6 && (
        <div style={{position: 'absolute', top: 790, left: interpolate(tesoura, [0, 1], [-120, 860]), fontSize: 110, rotate: '-90deg', opacity: 1 - prog(t, M.cortar + 0.4, 0.2), filter: 'drop-shadow(0 10px 20px rgba(0,0,0,.6))', zIndex: 6}}>✂️</div>
      )}
      <Carimbo t={t} de={M.ruim - 0.1} cor={COR.verde} tamanho={44} rot={-4} style={centro(1150)}>✂️ CORTA O RUIM ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Fecho: menos muleta, mais certeza ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.falar - 0.15);
  if (!st) return null;
  const ok = mola(t, M.pronto - 0.05, 10, 230);
  const zera = Math.round(interpolate(t, [M.menos - 0.05, M.menos + 0.6], [5, 0], clamp));
  const nivel = interpolate(t, [M.certeza2 - 0.2, M.certeza2 + 0.4], [0.5, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(440), opacity: ok, scale: String(interpolate(ok, [0, 1], [1.6, 1]))}}>
        <Pilula cor={COR.verde} tamanho={54}>PRONTO ✓</Pilula>
      </div>
      {t >= M.menos - 0.1 && (
        <div style={{position: 'absolute', ...centro(620)}}>
          <div style={{padding: '18px 36px', borderRadius: 24, background: zera ? 'rgba(20,4,8,.9)' : 'rgba(5,40,20,.95)', border: `5px solid ${zera ? COR.vermelho : COR.verde}`, fontFamily: MONT, fontWeight: 900, fontSize: 64, color: COR.branco}}>
            MULETAS: <span style={{color: zera ? COR.vermelho : COR.verde}}>{zera}</span>
          </div>
        </div>
      )}
      {t >= M.certeza2 - 0.3 && <Medidor nivel={nivel} style={{top: 830}} />}
      <Carimbo t={t} de={M.certeza2 - 0.05} cor={COR.verde} tamanho={44} rot={-4} style={centro(1010)}>💪 MAIS CERTEZA ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: falar pra câmera já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.falar - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.falar - 0.1, 11, 220);
  const b = mola(t, M.postar - 0.1, 11, 220);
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
        {linha(a, COR.amarelo, '🎙️', 'FALAR?', 'já deu trabalho ✓')}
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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.ciano, marginBottom: 18}}>🎙️ FALA SEM MULETA</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>🤫 Troca o "é…", o "tipo" e o "né" pelo silêncio<br />🎬 Grava uma frase por vez e corta o pedaço ruim</div>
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
      <Alerta t={t} />
      <Flagra t={t} />
      <Porque1 t={t} />
      <Porque2 t={t} />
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
  // Abertura: um pop por muleta
  ...ABERTURA.map((m): Evento => ({som: 'pop', em: m.de, volume: 0.4})),
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.sabe - 0.1, volume: 0.4},
  {som: 'impacto', em: M.falando - 0.1, volume: 0.65},
  // Porquê
  {som: 'pop', em: M.erro2 - 0.1, volume: 0.4},
  {som: 'pop', em: M.e - 0.08, volume: 0.45},
  {som: 'pop', em: M.tipo - 0.08, volume: 0.45},
  {som: 'pop', em: M.ne - 0.08, volume: 0.45},
  {som: 'whoosh_in', em: M.entre - 0.15, volume: 0.35},
  {som: 'swoosh', em: M.cada - 0.3, volume: 0.4},
  {som: 'risco', em: M.duvida - 0.05, volume: 0.4},
  {som: 'pop', em: M.procurando - 0.1, volume: 0.35},
  {som: 'impacto', em: M.passa - 0.1, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'whoosh_in', em: M.troca - 0.1, volume: 0.35},
  {som: 'ding', em: M.silencio - 0.1, volume: 0.5},
  {som: 'pop', em: M.branco - 0.1, volume: 0.35},
  {som: 'pop', em: M.fecha - 0.1, volume: 0.35},
  {som: 'pop', em: M.respira1 - 0.1, volume: 0.35},
  {som: 'tique', em: M.meioSeg - 0.1, volume: 0.5},
  {som: 'ding', em: M.certeza1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.grava - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.vez - 0.15, volume: 0.35},
  {som: 'impacto', em: M.engasgou - 0.1, volume: 0.4},
  {som: 'pop', em: M.para - 0.1, volume: 0.35},
  {som: 'pop', em: M.respira2 - 0.1, volume: 0.35},
  {som: 'whoosh_in', em: M.comeca - 0.15, volume: 0.35},
  {som: 'risco', em: M.cortar, volume: 0.5},
  {som: 'ding', em: M.ruim - 0.1, volume: 0.5},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'tique', em: M.menos, volume: 0.4},
  {som: 'tique', em: M.menos + 0.3, volume: 0.4},
  {som: 'ding', em: M.certeza2 - 0.05, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.falar - 0.15, volume: 0.4},
  {som: 'pop', em: M.postar - 0.1, volume: 0.4},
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
    // Até "assiste" a abertura (o balão de muletas) cobre a Luísa e o começo congelado do clipe.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.1, 1.14], punch: true},
    // O punch-in (com tremor) entra em cima do momento artificial «achar que» (1,56–1,75 s no sincronia.md).
    {de: M.achar + 0.03, modo: 'cheia', escala: [1.2, 1.24], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o carimbo "MAIS CERTEZA" já diz o que ela fala
    [M.certeza2 - 0.1, M.falar - 0.15],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acessa - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'é...': COR.vermelho, 'tipo,': COR.vermelho, 'né...': COR.vermelho, 'muleta.': COR.vermelho, 'dúvida.': COR.vermelho, 'passa.': COR.vermelho, 'silêncio.': COR.verde, 'certeza.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
