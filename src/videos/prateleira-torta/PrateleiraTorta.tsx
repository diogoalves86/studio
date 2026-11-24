import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 091 · Seu vídeo parece feito às pressas, e a culpa não é da câmera. É a prateleira torta atrás de você.
// Porquê: linha torta o olho percebe na hora (prateleira, porta, borda da mesa) e tudo parece descuidado, até o produto.
// Dica 1: liga a grade da câmera (iPhone: Ajustes › Câmera › Grade; Android: nas configurações da câmera).
// Dica 2: usa uma linha do fundo como régua e gira o celular até ela ficar paralela à grade.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 090. Cenário e telas recriados (ilustrativos).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const arrumado = em('arrumado', segunda);
const ponte = em('e', arrumado);
const iphone = em('iphone', primeira);
const paralela = em('paralela');
const M = {
  pressas0: em('pressas'),
  culpa0: em('culpa'),
  nao0: em('não', em('culpa')),
  camera0: em('câmera'),
  torta0: em('torta'),
  voce0: em('você', em('torta')),
  linha: em('linha', T.meio - 0.01),
  olho: em('olho'),
  prateleira1: em('prateleira', T.meio),
  porta: em('porta'),
  borda1: em('borda', T.meio),
  mesa: em('mesa'),
  descuidado: em('descuidado'),
  produto: em('produto'),
  primeira,
  liga: em('liga'),
  iphone,
  ajustes: em('ajustes'),
  grade2: em('grade', iphone),
  android: em('android'),
  segunda,
  linha2: em('linha', segunda),
  regua: em('régua'),
  gira: em('gira'),
  paralela,
  grade3: em('grade', paralela),
  dois: em('dois', segunda),
  arrumado,
  ponte,
  fazer: em('arrumar', ponte),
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

// ---------- Peças comuns (iguais ao 080) ----------

const Grade: React.FC<{t: number}> = ({t}) => {
  const o = prog(t, T.meio, 0.4) * (1 - prog(t, T.b - 0.3, 0.3));
  if (o <= 0) return null;
  return <AbsoluteFill style={{opacity: 0.22 * o, backgroundImage: 'radial-gradient(rgba(62,198,255,.9) 2px, transparent 2.5px)', backgroundSize: '54px 54px', backgroundPosition: `${(t * 8) % 54}px ${(t * 14) % 54}px`, maskImage: 'radial-gradient(circle at 50% 45%, black 20%, transparent 75%)'}} />;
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

// ---------- Peças do 091 (cenário de gravação recriado; ilustrativo) ----------

type Destaques = {prateleira?: number; porta?: number; mesa?: number; produto?: number; regua?: number};

// Visor da câmera do celular: o cenário (parede, prateleira, porta, mesa e o bolo) gira `giro` graus dentro do quadro;
// `grade` liga as linhas da câmera; `d` acende cada linha (vermelho = torta; `regua` = ciano).
const Visor: React.FC<{t: number; e?: number; giro: number; grade?: number; d?: Destaques; left?: number; top?: number; w?: number; h?: number; rec?: boolean}> = ({t, e = 1, giro, grade = 0, d = {}, left = 220, top = 460, w = 640, h = 880, rec = true}) => {
  const marca = (k: number | undefined, cor = COR.vermelho) => (k ?? 0) > 0.01 ? {boxShadow: `0 0 0 ${6 * (k ?? 0)}px ${cor}, 0 0 ${30 * (k ?? 0)}px ${cor}`} : {};
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, borderRadius: 44, border: '10px solid #1b2340', overflow: 'hidden', background: '#000', opacity: e, translate: `0px ${(1 - e) * 90}px`, boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
      <div style={{position: 'absolute', left: -w * 0.25, top: -h * 0.25, width: w * 1.5, height: h * 1.5, rotate: `${giro}deg`, background: 'linear-gradient(180deg, #E9D8C4 0%, #DCC6AE 62%, #C9A783 62%, #B98F66 100%)'}}>
        {/* porta */}
        <div style={{position: 'absolute', left: w * 1.02, top: h * 0.33, width: w * 0.3, height: h * 0.62, background: '#F4ECE2', border: '10px solid #A8835E', borderBottom: 'none', borderRadius: '8px 8px 0 0', ...marca(d.porta)}}>
          <div style={{position: 'absolute', left: 16, top: '50%', width: 14, height: 14, borderRadius: 99, background: '#8A6A48'}} />
        </div>
        {/* prateleira com potes */}
        <div style={{position: 'absolute', left: w * 0.34, top: h * 0.5, width: w * 0.62, height: 18, background: '#8A6A48', borderRadius: 4, ...marca(d.prateleira), ...marca(d.regua, COR.ciano)}}>
          <div style={{position: 'absolute', bottom: 18, left: 20, display: 'flex', gap: 22, fontSize: 64}}><span>🫙</span><span>🍪</span><span>🧁</span><span>🫙</span></div>
        </div>
        {/* borda da mesa */}
        <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.93, height: 16, background: '#7A5638', ...marca(d.mesa)}} />
        {/* o bolo */}
        <div style={{position: 'absolute', left: w * 0.62, top: h * 0.72, fontSize: 190, lineHeight: 1, borderRadius: 30, padding: 6, ...marca(d.produto, COR.amarelo)}}>🎂</div>
      </div>
      {grade > 0.01 && (
        <AbsoluteFill style={{opacity: grade}}>
          {[1, 2].map((i) => <div key={'v' + i} style={{position: 'absolute', top: 0, bottom: 0, left: `${(i * 100) / 3}%`, width: 3, background: 'rgba(255,255,255,.85)'}} />)}
          {[1, 2].map((i) => <div key={'h' + i} style={{position: 'absolute', left: 0, right: 0, top: `${(i * 100) / 3}%`, height: 3, background: 'rgba(255,255,255,.85)'}} />)}
        </AbsoluteFill>
      )}
      {rec && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 84, height: 84, borderRadius: 99, border: '6px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 60, height: 60, borderRadius: 99, background: Math.round(t * 2) % 2 ? '#FF3B30' : '#D92B22'}} />
          </div>
        </div>
      )}
    </div>
  );
};

