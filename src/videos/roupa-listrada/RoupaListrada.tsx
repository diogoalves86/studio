import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 042 · Esse erro faz quem assiste achar que o seu vídeo travou.
// Gravar com roupa listrada ou estampa miudinha: a câmera do celular não dá conta de tanta linha junta e a roupa treme e faz ondas (moiré).
// Abertura (a camisa listrada ondulando e o vídeo "carregando") → o porquê (tecidos; a grade do sensor por cima das listras; as ondas)
// → dica 1: roupa lisa, cor sólida → dica 2: cor que contraste com a parede → quem assiste volta a olhar pra você →
// ponte: o Digo Social é um site; acessa o Digo → CTA de seguir.
// Sem crédito extra: tudo animação (código-base: 041 lente suja).

const T = TRECHOS;
const M = {
  assiste: em('assiste'),
  achar: em('achar'),
  video: em('vídeo'),
  travou: em('travou'),
  erro2: em('erro', T.meio),
  listrada: em('listrada'),
  estampa: em('estampa'),
  miudinha: em('miudinha'),
  camera: em('câmera'),
  conta: em('conta'),
  linha: em('linha'),
  junta: em('junta'),
  tremer: em('tremer'),
  ondas: em('ondas'),
  primeira: em('primeira', T.meio),
  troca: em('troca'),
  lisa: em('lisa'),
  solida: em('sólida'),
  listra: em('listra', em('sólida')),
  estampinha: em('estampinha'),
  segunda: em('segunda'),
  contraste: em('contraste'),
  clara1: em('clara'),
  escura1: em('escura'),
  parede2: em('parede', em('escura')),
  clara2: em('clara', em('parede', em('escura'))),
  pronto: em('pronto'),
  volta: em('volta'),
  olhar: em('olhar'),
  escolher: em('escolher'),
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

// ---------- Peças comuns (iguais ao 041) ----------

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

// ---------- O tecido: listra fina (com `moire`, as ondas coloridas passam por cima), bolinha miúda ou liso ----------

type Tecido = 'listra' | 'bolinha' | 'liso';

// Desenha o tecido dentro de qualquer forma (a camisa, a amostra). `moire` (0→1) liga as ondas; `grade` mostra os pixels do sensor.
const Pano: React.FC<{t: number; tecido: Tecido; cor?: string; fundo?: string; passo?: number; moire?: number; grade?: number; style?: React.CSSProperties}> = ({t, tecido, cor = '#11182E', fundo = '#F2F2F2', passo = 14, moire = 0, grade = 0, style}) => {
  const base: React.CSSProperties =
    tecido === 'listra'
      ? {backgroundImage: `repeating-linear-gradient(0deg, ${cor} 0px, ${cor} ${passo / 2}px, ${fundo} ${passo / 2}px, ${fundo} ${passo}px)`}
      : tecido === 'bolinha'
        ? {backgroundColor: fundo, backgroundImage: `radial-gradient(${cor} ${passo * 0.22}px, transparent ${passo * 0.26}px)`, backgroundSize: `${passo}px ${passo}px`}
        : {background: cor};
  return (
    <div style={{position: 'absolute', overflow: 'hidden', ...style}}>
      <AbsoluteFill style={base} />
      {moire > 0.01 && (
        <>
          {/* a mesma listra levemente girada: a interferência vira faixas que andam */}
          <div style={{position: 'absolute', inset: '-40%', opacity: 0.55 * moire, rotate: `${3 + 2.2 * Math.sin(t * 2.4)}deg`, backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,.9) 0px, rgba(0,0,0,.9) ${passo / 2}px, transparent ${passo / 2}px, transparent ${passo}px)`}} />
          {/* as ondas coloridas que o celular inventa */}
          <div style={{position: 'absolute', inset: '-40%', opacity: 0.6 * moire, mixBlendMode: 'color', rotate: '-24deg', backgroundImage: 'repeating-linear-gradient(90deg, #FF4D5E 0px, #FFD25E 60px, #2EE59D 120px, #3EC6FF 180px, #B36BFF 240px, #FF4D5E 300px)', translate: `${(t * 160) % 300}px 0px`}} />
        </>
      )}
      {grade > 0.01 && <AbsoluteFill style={{opacity: grade, backgroundImage: 'linear-gradient(rgba(62,198,255,.95) 2px, transparent 2px), linear-gradient(90deg, rgba(62,198,255,.95) 2px, transparent 2px)', backgroundSize: `${passo * 1.7}px ${passo * 1.7}px`}} />}
    </div>
  );
};

// ---------- A pessoa de frente: a camisa é um Pano recortado no formato do tronco ----------

const TRONCO = 'polygon(4% 100%, 9% 40%, 22% 14%, 38% 4%, 50% 18%, 62% 4%, 78% 14%, 91% 40%, 96% 100%)';

const Pessoa: React.FC<{t: number; w: number; tecido: Tecido; corRoupa?: string; moire?: number; style?: React.CSSProperties}> = ({t, w, tecido, corRoupa, moire = 0, style}) => {
  const fala = Math.abs(Math.sin(t * 9));
  return (
    <div style={{position: 'absolute', width: w, height: w * 1.15, ...style}}>
      <Pano t={t} tecido={tecido} cor={corRoupa} passo={Math.max(6, w * 0.03)} moire={moire} style={{left: 0, top: w * 0.62, width: w, height: w * 0.53, clipPath: TRONCO}} />
      <svg width={w} height={w * 0.75} viewBox="0 0 200 150" style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={100} cy={62} r={58} fill="#1C1210" />
        <circle cx={52} cy={52} r={26} fill="#1C1210" />
        <circle cx={148} cy={52} r={26} fill="#1C1210" />
        <rect x={86} y={110} width={28} height={30} fill="#6B3F26" />
        <ellipse cx={100} cy={82} rx={42} ry={48} fill="#7A4A2E" />
        <path d="M 72 66 Q 82 62 92 66" stroke="#1C1210" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <path d="M 108 66 Q 118 62 128 66" stroke="#1C1210" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <ellipse cx={83} cy={78} rx={9} ry={7} fill="#fff" />
        <ellipse cx={117} cy={78} rx={9} ry={7} fill="#fff" />
        <circle cx={83} cy={79} r={4.5} fill="#1C1210" />
        <circle cx={117} cy={79} r={4.5} fill="#1C1210" />
        <path d="M 97 86 Q 100 96 105 93" stroke="#5A3220" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        <ellipse cx={100} cy={106} rx={11} ry={3 + 5 * fala} fill="#3A1E12" />
      </svg>
    </div>
  );
};

// ---------- O vídeo gravado: a pessoa na frente da parede; `carregando` põe o círculo de "travou" ----------

const Tela: React.FC<{t: number; w?: number; parede?: string; tecido?: Tecido; corRoupa?: string; moire?: number; carregando?: number; verde?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({t, w = 380, parede = '#C9CED8', tecido = 'listra', corRoupa, moire = 0, carregando = 0, verde = 0, style, children}) => {
  const h = (w * 16) / 9;
  const f = w / 440;
  const brilhoV = verde * (0.6 + 0.4 * Math.abs(Math.sin(t * 4)));
  return (
    <div style={{position: 'absolute', width: w, height: h, borderRadius: 44 * f, border: `${10 * f}px solid ${verde > 0.01 ? COR.verde : '#1B2238'}`, background: parede, overflow: 'hidden', boxShadow: `0 40px 90px rgba(0,0,0,.55), 0 0 ${70 * brilhoV}px rgba(46,229,157,${0.7 * brilhoV})`, ...style}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.72, bottom: 0, background: 'rgba(0,0,0,.18)'}} />
      <Pessoa t={t} w={w * 0.86} tecido={tecido} corRoupa={corRoupa} moire={moire} style={{left: w * 0.07, top: h - w * 0.86 * 1.15}} />
      {carregando > 0.01 && (
        <AbsoluteFill style={{background: `rgba(0,0,0,${0.35 * carregando})`, alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 120 * f, height: 120 * f, borderRadius: 999, border: `${12 * f}px solid rgba(255,255,255,.25)`, borderTopColor: '#fff', rotate: `${t * 400}deg`, opacity: carregando}} />
        </AbsoluteFill>
      )}
      {children}
    </div>
  );
};

const PALCO = {left: 350, top: 560};
const centro = (top: number): React.CSSProperties => ({left: 0, right: 0, top, display: 'flex', justifyContent: 'center'});

// ---------- Abertura: a camisa listrada tremendo e o vídeo "carregando" ----------

// Até a Luísa entrar, a abertura cobre o começo do clipe.
const A0 = M.assiste - 0.05;

const Abertura: React.FC<{t: number}> = ({t}) => {
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const afasta = prog(t, A0 - 0.3, 0.3, suave);
  const tranco = Math.sin(t * 50) * 6;
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: '#05091A', overflow: 'hidden'}}>
      <div style={{scale: String(1 + 0.25 * afasta), filter: `blur(${14 * afasta}px)`, translate: `${tranco}px 0px`}}>
        <Tela t={t} w={600} moire={0.7 + 0.3 * prog(t, 0, 0.6)} carregando={prog(t, 0.3, 0.3)} style={{left: 240, top: 330}} />
      </div>
      <Etiqueta t={t} de={0.15} cor={COR.vermelho} style={{left: 330, top: 1420}}>〰️ A ROUPA TREME</Etiqueta>
    </AbsoluteFill>
  );
};

const Alerta: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0, 12, 200) * (1 - prog(t, T.meio - 0.15, 0.3));
  const pulso = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
  const texto = mola(t, M.achar - 0.1, 11, 220);
  return (
    <>
      <AbsoluteFill style={{pointerEvents: 'none', boxShadow: `inset 0 0 ${140 * pulso}px rgba(255,40,60,${0.7 * e})`, border: `${8 * e}px solid rgba(255,77,94,${0.8 * pulso * e})`}} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 270, textAlign: 'center', opacity: texto * (1 - prog(t, T.meio - 0.15, 0.3)), scale: String(interpolate(texto, [0, 1], [1.6, 1])), zIndex: 7}}>
        <div style={{display: 'inline-block', padding: '14px 26px', borderRadius: 24, background: 'rgba(20,4,8,.88)', border: `4px solid ${COR.vermelho}`, boxShadow: `0 0 ${40 * pulso}px rgba(255,77,94,.6)`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: COR.branco}}>
            <span style={{scale: String(1 + 0.12 * pulso), display: 'inline-block'}}>⚠️</span> O VÍDEO<br /><span style={{color: COR.vermelho}}>TRAVOU?</span>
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
      <Carimbo t={t} de={M.travou - 0.1} cor={COR.vermelho} tamanho={52} rot={-6} style={centro(1290)}>〰️ ROUPA TREMENDO</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['👕 ROUPA LISA', '🎨 CONTRASTE'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): listra fina e estampa miudinha ----------

const Amostra: React.FC<{t: number; de: number; tecido: Tecido; nome: string; style: React.CSSProperties}> = ({t, de, tecido, nome, style}) => {
  const mola = useMola();
  const e = mola(t, de, 11, 210);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', width: 380, opacity: e, scale: String(0.7 + 0.3 * e), rotate: `${(1 - e) * 10}deg`, ...style}}>
      <div style={{position: 'relative', width: 380, height: 380, borderRadius: 36, overflow: 'hidden', border: '6px solid rgba(255,255,255,.85)', boxShadow: '0 30px 70px rgba(0,0,0,.5)'}}>
        <Pano t={t} tecido={tecido} passo={12} moire={0} style={{inset: 0}} />
      </div>
      <div style={{marginTop: 18, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.branco}}>{nome}</div>
    </div>
  );
};

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.meio, M.camera - 0.3);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.erro2 - 0.1} top={440} tamanho={50}>O ERRO: <span style={{color: COR.vermelho}}>LINHA FINA</span></Titulo>
      <Amostra t={t} de={M.listrada - 0.1} tecido="listra" nome="〰️ listrada" style={{left: 90, top: 590}} />
      <Amostra t={t} de={M.estampa - 0.1} tecido="bolinha" nome="🔹 estampa miúda" style={{left: 610, top: 590}} />
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): a grade do sensor não dá conta de tanta linha; a roupa treme e faz ondas ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.camera - 0.3, M.primeira - 0.15);
  if (!st) return null;
  const grade = prog(t, M.conta - 0.1, 0.35);
  const aperta = prog(t, M.linha - 0.1, 0.5, suave);
  const moire = prog(t, M.tremer - 0.1, 0.5, saida);
  const tremor = moire * Math.sin(t * 40) * 5;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.camera - 0.1} top={440} tamanho={46}>📱 A CÂMERA <span style={{color: COR.amarelo}}>NÃO DÁ CONTA</span></Titulo>
      <div style={{position: 'absolute', left: 190, top: 570, width: 700, height: 600, borderRadius: 40, overflow: 'hidden', border: '6px solid rgba(255,255,255,.85)', boxShadow: '0 40px 90px rgba(0,0,0,.55)', translate: `${tremor}px 0px`}}>
        <Pano t={t} tecido="listra" passo={interpolate(aperta, [0, 1], [26, 9])} moire={moire} grade={grade * (1 - 0.6 * moire)} style={{inset: 0}} />
      </div>
      <Etiqueta t={t} de={M.conta - 0.1} cor={COR.ciano} style={{left: 40, top: 610}}>🟦 pixels<br />do celular</Etiqueta>
      <Etiqueta t={t} de={M.linha - 0.1} cor={COR.amarelo} style={{left: 760, top: 1060}}>〰️ linha<br />demais</Etiqueta>
      <Carimbo t={t} de={M.ondas - 0.1} cor={COR.vermelho} tamanho={46} rot={-4} style={centro(1200)}>🌈 ONDAS NA TELA</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: troca por uma roupa lisa, cor sólida, sem listra e sem estampinha ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const trocou = t >= M.lisa - 0.05;
  const flash = Math.max(0, 1 - Math.abs(t - (M.lisa - 0.05)) * 6);
  const brilho = prog(t, M.solida - 0.2, 0.3, saida);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Tela t={t} tecido={trocou ? 'liso' : 'listra'} corRoupa={trocou ? '#1E4FB8' : undefined} moire={trocou ? 0 : 0.8} verde={brilho} style={{...PALCO, top: 540, scale: String(1 + 0.05 * flash)}}>
        {flash > 0.01 && <AbsoluteFill style={{background: `rgba(255,255,255,${0.8 * flash})`}} />}
      </Tela>
      <Etiqueta t={t} de={M.troca - 0.1} cor={COR.ciano} style={{left: 40, top: 580}}>🔁 troca<br />de roupa</Etiqueta>
      <Carimbo t={t} de={M.solida - 0.1} cor={COR.verde} tamanho={44} rot={-4} style={centro(1110)}>👕 COR SÓLIDA ✓</Carimbo>
      <Etiqueta t={t} de={M.listra - 0.1} cor={COR.vermelho} style={{left: 90, top: 1250}}>〰️ listra ✕</Etiqueta>
      <Etiqueta t={t} de={M.estampinha - 0.1} cor={COR.vermelho} style={{left: 580, top: 1250}}>🔹 estampinha ✕</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: cor que contraste com a parede (clara × escura) ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const a = mola(t, M.clara1 - 0.1, 12, 200);
  const b = mola(t, M.parede2 - 0.1, 12, 200);
  const rotulo = (txt: React.ReactNode, e: number) => <div style={{marginTop: 18, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 30, lineHeight: 1.2, color: COR.branco, opacity: e}}>{txt}</div>;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {t >= M.contraste - 0.2 && <Titulo t={t} de={M.contraste - 0.1} top={560} tamanho={46}>🎨 <span style={{color: COR.amarelo}}>CONTRASTE</span> COM A PAREDE</Titulo>}
      <div style={{position: 'absolute', left: 90, top: 660, width: 420, opacity: a, translate: `${(1 - a) * -80}px 0px`}}>
        <div style={{position: 'relative', height: 500}}>
          <Tela t={t} w={280} parede="#EDE6D8" tecido="liso" corRoupa={t >= M.escura1 - 0.05 ? '#0E1530' : '#E4DCCB'} verde={prog(t, M.escura1, 0.3)} style={{left: 70, top: 0}} />
        </div>
        {rotulo(<>PAREDE CLARA<br /><span style={{color: COR.verde}}>ROUPA ESCURA ✓</span></>, prog(t, M.escura1 - 0.1, 0.25))}
      </div>
      <div style={{position: 'absolute', left: 570, top: 660, width: 420, opacity: b, translate: `${(1 - b) * 80}px 0px`}}>
        <div style={{position: 'relative', height: 500}}>
          <Tela t={t} w={280} parede="#1A2238" tecido="liso" corRoupa={t >= M.clara2 - 0.05 ? '#F3EEE2' : '#141B30'} verde={prog(t, M.clara2, 0.3)} style={{left: 70, top: 0}} />
        </div>
        {rotulo(<>PAREDE ESCURA<br /><span style={{color: COR.verde}}>ROUPA CLARA ✓</span></>, prog(t, M.clara2 - 0.1, 0.25))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Fecho: quem assiste volta a olhar pra você ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.escolher - 0.15);
  if (!st) return null;
  const ok = mola(t, M.pronto - 0.05, 10, 230);
  // o olho de quem assiste sai da camisa e sobe até o rosto
  const sobe = prog(t, M.volta - 0.05, 0.5, suave);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(440), opacity: ok, scale: String(interpolate(ok, [0, 1], [1.6, 1]))}}>
        <Pilula cor={COR.verde} tamanho={54}>PRONTO ✓</Pilula>
      </div>
      <Tela t={t} tecido="liso" corRoupa="#1E4FB8" verde={sobe} style={PALCO} />
      <div style={{position: 'absolute', left: 520, top: interpolate(sobe, [0, 1], [1080, 780]), fontSize: 90, opacity: mola(t, M.pronto, 12, 200), rotate: `${-10 + 10 * sobe}deg`, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,.6))'}}>👁️</div>
      <Carimbo t={t} de={M.olhar - 0.1} cor={COR.verde} tamanho={40} rot={-4} style={centro(1200)}>👀 OLHANDO PRA VOCÊ ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: escolher a roupa já deu trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.escolher - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.escolher - 0.1, 11, 220);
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
        {linha(a, COR.amarelo, '👕', 'A ROUPA?', 'já deu trabalho ✓')}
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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.ciano, marginBottom: 18}}>👕 ROUPA QUE NÃO TREME</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>✓ Lisa, cor sólida: sem listra, sem estampinha<br />🎨 Contraste: parede clara, roupa escura (e vice-versa)</div>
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
  // Abertura
  {som: 'swoosh', em: 0, volume: 0.5},
  {som: 'pop', em: 0.15, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.achar - 0.1, volume: 0.4},
  {som: 'impacto', em: M.travou - 0.1, volume: 0.65},
  // Porquê
  {som: 'pop', em: M.erro2 - 0.1, volume: 0.4},
  {som: 'pop', em: M.listrada - 0.1, volume: 0.4},
  {som: 'pop', em: M.estampa - 0.1, volume: 0.4},
  {som: 'swoosh', em: M.camera - 0.3, volume: 0.4},
  {som: 'risco', em: M.conta - 0.1, volume: 0.4},
  {som: 'pop', em: M.linha - 0.1, volume: 0.35},
  {som: 'whoosh_in', em: M.tremer - 0.1, volume: 0.35},
  {som: 'impacto', em: M.ondas - 0.1, volume: 0.5},
  // Dicas
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.troca - 0.1, volume: 0.35},
  {som: 'whoosh_in', em: M.lisa - 0.15, volume: 0.4},
  {som: 'ding', em: M.solida - 0.1, volume: 0.5},
  {som: 'pop', em: M.listra - 0.1, volume: 0.35},
  {som: 'pop', em: M.estampinha - 0.1, volume: 0.35},
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.contraste - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.clara1 - 0.15, volume: 0.35},
  {som: 'ding', em: M.escura1, volume: 0.4},
  {som: 'whoosh_in', em: M.parede2 - 0.15, volume: 0.35},
  {som: 'ding', em: M.clara2, volume: 0.45},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'whoosh_in', em: M.volta - 0.1, volume: 0.35},
  {som: 'ding', em: M.olhar - 0.1, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.escolher - 0.15, volume: 0.4},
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
    // Até "assiste" a abertura (a camisa tremendo) cobre a Luísa e o começo congelado do clipe.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.1, 1.14], punch: true},
    {de: M.video - 0.3, modo: 'cheia', escala: [1.2, 1.24], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o carimbo "OLHANDO PRA VOCÊ" já diz o que ela fala
    [M.olhar - 0.1, M.escolher - 0.15],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acessa - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'travou.': COR.vermelho, 'listrada': COR.vermelho, 'miudinha.': COR.vermelho, 'ondas': COR.vermelho, 'lisa,': COR.verde, 'sólida,': COR.verde, 'contraste': COR.amarelo, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
