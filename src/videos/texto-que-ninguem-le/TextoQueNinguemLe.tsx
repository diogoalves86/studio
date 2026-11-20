import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 078 · Letra branca em cima de bolo branco. Ninguém leu o seu preço.
// O texto some quando tem a cor do fundo; no celular, letra fina e pequena ninguém lê, e a pessoa passa.
// Dica 1: tarja atrás do texto (botão do A no editor do Instagram). Dica 2: testa de longe, com o braço esticado, e aumenta a letra.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 077. Post e editor recriados (ilustrativos).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const aumenta = em('aumenta');
const ponte = em('e', em('letra', aumenta));
const M = {
  bolo0: em('bolo'),
  branco0: em('branco'),
  ninguem: em('ninguém'),
  preco0: em('preço'),
  some: em('some'),
  cor: em('cor'),
  celular: em('celular'),
  fininha: em('fininha'),
  ninguem1: em('ninguém', T.meio),
  pessoa: em('pessoa'),
  passa: em('passa'),
  primeira,
  tarja: em('tarja'),
  editor: em('editor'),
  toca: em('toca'),
  botao: em('botão'),
  ganha: em('ganha'),
  fundo1: em('fundo', primeira),
  segunda,
  longe: em('longe'),
  estica: em('estica'),
  braco: em('braço'),
  preco1: em('preço', segunda),
  aumenta,
  letra2: em('letra', aumenta),
  ponte,
  fazer: em('pensar', ponte),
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

// ---------- Peças do 078 (post e editor do Instagram recriados, ilustrativos) ----------

// Bolo branco desenhado em CSS sobre fundo creme: texto branco por cima "some".
const BoloBranco: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(170deg, #FBF6EE, #EFE6D8)', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{position: 'relative', width: 380, height: 360, marginTop: 120}}>
      <div style={{position: 'absolute', left: 100, top: 10, width: 180, height: 26, borderRadius: 99, background: '#E9DCC8'}} />
      <div style={{position: 'absolute', left: 60, top: 30, width: 260, height: 130, borderRadius: '30px 30px 14px 14px', background: 'linear-gradient(180deg, #FFFFFF, #F6F1EA)', boxShadow: '0 10px 20px rgba(120,90,60,.12)'}} />
      <div style={{position: 'absolute', left: 10, top: 150, width: 360, height: 170, borderRadius: '30px 30px 18px 18px', background: 'linear-gradient(180deg, #FFFFFF, #F3EDE4)', boxShadow: '0 16px 30px rgba(120,90,60,.16)'}} />
      <div style={{position: 'absolute', left: -20, top: 312, width: 420, height: 30, borderRadius: 99, background: '#D9CBB5'}} />
      {[80, 150, 230, 300].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 22, width: 14, height: 14, borderRadius: 99, background: '#F2B8C6'}} />)}
    </div>
  </AbsoluteFill>
);

type Estilo = {cor?: string; peso?: number; tamanho?: number; tarja?: number; opacidade?: number};

// Texto do post: "Bolo de ninho · R$ 45". `tarja` 0–1 acende o fundo preto atrás das letras.
const TextoPost: React.FC<{s: Estilo; top?: number}> = ({s, top = 120}) => {
  const {cor = '#FFFFFF', peso = 300, tamanho = 34, tarja = 0, opacidade = 1} = s;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: opacidade}}>
      <div style={{padding: `${tamanho * 0.2}px ${tamanho * 0.45}px`, borderRadius: 14, background: `rgba(10,10,14,${0.92 * tarja})`, fontFamily: MONT, fontWeight: peso, fontSize: tamanho, lineHeight: 1.15, color: cor, textAlign: 'center', textShadow: tarja > 0.5 ? undefined : '0 0 1px rgba(255,255,255,.4)'}}>
        Bolo de ninho<br />R$ 45
      </div>
    </div>
  );
};