const GIRO = 8;

// ---------- Abertura: feito às pressas? ----------

// Sincronia do clipe: «É» acelerado (3,98–4,13 s) e «torta atrás de você.» acelerado (5,21–5,65 s; o clipe repetiu «atrás»).
// A Luísa fica em tela cheia só de «a prateleira» até o começo de «atrás»; o resto é motion em tela cheia.
const A0 = em('a', T.a - 0.01) - 0.12;
const A1 = em('atrás', T.a) - 0.03;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e = mola(t, 0.02, 12, 220);
  const risco = interpolate(t, [M.nao0 - 0.05, M.nao0 + 0.25], [0, 1], clamp);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Visor t={t} e={e} giro={GIRO} />
      {t >= M.pressas0 - 0.1 && t < M.culpa0 - 0.1 && <Carimbo t={t} de={M.pressas0 - 0.05} cor={COR.amarelo} tamanho={52} rot={-5} style={centro(300)}>😬 FEITO ÀS PRESSAS?</Carimbo>}
      {t >= M.culpa0 - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', opacity: mola(t, M.culpa0 - 0.1, 11, 220), rotate: '-3deg'}}>
          <div style={{position: 'relative', padding: '14px 28px', borderRadius: 24, background: COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.marinho, whiteSpace: 'nowrap'}}>
            📱 CULPA DA CÂMERA?
            <div style={{position: 'absolute', left: 20, top: '50%', height: 8, width: `${risco * 92}%`, background: COR.vermelho, borderRadius: 4}} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// «atrás de você.»: boca acelerada no clipe → motion em tela cheia com o visor e a prateleira marcada.
const AtrasDeVoce: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A1 - 0.12 || t >= T.meio + 0.3) return null;
  const e = mola(t, A1 - 0.1, 12, 230);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', opacity: Math.min(1, e * 2) * (1 - prog(t, T.meio - 0.1, 0.25))}}>
      <div style={{scale: String(0.92 + 0.08 * e)}}><Visor t={t} giro={GIRO} top={430} d={{prateleira: mola(t, A1, 11, 230)}} /></div>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio) return null;
  const e = mola(t, M.torta0 - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: `${-GIRO * 0.6}deg`, zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: COR.vermelho, fontFamily: MONT, fontWeight: 900, fontSize: 46, color: COR.branco, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>📐 A PRATELEIRA TORTA</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['▦ LIGA A GRADE', '📏 UMA LINHA DE RÉGUA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: linha torta o olho percebe ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const e = mola(t, T.meio + 0.05, 12, 220);
  const k = (de: number) => mola(t, de - 0.08, 11, 230);
  return (
    <AbsoluteFill style={st}>
      <Visor t={t} e={e} giro={GIRO} top={430} d={{prateleira: t < M.prateleira1 - 0.1 ? k(M.linha) : k(M.prateleira1), porta: k(M.porta), mesa: k(M.mesa), produto: k(M.produto)}} />
      {t >= M.olho - 0.1 && t < M.descuidado - 0.1 && <Etiqueta t={t} de={M.olho - 0.05} cor={COR.amarelo} tamanho={40} style={centro(300)}>👁️ O OLHO PERCEBE NA HORA</Etiqueta>}
      {t >= M.descuidado - 0.1 && <Carimbo t={t} de={M.descuidado - 0.05} cor={COR.vermelho} tamanho={50} rot={-4} style={centro(300)}>😕 PARECE DESCUIDADO</Carimbo>}
      {t >= M.produto - 0.1 && <Etiqueta t={t} de={M.produto - 0.05} cor={COR.amarelo} tamanho={38} style={centro(1410)}>🎂 ATÉ O SEU PRODUTO</Etiqueta>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: liga a grade ----------

const Interruptor: React.FC<{liga: number}> = ({liga}) => (
  <div style={{width: 110, height: 62, borderRadius: 40, background: liga > 0.5 ? '#34C759' : 'rgba(255,255,255,.2)', position: 'relative', flexShrink: 0}}>
    <div style={{position: 'absolute', top: 6, left: 6 + 48 * liga, width: 50, height: 50, borderRadius: 99, background: '#fff'}} />
  </div>
);

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const visor = mola(t, M.primeira + 0.1, 12, 220);
  const grade = interpolate(t, [M.liga + 0.25, M.liga + 0.55], [0, 1], clamp);
  const ios = mola(t, M.iphone - 0.1, 12, 220);
  const liga = interpolate(t, [M.grade2 - 0.05, M.grade2 + 0.25], [0, 1], clamp);
  const andr = mola(t, M.android - 0.1, 12, 220);
  const lista = t >= M.iphone - 0.15;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!lista && <Visor t={t} e={visor} giro={GIRO} grade={grade} top={560} h={820} />}
      {lista && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 580, display: 'flex', flexDirection: 'column', gap: 30}}>
          <div style={{padding: 32, borderRadius: 32, ...caixa, opacity: ios, translate: `${(1 - ios) * 120}px 0px`}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.ciano}}>📱 iPHONE</div>
            <div style={{marginTop: 14, fontFamily: INTER, fontWeight: 700, fontSize: 32, color: COR.cinza}}>Ajustes › Câmera</div>
            <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{flex: 1, fontFamily: MONT, fontWeight: 900, fontSize: 48, color: COR.branco}}>Grade</div>
              <Interruptor liga={liga} />
            </div>
          </div>
          {andr > 0.01 && (
            <div style={{padding: 32, borderRadius: 32, ...caixa, opacity: andr, translate: `${(1 - andr) * 120}px 0px`}}>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.verde}}>🤖 ANDROID</div>
              <div style={{marginTop: 14, fontFamily: INTER, fontWeight: 700, fontSize: 32, color: COR.cinza}}>Câmera › ⚙️ Configurações</div>
              <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 20}}>
                <div style={{flex: 1, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco}}>Linhas de grade</div>
                <Interruptor liga={interpolate(t, [M.android + 0.4, M.android + 0.7], [0, 1], clamp)} />
              </div>
            </div>
          )}
        </div>
      )}
      {lista && t >= M.iphone - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', opacity: mola(t, M.iphone - 0.1, 12, 220)}}>
          <div style={{padding: '12px 22px', borderRadius: 16, background: 'rgba(8,16,44,.95)', border: '3px solid rgba(255,255,255,.3)', fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.branco}}>📰 Fonte: Suporte da Apple · “Ajustes da Câmera do iPhone”</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: uma linha do fundo como régua ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const e = mola(t, M.segunda + 0.1, 12, 220);
  const regua = mola(t, M.linha2 - 0.08, 11, 230);
  const giro = interpolate(t, [M.gira, M.grade3 + 0.2], [GIRO, 0], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const reto = t >= M.grade3 + 0.2;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Visor t={t} e={e} giro={giro} grade={1} top={560} h={820} d={{regua}} />
      {t >= M.regua - 0.1 && t < M.gira - 0.1 && <Etiqueta t={t} de={M.regua - 0.05} cor={COR.ciano} tamanho={40} style={centro(1420)}>📏 A PRATELEIRA É A RÉGUA</Etiqueta>}
      {t >= M.gira - 0.1 && !reto && <Etiqueta t={t} de={M.gira - 0.05} cor={COR.ciano} tamanho={40} style={centro(1420)}>🔄 GIRA ATÉ FICAR PARALELA</Etiqueta>}
      {reto && t < M.dois - 0.1 && <Carimbo t={t} de={M.grade3 + 0.2} cor={COR.verde} tamanho={50} rot={-3} style={centro(1420)}>═ PARALELA À GRADE ✓</Carimbo>}
      {t >= M.dois - 0.1 && t < M.arrumado - 0.1 && <Etiqueta t={t} de={M.dois - 0.05} cor={COR.amarelo} tamanho={44} style={centro(1420)}>⏱️ 2 SEGUNDOS</Etiqueta>}
      {t >= M.arrumado - 0.1 && <Carimbo t={t} de={M.arrumado - 0.05} cor={COR.verde} tamanho={56} rot={-4} style={centro(1420)}>✓ VÍDEO ARRUMADO</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Ponte (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.fazer - 0.25, M.digo1 - 0.15);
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
        {linha(a, COR.amarelo, '🪴', 'ARRUMAR O CENÁRIO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post de bastidor: a sua bancada arrumada, com o bolo do dia. Sexta, 19h.';
const LEGENDA_POST = 'Bancada pronta, bolo do dia saindo 🎂 Encomendas pelo link da bio';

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
      <AtrasDeVoce t={t} />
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
  {som: 'whoosh_in', em: 0.02, volume: 0.35},
  {som: 'impacto', em: M.pressas0 - 0.05, volume: 0.45},
  {som: 'pop', em: M.culpa0 - 0.1, volume: 0.4},
  {som: 'risco', em: M.nao0 - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.torta0 - 0.05, volume: 0.45},
  {som: 'risco', em: A1, volume: 0.45},
  // Porquê
  {som: 'risco', em: M.linha - 0.05, volume: 0.4},
  {som: 'pop', em: M.olho - 0.05, volume: 0.4},
  {som: 'risco', em: M.prateleira1 - 0.08, volume: 0.35},
  {som: 'risco', em: M.porta - 0.08, volume: 0.35},
  {som: 'risco', em: M.mesa - 0.08, volume: 0.35},
  {som: 'impacto', em: M.descuidado - 0.05, volume: 0.45},
  {som: 'pop', em: M.produto - 0.05, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.liga - 0.1, volume: 0.4},
  {som: 'ding', em: M.liga + 0.3, volume: 0.35},
  {som: 'whoosh_in', em: M.iphone - 0.3, volume: 0.4},
  {som: 'toque', em: M.grade2, volume: 0.55},
  {som: 'pop', em: M.android - 0.1, volume: 0.4},
  {som: 'toque', em: M.android + 0.45, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'risco', em: M.linha2 - 0.08, volume: 0.45},
  {som: 'pop', em: M.regua - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.gira, volume: 0.4},
  {som: 'ding', em: M.grade3 + 0.2, volume: 0.5},
  {som: 'tique', em: M.dois - 0.05, volume: 0.5},
  {som: 'impacto', em: M.arrumado - 0.05, volume: 0.5},
  // Ponte
  {som: 'swoosh', em: M.fazer - 0.4, volume: 0.4},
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

// Abre com o visor torto (fora de cena); a Luísa entra em «É a prateleira torta…» com punch-in em «torta».
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.06, 1.12], punch: true},
  {de: M.torta0 - 0.02, modo: 'cheia', escala: [1.2, 1.24], punch: true},
  {de: A1, modo: 'fora'},
  {de: T.meio, modo: 'fora'},
  {de: T.b, modo: 'fora'},
  {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
  {de: B2, modo: 'fora'},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: ESTADOS,
  semLegenda: [
    // gancho: o visor ocupa a área da legenda; com a Luísa, o rótulo resume e a legenda cairia no queixo
    [M.pressas0 - 0.1, T.meio],
    // porquê/dicas: o visor e as etiquetas ocupam a área da legenda; o que é dito está escrito
    [T.meio + 0.1, M.primeira - 0.15],
    [M.primeira + 0.6, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'torta': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
