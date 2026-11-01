import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 041 · Esse erro faz quem assiste achar que o seu celular é ruim.
// Gravar com a lente suja: a gordura do dedo cobre a lente, a luz espalha, a imagem fica leitosa e toda luz ganha um borrão.
// Abertura (um vídeo leitoso, com halo na lâmpada) → o porquê (a lente ganha a digital; a luz espalha na tela) → dica 1: pano de
// óculos antes de gravar (camiseta e papel deixam fiapo) → dica 2: o teste da lâmpada → o mesmo celular, antes × depois →
// ponte: o Digo Social é um site; acessa o Digo → CTA de seguir.
// Sem crédito extra: tudo animação (código-base: 040 final arrastado).

const T = TRECHOS;
const M = {
  assiste: em('assiste'),
  achar: em('achar'),
  celular: em('celular'),
  ruim: em('ruim'),
  erro2: em('erro', T.meio),
  suja: em('suja'),
  vive: em('vive'),
  mao: em('mão'),
  bolso: em('bolso'),
  gordura: em('gordura'),
  cobre: em('cobre'),
  espalha: em('espalha'),
  leitosa: em('leitosa'),
  borrao: em('borrão'),
  primeira: em('primeira', T.meio),
  limpa1: em('limpa', T.meio),
  pano: em('pano'),
  oculos: em('óculos'),
  camiseta: em('camiseta'),
  papel: em('papel'),
  fiapo: em('fiapo'),
  segunda: em('segunda'),
  aponta: em('aponta'),
  lampada: em('lâmpada'),
  brilho: em('brilho'),
  limpa3: em('limpa', em('espalhado')),
  novo: em('novo'),
  pronto: em('pronto'),
  mesmo: em('mesmo'),
  nova: em('nova'),
  depois: em('depois'),
  postar: em('postar'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve2: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova', em('agenda')),
  acessa: em('acesse', em('agenda')),
  link: em('link'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 040) ----------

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

// ---------- A pessoa de frente (mesmo traço do 040) ----------

const Rosto: React.FC<{sorriso?: number; w?: number}> = ({sorriso = 0, w = 540}) => {
  const s = Math.max(0, sorriso);
  const olho = (cx: number) => (
    <g key={cx}>
      <ellipse cx={cx} cy={108} rx={14} ry={10 + 1.5 * s} fill="#fff" />
      <circle cx={cx} cy={109} r={6.5} fill="#1C1210" />
      <circle cx={cx + 3} cy={106} r={2.6} fill="#fff" />
    </g>
  );
  const b = 90 - 3 * s;
  return (
    <svg width={w} height={w * 1.1} viewBox="0 0 200 220">
      <circle cx={100} cy={82} r={86} fill="#1C1210" />
      <circle cx={34} cy={66} r={34} fill="#1C1210" />
      <circle cx={166} cy={66} r={34} fill="#1C1210" />
      <path d="M 10 220 Q 20 170 100 166 Q 180 170 190 220 Z" fill={COR.azul} />
      <rect x={84} y={150} width={32} height={30} fill="#6B3F26" />
      <ellipse cx={100} cy={112} rx={58} ry={66} fill="#7A4A2E" />
      <path d={`M 62 ${b + 2} Q 76 ${b - 4} 90 ${b}`} stroke="#1C1210" strokeWidth={5.5} fill="none" strokeLinecap="round" />
      <path d={`M 110 ${b} Q 124 ${b - 4} 138 ${b + 2}`} stroke="#1C1210" strokeWidth={5.5} fill="none" strokeLinecap="round" />
      {olho(76)}
      {olho(124)}
      <path d="M 96 120 Q 100 134 106 130" stroke="#5A3220" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M ${82 - 4 * s} 150 Q 100 ${150 + 16 * sorriso} ${118 + 4 * s} 150`} stroke="#3A1E12" strokeWidth={5} fill={sorriso > 0.5 ? '#3A1E12' : 'none'} strokeLinecap="round" />
    </svg>
  );
};

// ---------- O vídeo gravado: `nevoa` deixa a imagem leitosa; `halo` espalha a luz da lâmpada; `raios` mostra a luz se espalhando ----------

const Tela: React.FC<{t: number; w?: number; style?: React.CSSProperties; nevoa?: number; halo?: number; raios?: number; verde?: number}> = ({t, w = 380, style, nevoa = 0, halo = 0, raios = 0, verde = 0}) => {
  const h = (w * 16) / 9;
  const f = w / 440;
  const lx = w * 0.78;
  const ly = h * 0.16;
  const brilhoV = verde * (0.6 + 0.4 * Math.abs(Math.sin(t * 4)));
  return (
    <div style={{position: 'absolute', width: w, height: h, borderRadius: 44 * f, border: `${10 * f}px solid ${verde > 0.01 ? COR.verde : '#1B2238'}`, background: '#000', overflow: 'hidden', boxShadow: `0 40px 90px rgba(0,0,0,.55), 0 0 ${70 * brilhoV}px rgba(46,229,157,${0.7 * brilhoV})`, ...style}}>
      <div style={{position: 'absolute', inset: 0, filter: `contrast(${1 - 0.5 * nevoa}) saturate(${1 - 0.45 * nevoa}) brightness(${1 + 0.12 * nevoa}) blur(${3.2 * nevoa * f}px)`}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #3B4A6B, #2A3550)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.66, bottom: 0, background: '#1E2740'}} />
        {/* quadro na parede e a lâmpada */}
        <div style={{position: 'absolute', left: w * 0.1, top: h * 0.12, width: w * 0.28, height: w * 0.2, border: `${5 * f}px solid #C9A06A`, background: '#5E7FB0'}} />
        <div style={{position: 'absolute', left: lx - 2 * f, top: 0, width: 4 * f, height: ly - 16 * f, background: '#111'}} />
        <div style={{position: 'absolute', left: lx - 22 * f, top: ly - 22 * f, width: 44 * f, height: 44 * f, borderRadius: 99, background: '#FFF6C8', boxShadow: `0 0 ${30 * f}px #FFE58A`}} />
        <div style={{position: 'absolute', left: w * 0.15, top: h * 0.4}}>
          <Rosto sorriso={0.5 + 0.3 * Math.abs(Math.sin(t * 6))} w={w * 0.7} />
        </div>
      </div>
      {/* película leitosa e o borrão em volta da luz */}
      {nevoa > 0.01 && <AbsoluteFill style={{background: `radial-gradient(circle at 60% 40%, rgba(255,255,255,${0.42 * nevoa}), rgba(230,235,245,${0.28 * nevoa}) 70%)`}} />}
      {halo > 0.01 && (
        <div style={{position: 'absolute', left: lx, top: ly, width: (80 + 300 * halo) * f, height: (80 + 300 * halo) * f, borderRadius: 999, translate: '-50% -50%', background: 'radial-gradient(circle, rgba(255,246,200,.95) 0%, rgba(255,229,138,.55) 30%, rgba(255,229,138,0) 70%)', opacity: halo}} />
      )}
      {raios > 0.01 &&
        Array.from({length: 10}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: lx, top: ly, width: (60 + 340 * raios) * f, height: 5 * f, borderRadius: 99, transformOrigin: '0 50%', rotate: `${i * 36 + t * 12}deg`, background: 'linear-gradient(90deg, rgba(255,240,180,.9), rgba(255,240,180,0))', opacity: raios}} />
        ))}
    </div>
  );
};