// Celular com o post: 520×780, centrado em x. `escala` afasta o celular (braço esticado / feed).
const Celular: React.FC<{e: number; s: Estilo; escala?: number; top?: number; sobe?: number; children?: React.ReactNode}> = ({e, s, escala = 1, top = 470, sobe = 0, children}) => (
  <div style={{position: 'absolute', left: 280, top, width: 520, height: 780, borderRadius: 50, border: '12px solid #1b2340', overflow: 'hidden', opacity: e, scale: String((0.85 + 0.15 * e) * escala), translate: `0px ${(1 - e) * 80 - sobe}px`, boxShadow: '0 40px 100px rgba(0,0,0,.6)', transformOrigin: '50% 50%'}}>
    <BoloBranco />
    <div style={{position: 'absolute', left: 22, top: 24, display: 'flex', alignItems: 'center', gap: 10}}>
      <div style={{width: 46, height: 46, borderRadius: 99, background: 'linear-gradient(135deg, #FF8FB1, #FF5E7E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26}}>🎂</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 24, color: '#5a4a3a'}}>docesdaana</div>
    </div>
    <TextoPost s={s} />
    {children}
  </div>
);

// ---------- Abertura: letra branca sobre bolo branco (família 1, erro com perda) ----------

const A0 = M.ninguem;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const lupa = mola(t, M.branco0 - 0.1, 12, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 16}}>
        <Etiqueta t={t} de={0.05} cor={COR.branco} tamanho={34} style={{position: 'relative'}}>⚪ LETRA BRANCA</Etiqueta>
        <Etiqueta t={t} de={M.bolo0 - 0.05} cor={COR.amarelo} tamanho={34} style={{position: 'relative'}}>🎂 BOLO BRANCO</Etiqueta>
      </div>
      <Celular e={mola(t, 0.03, 12, 220)} s={{peso: 300, tamanho: 34, opacidade: 0.9}}>
        {lupa > 0.01 && (
          <div style={{position: 'absolute', left: 120, top: 70, width: 280, height: 170, borderRadius: 99, border: `8px solid ${COR.vermelho}`, opacity: lupa, scale: String(interpolate(lupa, [0, 1], [1.6, 1]))}} />
        )}
      </Celular>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: t >= M.preco0 - 0.1 ? COR.vermelho : '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: t >= M.preco0 - 0.1 ? COR.branco : '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {t >= M.preco0 - 0.1 ? '💸 NINGUÉM LEU O PREÇO' : '👀 NINGUÉM LEU…'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['⬛ TARJA ATRÁS DO TEXTO', '📏 TESTA DE LONGE'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: a cor igual some; no celular, letra fina e pequena; a pessoa passa ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const some = interpolate(t, [M.some - 0.05, M.some + 0.4], [0.9, 0.35], clamp);
  const longe = interpolate(t, [M.celular - 0.1, M.celular + 0.4], [1, 0.62], {...clamp, easing: suave});
  const sobe = interpolate(t, [M.passa - 0.05, M.passa + 0.35], [0, 1300], {...clamp, easing: suave});
  const cor = mola(t, M.cor - 0.1, 11, 220);
  return (
    <AbsoluteFill style={st}>
      {t < M.celular - 0.1 && cor > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, opacity: cor, scale: String(interpolate(cor, [0, 1], [1.5, 1]))}}>
          <div style={{padding: '12px 22px', borderRadius: 18, background: '#fff', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: '#111'}}>⚪ texto</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: COR.amarelo}}>=</div>
          <div style={{padding: '12px 22px', borderRadius: 18, background: '#F4EEE6', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: '#111'}}>🎂 fundo</div>
        </div>
      )}
      {t >= M.celular - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={M.fininha - 0.05} cor={COR.amarelo} tamanho={34} style={{position: 'relative'}}>🔍 FININHA E PEQUENA</Etiqueta>
        </div>
      )}
      <Celular e={mola(t, T.meio + 0.03, 12, 220)} s={{peso: 300, tamanho: 34, opacidade: some}} escala={longe} sobe={sobe} />
      {t >= M.some - 0.05 && t < M.celular - 0.1 && <Carimbo t={t} de={M.some - 0.05} cor={COR.vermelho} tamanho={46} rot={-6} style={centro(1100)}>🫥 SOME</Carimbo>}
      {t >= M.ninguem1 - 0.1 && t < M.passa && <Carimbo t={t} de={M.ninguem1 - 0.05} cor={COR.vermelho} tamanho={46} rot={5} style={centro(1100)}>❓ NINGUÉM LÊ</Carimbo>}
      {t >= M.passa - 0.05 && <Carimbo t={t} de={M.passa} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(800)}>👆 PASSOU</Carimbo>}
      <Toque t={t} de={M.pessoa} toque={M.passa} x={560} y={1000} />
    </AbsoluteFill>
  );
};