// ---------- A lente de perto: `sujeira` (0→1) é a digital e a gordura por cima do vidro ----------

const Lente: React.FC<{t: number; sujeira: number; tamanho?: number; style?: React.CSSProperties}> = ({t, sujeira, tamanho = 460, style}) => {
  const r = tamanho / 2;
  return (
    <div style={{position: 'absolute', width: tamanho + 120, height: tamanho + 120, borderRadius: 120, background: 'linear-gradient(145deg, #2A3352, #121933)', boxShadow: '0 40px 90px rgba(0,0,0,.55), inset 0 0 0 4px rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}>
      <div style={{position: 'relative', width: tamanho, height: tamanho, borderRadius: 999, background: 'radial-gradient(circle at 50% 50%, #0B0F22 0%, #0B0F22 30%, #1B2B5A 48%, #0A0E20 60%, #3A4670 64%, #0A0E20 70%)', border: '14px solid #8C97B8', boxShadow: 'inset 0 0 40px rgba(0,0,0,.8)', overflow: 'hidden'}}>
        {/* reflexo do vidro limpo */}
        <div style={{position: 'absolute', left: r * 0.35, top: r * 0.25, width: r * 0.5, height: r * 0.3, borderRadius: 999, background: 'rgba(255,255,255,.55)', rotate: '-30deg', filter: 'blur(6px)', opacity: 1 - 0.7 * sujeira}} />
        {/* película de gordura */}
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 40% 55%, rgba(235,225,200,.7), rgba(235,225,200,.25) 60%, rgba(235,225,200,.4))', opacity: sujeira, filter: 'blur(4px)'}} />
        {/* a digital */}
        <svg width={tamanho} height={tamanho} viewBox="0 0 200 200" style={{position: 'absolute', left: -14, top: -14, opacity: sujeira, rotate: '18deg'}}>
          {Array.from({length: 9}, (_, i) => (
            <ellipse key={i} cx={96} cy={104} rx={10 + i * 8} ry={14 + i * 10} fill="none" stroke="rgba(255,250,235,.7)" strokeWidth={2.6} strokeDasharray={i % 2 ? '18 7' : '30 5'} />
          ))}
        </svg>
      </div>
    </div>
  );
};

// O pano de óculos esfregando a lente em círculos.
const Pano: React.FC<{t: number; de: number; ate: number; cx: number; cy: number}> = ({t, de, ate, cx, cy}) => {
  const o = interpolate(t, [de - 0.2, de, ate, ate + 0.3], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  const a = (t - de) * 11;
  const raio = 70;
  return (
    <div style={{position: 'absolute', left: cx - 130 + Math.cos(a) * raio, top: cy - 100 + Math.sin(a) * raio, width: 260, height: 200, borderRadius: 50, background: 'repeating-linear-gradient(45deg, #9FD8FF, #9FD8FF 12px, #84C8F5 12px, #84C8F5 24px)', boxShadow: '0 20px 50px rgba(0,0,0,.45)', opacity: o, rotate: `${-12 + 8 * Math.sin(a)}deg`, zIndex: 3}} />
  );
};

const PALCO = {left: 350, top: 560};
const centro = (top: number): React.CSSProperties => ({left: 0, right: 0, top, display: 'flex', justifyContent: 'center'});

// ---------- Abertura: um vídeo leitoso, com borrão na lâmpada ----------

// Até a Luísa entrar, a abertura cobre o começo do clipe.
const A0 = M.assiste - 0.05;

const Abertura: React.FC<{t: number}> = ({t}) => {
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const afasta = prog(t, A0 - 0.3, 0.3, suave);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: '#05091A', overflow: 'hidden'}}>
      <div style={{scale: String(1 + 0.25 * afasta), filter: `blur(${14 * afasta}px)`}}>
        <Tela t={t} w={600} nevoa={0.75 + 0.25 * prog(t, 0, 0.6)} halo={0.6 + 0.4 * prog(t, 0, 0.8)} style={{left: 240, top: 330}} />
      </div>
      <Etiqueta t={t} de={0.15} cor={COR.vermelho} style={{left: 340, top: 1420}}>🌫️ TUDO EMBAÇADO</Etiqueta>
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
            <span style={{scale: String(1 + 0.12 * pulso), display: 'inline-block'}}>📱</span> CELULAR<br /><span style={{color: COR.vermelho}}>RUIM?</span>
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
      <Carimbo t={t} de={M.ruim - 0.1} cor={COR.vermelho} tamanho={52} rot={-6} style={centro(1290)}>🌫️ IMAGEM LEITOSA</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🕶️ PANO DE ÓCULOS', '💡 TESTE DA LÂMPADA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): mão e bolso; a gordura do dedo cobre a lente ----------