// ---------- Dica 1: tarja atrás do texto (botão do A no editor) ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const barra = mola(t, M.editor - 0.1, 12, 220);
  const fundo = mola(t, M.ganha - 0.05, 11, 220);
  const aceso = t >= M.botao + 0.05;
  const conceito = mola(t, M.tarja - 0.1, 11, 220) * (1 - fundo);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Celular e={mola(t, M.primeira + 0.05, 12, 220)} s={{peso: fundo > 0.5 ? 800 : 300, tamanho: 34, tarja: fundo}} top={560}>
        {conceito > 0.01 && (
          <div style={{position: 'absolute', left: 90, top: 104, width: 340, height: 110, borderRadius: 14, border: `5px dashed ${COR.ciano}`, opacity: conceito}} />
        )}
        {barra > 0.01 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 96, background: 'rgba(0,0,0,.55)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 16, padding: '0 22px', opacity: barra, translate: `0px ${(1 - barra) * -60}px`}}>
            <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#fff'}}>Aa</div>
            <div style={{width: 44, height: 44, borderRadius: 99, background: 'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)'}} />
            <div style={{width: 62, height: 62, borderRadius: 14, border: '3px solid #fff', background: aceso ? '#fff' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 36, color: aceso ? '#111' : '#fff'}}>A</div>
          </div>
        )}
      </Celular>
      {t >= M.tarja - 0.1 && t < M.editor - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1380, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={M.tarja - 0.05} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>⬛ TARJA ATRÁS DO TEXTO</Etiqueta>
        </div>
      )}
      {t >= M.editor - 0.1 && t < M.ganha - 0.05 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1380, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={M.editor - 0.05} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>✏️ editor de texto do Instagram</Etiqueta>
        </div>
      )}
      <Toque t={t} de={M.toca - 0.3} toque={M.botao} x={760} y={640} />
      {t >= M.ganha - 0.05 && <Carimbo t={t} de={M.fundo1} cor={COR.verde} tamanho={50} rot={-4} style={centro(1390)}>✅ DÁ PRA LER</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: testa de longe (braço esticado) e aumenta a letra ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const longe = interpolate(t, [M.longe - 0.1, M.braco + 0.3], [1, 0.58], {...clamp, easing: suave});
  const cresce = interpolate(t, [M.aumenta - 0.05, M.aumenta + 0.5], [24, 70], {...clamp, easing: suave});
  const ok = t >= M.letra2 - 0.05;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Celular e={mola(t, M.segunda + 0.05, 12, 220)} s={{peso: 800, tamanho: cresce, tarja: 1}} escala={longe} top={560} />
      {t >= M.estica - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1440, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={M.estica - 0.05} cor={COR.amarelo} tamanho={34} style={{position: 'relative'}}>💪 BRAÇO ESTICADO</Etiqueta>
        </div>
      )}
      {t >= M.preco1 - 0.1 && t < M.aumenta - 0.05 && <Carimbo t={t} de={M.preco1 - 0.05} cor={COR.vermelho} tamanho={44} rot={5} style={centro(1250)}>👀 LEU O PREÇO?</Carimbo>}
      {t >= M.aumenta - 0.05 && !ok && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1250, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={M.aumenta - 0.05} cor={COR.ciano} tamanho={36} style={{position: 'relative'}}>🔠 AUMENTA A LETRA</Etiqueta>
        </div>
      )}
      {ok && <Carimbo t={t} de={M.letra2 - 0.05} cor={COR.verde} tamanho={52} rot={-4} style={centro(1250)}>✅ AGORA LÊ</Carimbo>}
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
        {linha(a, COR.amarelo, '✍️', 'PENSAR NO TEXTO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels do bolo de ninho com o preço em letra grande. Sábado, 11h.';
const LEGENDA_POST = 'Bolo de ninho saindo hoje 🤍 R$ 45';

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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 sábado, 11h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ sábado, 11h' : 'Aprovar'}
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
      <Marcador t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura
  {som: 'whoosh_in', em: 0.03, volume: 0.35},
  {som: 'pop', em: 0.05, volume: 0.45},
  {som: 'pop', em: M.bolo0 - 0.05, volume: 0.45},
  {som: 'risco', em: M.branco0 - 0.1, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.4},
  {som: 'impacto', em: M.preco0 - 0.1, volume: 0.35},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'impacto', em: M.some - 0.05, volume: 0.4},
  {som: 'pop', em: M.cor - 0.1, volume: 0.4},
  {som: 'whoosh_out', em: M.celular - 0.1, volume: 0.4},
  {som: 'pop', em: M.fininha - 0.05, volume: 0.45},
  {som: 'impacto', em: M.ninguem1 - 0.05, volume: 0.4},
  {som: 'toque', em: M.passa, volume: 0.6},
  {som: 'whoosh_out', em: M.passa, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.tarja - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.editor - 0.2, volume: 0.35},
  {som: 'toque', em: M.botao, volume: 0.6},
  {som: 'pop', em: M.ganha - 0.05, volume: 0.45},
  {som: 'ding', em: M.fundo1, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'whoosh_out', em: M.longe - 0.1, volume: 0.4},
  {som: 'pop', em: M.estica - 0.05, volume: 0.45},
  {som: 'impacto', em: M.preco1 - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.aumenta - 0.1, volume: 0.4},
  {som: 'ding', em: M.letra2 - 0.05, volume: 0.5},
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

// Abre com o post do bolo branco (fora de cena); a Luísa entra em «Ninguém» com punch-in.
const ESTADOS: Config['estados'] = [
  {de: T.a, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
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
    // abertura: as etiquetas "LETRA BRANCA / BOLO BRANCO" já escrevem a fala
    [0, A0 - 0.05],
    // no gancho, o rótulo do topo resume a frase e a legenda cairia na boca
    [A0 - 0.05, T.meio],
    // dicas: o celular, o editor e as etiquetas ocupam a área da legenda; o que é dito está escrito
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'some': COR.vermelho, 'ninguém': COR.vermelho, 'passa': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