const SUJA = [M.mao, M.bolso, M.gordura, M.cobre];
const sujeira = (t: number) => 0.15 + SUJA.reduce((s, m) => s + 0.2125 * prog(t, m - 0.05, 0.3, saida), 0);

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.meio, M.espalha - 0.3);
  if (!st) return null;
  // cada toque (mão, bolso) dá um tranco na lente
  const tranco = [M.mao, M.bolso].reduce((s, m) => s + Math.max(0, 1 - Math.abs(t - m) * 5), 0);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.erro2 - 0.1} top={440} tamanho={50}>O ERRO: <span style={{color: COR.vermelho}}>LENTE SUJA</span></Titulo>
      <Lente t={t} sujeira={t < M.suja - 0.1 ? 0 : sujeira(t)} tamanho={380} style={{left: 290, top: 560, translate: `${12 * tranco * Math.sin(t * 60)}px 0px`}} />
      <Etiqueta t={t} de={M.mao - 0.1} cor={COR.amarelo} style={{left: 60, top: 1090}}>✋ na mão</Etiqueta>
      <Etiqueta t={t} de={M.bolso - 0.1} cor={COR.amarelo} style={{left: 690, top: 1090}}>👖 no bolso</Etiqueta>
      <Carimbo t={t} de={M.gordura - 0.1} cor={COR.vermelho} tamanho={44} rot={-4} style={centro(1190)}>🫆 GORDURA DO DEDO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): a luz espalha, a imagem fica leitosa e toda luz ganha um borrão em volta ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.espalha - 0.3, M.primeira - 0.15);
  if (!st) return null;
  const raios = prog(t, M.espalha - 0.05, 0.5, saida);
  const nevoa = prog(t, M.leitosa - 0.1, 0.5);
  const halo = prog(t, M.borrao - 0.1, 0.5, saida);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.espalha - 0.1} top={440} tamanho={52}>A LUZ <span style={{color: COR.amarelo}}>ESPALHA</span></Titulo>
      <Tela t={t} nevoa={nevoa} halo={halo} raios={raios * (1 - 0.6 * halo)} style={PALCO} />
      <Etiqueta t={t} de={M.leitosa - 0.1} cor={COR.vermelho} style={{left: 40, top: 760}}>🥛 imagem<br />leitosa</Etiqueta>
      <Etiqueta t={t} de={M.borrao - 0.1} cor={COR.vermelho} style={{left: 770, top: 640}}>💡 borrão<br />em volta</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: antes de gravar, limpa a lente com um pano de óculos; camiseta e papel deixam fiapo ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const limpa = prog(t, M.limpa1, M.camiseta - M.limpa1 - 0.1, suave);
  const brilho = prog(t, M.camiseta - 0.2, 0.3, saida);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Lente t={t} sujeira={1 - limpa} tamanho={380} style={{left: 270, top: 580, boxShadow: `0 40px 90px rgba(0,0,0,.55), 0 0 ${80 * brilho}px rgba(46,229,157,${0.6 * brilho})`}} />
      <Pano t={t} de={M.limpa1} ate={M.camiseta - 0.3} cx={540} cy={830} />
      <Etiqueta t={t} de={M.limpa1 - 0.1} cor={COR.ciano} style={{left: 40, top: 560}}>🎬 antes de<br />gravar</Etiqueta>
      <Carimbo t={t} de={M.oculos - 0.1} cor={COR.verde} tamanho={44} rot={-4} style={centro(1110)}>🕶️ PANO DE ÓCULOS ✓</Carimbo>
      <Etiqueta t={t} de={M.camiseta - 0.1} cor={COR.vermelho} style={{left: 90, top: 1250}}>👕 camiseta ✕</Etiqueta>
      <Etiqueta t={t} de={M.papel - 0.1} cor={COR.vermelho} style={{left: 600, top: 1250}}>🧻 papel ✕</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: aponta a câmera pra uma lâmpada; brilho espalhado = limpa de novo ----------

const Visor: React.FC<{t: number; espalha: number; nitido: number; lampada: number; style?: React.CSSProperties}> = ({t, espalha, nitido, lampada, style}) => {
  const w = 560;
  const h = 700;
  const canto = (x: number, y: number, rot: number) => <div key={`${x}${y}`} style={{position: 'absolute', left: x, top: y, width: 60, height: 60, borderTop: '6px solid #fff', borderLeft: '6px solid #fff', rotate: `${rot}deg`, opacity: 0.8}} />;
  const tamanhoHalo = 140 + 480 * espalha * (1 - nitido);
  return (
    <div style={{position: 'absolute', width: w, height: h, borderRadius: 40, background: '#04060F', border: '10px solid #1B2238', overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,.55)', ...style}}>
      {canto(40, 40, 0)}
      {canto(w - 120, 40, 90)}
      {canto(w - 120, h - 120, 180)}
      {canto(40, h - 120, 270)}
      <div style={{position: 'absolute', left: 30, top: 30, display: 'flex', alignItems: 'center', gap: 10, fontFamily: INTER, fontWeight: 700, fontSize: 26, color: '#fff', marginLeft: 70}}>
        <div style={{width: 18, height: 18, borderRadius: 99, background: COR.vermelho, opacity: Math.round(t * 2) % 2 ? 1 : 0.3}} /> REC
      </div>
      {lampada > 0.01 && (
        <>
          <div style={{position: 'absolute', left: w / 2, top: h / 2, width: tamanhoHalo, height: tamanhoHalo, borderRadius: 999, translate: '-50% -50%', background: 'radial-gradient(circle, rgba(255,246,200,.95) 0%, rgba(255,229,138,.5) 30%, rgba(255,229,138,0) 70%)', opacity: lampada}} />
          {espalha * (1 - nitido) > 0.01 &&
            Array.from({length: 12}, (_, i) => (
              <div key={i} style={{position: 'absolute', left: w / 2, top: h / 2, width: 300 * espalha * (1 - nitido), height: 6, borderRadius: 99, transformOrigin: '0 50%', rotate: `${i * 30 + t * 10}deg`, background: 'linear-gradient(90deg, rgba(255,240,180,.85), rgba(255,240,180,0))'}} />
            ))}
          <div style={{position: 'absolute', left: w / 2 - 40, top: h / 2 - 40, width: 80, height: 80, borderRadius: 99, background: '#FFFBE6', boxShadow: '0 0 30px #FFE58A', opacity: lampada}} />
        </>
      )}
    </div>
  );
};

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const visor = mola(t, M.aponta - 0.15, 12, 200);
  const lampada = prog(t, M.lampada - 0.1, 0.3);
  const espalha = prog(t, M.brilho - 0.1, 0.5, saida);
  const nitido = prog(t, M.novo, 0.45, suave);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Visor t={t} lampada={lampada} espalha={espalha} nitido={nitido} style={{left: 260, top: 560, opacity: visor, scale: String(0.85 + 0.15 * visor), rotate: `${(1 - visor) * -8}deg`}} />
      <Etiqueta t={t} de={M.aponta - 0.1} cor={COR.ciano} style={{left: 40, top: 600}}>📱 aponta pra<br />uma lâmpada</Etiqueta>
      <Etiqueta t={t} de={M.brilho - 0.1} cor={COR.vermelho} style={{left: 730, top: 1000}}>✨ brilho<br />espalhado?</Etiqueta>
      {t < M.novo + 0.3 && <Carimbo t={t} de={M.limpa3 - 0.1} cor={COR.amarelo} tamanho={46} rot={-4} style={centro(1150)}>🔁 LIMPA DE NOVO</Carimbo>}
      {t >= M.novo + 0.3 && <Carimbo t={t} de={M.novo + 0.3} cor={COR.verde} tamanho={46} rot={-4} style={centro(1150)}>✓ PONTO NÍTIDO: LIMPA</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Fecho: o mesmo celular, com cara de câmera nova ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.depois - 0.15);
  if (!st) return null;
  const ok = mola(t, M.pronto - 0.05, 10, 230) * (1 - prog(t, M.mesmo - 0.2, 0.2));
  const lado = mola(t, M.mesmo - 0.1, 12, 200);
  const limpa = prog(t, M.mesmo + 0.4, 0.6, suave);
  const rotulo = (txt: string, cor: string) => <div style={{marginTop: 18, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: cor}}>{txt}</div>;
  return (
    <AbsoluteFill style={st}>
      {ok > 0.01 && (
        <div style={{position: 'absolute', ...centro(440), opacity: ok, scale: String(interpolate(ok, [0, 1], [1.6, 1]))}}>
          <Pilula cor={COR.verde} tamanho={54}>PRONTO ✓</Pilula>
        </div>
      )}
      {t >= M.mesmo - 0.2 && <Titulo t={t} de={M.mesmo - 0.1} top={430} tamanho={50}>O <span style={{color: COR.ciano}}>MESMO</span> CELULAR</Titulo>}
      <div style={{position: 'absolute', left: 90, top: 560, width: 420, opacity: lado, translate: `${(1 - lado) * -80}px 0px`}}>
        <div style={{position: 'relative', height: 510}}>
          <Tela t={t} w={280} nevoa={1} halo={1} style={{left: 70, top: 0}} />
        </div>
        {rotulo('✕ LENTE SUJA', COR.vermelho)}
      </div>
      <div style={{position: 'absolute', left: 570, top: 560, width: 420, opacity: lado, translate: `${(1 - lado) * 80}px 0px`}}>
        <div style={{position: 'relative', height: 510}}>
          <Tela t={t} w={280} nevoa={1 - limpa} halo={1 - limpa} verde={limpa} style={{left: 70, top: 0}} />
        </div>
        {rotulo('✓ LENTE LIMPA', COR.verde)}
      </div>
      <Carimbo t={t} de={M.nova - 0.1} cor={COR.verde} tamanho={40} rot={-4} style={centro(1170)}>📸 CARA DE CÂMERA NOVA ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: gravar já foi, postar não precisa dar trabalho (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.depois - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.depois - 0.1, 11, 220);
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
        {linha(a, COR.amarelo, '🎬', 'GRAVOU?', 'essa parte já foi ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o Reels do bolo de pote na quinta, 19h.';
const LEGENDA_POST = 'Bolo de pote saindo agora! Comenta "EU" pra reservar 🍫';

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
              <Rosto sorriso={1} w={116} />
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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.ciano, marginBottom: 18}}>📸 LENTE LIMPA</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>🕶️ Pano de óculos antes de gravar<br />💡 Teste da lâmpada: brilho espalhado = limpa de novo</div>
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
  {som: 'impacto', em: M.ruim - 0.1, volume: 0.65},
  // Porquê
  {som: 'pop', em: M.erro2 - 0.1, volume: 0.4},
  {som: 'risco', em: M.suja - 0.1, volume: 0.4},
  {som: 'impacto', em: M.mao, volume: 0.35},
  {som: 'impacto', em: M.bolso, volume: 0.35},
  {som: 'impacto', em: M.gordura - 0.1, volume: 0.5},
  {som: 'swoosh', em: M.espalha - 0.3, volume: 0.4},
  {som: 'whoosh_in', em: M.espalha - 0.05, volume: 0.35},
  {som: 'pop', em: M.leitosa - 0.1, volume: 0.4},
  {som: 'pop', em: M.borrao - 0.1, volume: 0.4},
  // Dicas
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.limpa1 - 0.1, volume: 0.35},
  {som: 'risco', em: M.limpa1, volume: 0.35},
  {som: 'risco', em: M.limpa1 + 0.6, volume: 0.35},
  {som: 'ding', em: M.oculos - 0.1, volume: 0.5},
  {som: 'pop', em: M.camiseta - 0.1, volume: 0.35},
  {som: 'pop', em: M.papel - 0.1, volume: 0.35},
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'whoosh_in', em: M.aponta - 0.15, volume: 0.35},
  {som: 'pop', em: M.lampada - 0.1, volume: 0.4},
  {som: 'risco', em: M.brilho - 0.1, volume: 0.4},
  {som: 'impacto', em: M.limpa3 - 0.1, volume: 0.45},
  {som: 'ding', em: M.novo + 0.3, volume: 0.5},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'whoosh_in', em: M.mesmo - 0.1, volume: 0.35},
  {som: 'ding', em: M.nova - 0.1, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.depois - 0.15, volume: 0.4},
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
    // Até "assiste" a abertura (o vídeo leitoso) cobre a Luísa e o começo congelado do clipe.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.1, 1.14], punch: true},
    {de: M.celular - 0.3, modo: 'cheia', escala: [1.2, 1.24], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o carimbo "CARA DE CÂMERA NOVA" já diz o que ela fala
    [M.nova - 0.1, M.depois - 0.15],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acessa - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'ruim.': COR.vermelho, 'suja.': COR.vermelho, 'leitosa,': COR.vermelho, 'borrão': COR.vermelho, 'fiapo.': COR.vermelho, 'óculos.': COR.verde, 'lâmpada.': COR.amarelo, 'nova.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
