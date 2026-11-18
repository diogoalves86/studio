import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 072 · O Instagram tem um botão que copia o ritmo de um Reels que já deu certo.
// O "Modelo" do Reels traz a música e os cortes no tempo certo; você troca os vídeos pelos seus (fonte: Instagram).
// Dica 1: "Usar modelo" no Reels que você gostou, ou "Modelos" na câmera do Reels. Dica 2: troca cada pedaço (massa, forno, bolo pronto).
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 071. Telas do app recriadas (ilustrativas).

const T = TRECHOS;
const nada = em('nada', em('segunda', T.meio - 0.01));
const ponte = em('e', nada);
const M = {
  botao: em('botão'),
  copia: em('copia'),
  ritmo: em('ritmo'),
  reels0: em('reels'),
  ja: em('já'),
  certo0: em('certo'),
  modelo1: em('modelo', T.meio - 0.01),
  escolhe: em('escolhe'),
  musica: em('música'),
  cortes: em('cortes'),
  tempo: em('tempo'),
  troca1: em('troca', T.meio - 0.01),
  seus: em('seus'),
  proprio: em('próprio'),
  primeira: em('primeira'),
  gostou: em('gostou'),
  toca: em('toca'),
  modelo2: em('modelo', em('usar')),
  camera: em('câmera'),
  procura: em('procura'),
  modelos: em('modelos'),
  segunda: em('segunda', T.meio - 0.01),
  pedaco: em('pedaço'),
  massa: em('massa'),
  forno: em('forno'),
  pronto: em('pronto'),
  batida: em('batida'),
  nada,
  ponte,
  fazer: em('editar', ponte),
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

// ---------- Peças do 072 (telas do app recriadas, ilustrativas) ----------

const FonteSelo: React.FC<{t: number; de: number; texto: string; top?: number}> = ({t, de, texto, top = 1240}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 220);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top, display: 'flex', justifyContent: 'center', opacity: e, translate: `0px ${(1 - e) * 40}px`}}>
      <div style={{padding: '12px 22px', borderRadius: 16, background: 'rgba(255,255,255,.95)', fontFamily: INTER, fontWeight: 700, fontSize: 28, color: COR.marinho, whiteSpace: 'nowrap'}}>📰 Fonte: {texto}</div>
    </div>
  );
};

// Celular com um Reels recriado (a confeitaria fictícia @docesdaana).
const Celular: React.FC<{e: number; top?: number; left?: number; escala?: number; children?: React.ReactNode}> = ({e, top = 520, left = 240, escala = 1, children}) => (
  <div style={{position: 'absolute', left, top, width: 600, height: 1000, borderRadius: 60, background: '#000', border: '10px solid #1b2340', overflow: 'hidden', opacity: e, scale: String((0.85 + 0.15 * e) * escala), translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(170deg, #FFB347 0%, #FF6F61 45%, #6A2C70 100%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontSize: 230}}>🎂</div>
    <div style={{position: 'absolute', left: 30, bottom: 120, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{width: 60, height: 60, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>🧁</div>
      <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 30, color: '#fff'}}>docesdaana</div>
    </div>
    <div style={{position: 'absolute', left: 30, bottom: 60, fontFamily: INTER, fontWeight: 600, fontSize: 24, color: 'rgba(255,255,255,.9)'}}>🎵 áudio original · docesdaana</div>
    {children}
  </div>
);

// Linha do tempo do modelo: 3 pedaços no tempo da música.
const SLOTS = [
  {ic: '🥣', nome: 'massa', w: 150},
  {ic: '🔥', nome: 'forno', w: 120},
  {ic: '🎂', nome: 'pronto', w: 190},
];
const Linha: React.FC<{t: number; top: number; cheio: number[]; batida?: number; mostra: number}> = ({t, top, cheio, batida = -1, mostra}) => {
  const mola = useMola();
  let x = 0;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: mostra}}>
      <div style={{position: 'relative', width: 560, padding: 24, borderRadius: 30, ...caixa}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, letterSpacing: 2, marginBottom: 14}}>🎵 MÚSICA + CORTES</div>
        <div style={{display: 'flex', gap: 10}}>
          {SLOTS.map((s, i) => {
            const c = cheio[i] >= 0 ? mola(t, cheio[i], 11, 230) : 0;
            const pulso = batida > 0 && t > batida ? Math.max(0, 1 - ((t - batida) * 3 - i * 0.6 - Math.floor((t - batida) * 3 - i * 0.6))) : 0;
            x += s.w;
            return (
              <div key={s.nome} style={{width: s.w, height: 150, borderRadius: 18, border: `4px ${c > 0.5 ? 'solid' : 'dashed'} ${c > 0.5 ? COR.verde : 'rgba(255,255,255,.35)'}`, background: c > 0.5 ? 'rgba(46,229,157,.16)' : 'rgba(255,255,255,.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', scale: String(1 + 0.08 * pulso)}}>
                <div style={{fontSize: 64, opacity: c, scale: String(0.5 + 0.5 * c)}}>{s.ic}</div>
                <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 22, color: c > 0.5 ? '#fff' : COR.cinza}}>{c > 0.5 ? s.nome : `clipe ${i + 1}`}</div>
              </div>
            );
          })}
        </div>
        <div style={{display: 'flex', gap: 10, marginTop: 14}}>
          {Array.from({length: 16}, (_, i) => <div key={i} style={{flex: 1, height: 18 + 30 * Math.abs(Math.sin(i * 1.7 + t * 4)), borderRadius: 4, background: i % 4 === 0 ? COR.amarelo : 'rgba(62,198,255,.6)', alignSelf: 'flex-end'}} />)}
        </div>
      </div>
    </div>
  );
};

const centroX = (top: number): React.CSSProperties => ({position: 'relative', top});

// ---------- Abertura: um Reels que deu certo e o botão escondido (família 5, revelação) ----------

// A0 = quando a Luísa entra em tela cheia (ver sincronia.md).
const A0 = M.ritmo;
// Corte rápido para o Reels que deu certo, cobrindo o momento artificial «Reels que» (2,77–2,99 s).
const I0 = M.reels0 - 0.05;
const I1 = M.ja;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const bt = mola(t, M.botao - 0.1, 10, 240);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Etiqueta t={t} de={0.02} cor={COR.amarelo} tamanho={38} style={centro(300)}>👀 POUCA GENTE PERCEBE</Etiqueta>
      <Celular e={mola(t, 0.03, 12, 220)} top={430}>
        {bt > 0.01 && (
          <div style={{position: 'absolute', right: 26, bottom: 180, padding: '14px 22px', borderRadius: 18, background: 'rgba(255,255,255,.95)', fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111', opacity: bt, scale: String(interpolate(bt, [0, 1], [1.6, 1])), boxShadow: `0 0 ${30 + 30 * Math.abs(Math.sin(t * 6))}px ${COR.amarelo}`}}>📋 Usar modelo</div>
        )}
      </Celular>
    </AbsoluteFill>
  );
};


const Insercao: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < I0 - 0.05 || t >= I1 + 0.3) return null;
  const e = prog(t, I0 - 0.05, 0.12) * (1 - prog(t, I1 - 0.02, 0.25));
  return (
    <AbsoluteFill style={{opacity: e, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Celular e={1} top={430}>
        <div style={{position: 'absolute', left: 30, top: 40, padding: '10px 18px', borderRadius: 14, background: 'rgba(0,0,0,.55)', fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#fff'}}>▶ 12,4 mil</div>
      </Celular>
      <Carimbo t={t} de={I0} cor={COR.verde} tamanho={60} rot={-6} style={centro(1150)}>🔥 DEU CERTO</Carimbo>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2 || (t >= I0 && t < I1)) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {t >= M.certo0 - 0.1 ? '✅ DE UM REELS QUE DEU CERTO' : '📋 COPIA O RITMO'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📋 USAR MODELO', '🎂 TROCA OS CLIPES'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: o que é o Modelo ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const troca = t >= M.troca1 - 0.1;
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center'}}>
        <Carimbo t={t} de={M.modelo1 - 0.05} cor={COR.amarelo} tamanho={70} rot={-4} style={centroX(0)}>📋 MODELO</Carimbo>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', gap: 16}}>
        <Etiqueta t={t} de={M.musica - 0.1} cor={COR.ciano} tamanho={32} style={{position: 'relative'}}>🎵 a música</Etiqueta>
        <Etiqueta t={t} de={M.cortes - 0.1} cor={COR.ciano} tamanho={32} style={{position: 'relative'}}>✂️ os cortes</Etiqueta>
      </div>
      <Linha t={t} top={640} mostra={mola(t, M.escolhe - 0.1, 12, 220)} cheio={troca ? [M.troca1, M.troca1 + 0.2, M.troca1 + 0.4] : [-1, -1, -1]} batida={M.tempo} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1000, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.seus - 0.1} cor={COR.verde} tamanho={34} style={{position: 'relative'}}>🔁 você só troca pelos seus vídeos</Etiqueta>
      </div>
      <FonteSelo t={t} de={M.proprio - 0.1} texto="Instagram · modelos do Reels" top={1120} />
    </AbsoluteFill>
  );
};

// ---------- Dica 1: onde achar ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const camera = t >= M.camera - 0.15;
  const usado = t >= M.modelo2 + 0.15;
  const achou = t >= M.modelos + 0.15;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!camera && (
        <>
          <Celular e={mola(t, M.primeira + 0.05, 12, 220)} top={560} escala={0.9}>
            <div style={{position: 'absolute', right: 26, bottom: 180, padding: '14px 22px', borderRadius: 18, background: usado ? COR.verde : 'rgba(255,255,255,.95)', fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111', opacity: mola(t, M.gostou - 0.1, 11, 230)}}>{usado ? '✓ Modelo aberto' : '📋 Usar modelo'}</div>
          </Celular>
          <Toque t={t} de={M.toca - 0.3} toque={M.modelo2} x={700} y={1250} />
        </>
      )}
      {camera && (
        <>
          <Celular e={mola(t, M.camera - 0.1, 12, 220)} top={560} escala={0.9}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: 'rgba(0,0,0,.55)'}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: '#fff'}}>🎥 câmera do Reels</div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center', gap: 16}}>
              {['Reels', 'Modelos', 'Story'].map((n) => {
                const on = n === 'Modelos' && achou;
                return <div key={n} style={{padding: '12px 20px', borderRadius: 16, background: on ? COR.amarelo : 'rgba(255,255,255,.15)', fontFamily: INTER, fontWeight: 800, fontSize: 28, color: on ? '#111' : '#fff'}}>{n}</div>;
              })}
            </div>
          </Celular>
          <Toque t={t} de={M.procura - 0.3} toque={M.modelos} x={470} y={1400} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: troca cada pedaço por um vídeo seu ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.pedaco - 0.1} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>🔁 cada pedaço = um vídeo seu</Etiqueta>
      </div>
      <Linha t={t} top={680} mostra={mola(t, M.segunda + 0.1, 12, 220)} cheio={[M.massa - 0.05, M.forno - 0.05, M.pronto - 0.05]} batida={M.batida} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1060, display: 'flex', justifyContent: 'center', gap: 16}}>
        <Etiqueta t={t} de={M.batida - 0.1} cor={COR.amarelo} tamanho={32} style={{position: 'relative'}}>🥁 corte na batida</Etiqueta>
        <Etiqueta t={t} de={M.nada - 0.1} cor={COR.verde} tamanho={32} style={{position: 'relative'}}>✅ sem editar nada</Etiqueta>
      </div>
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
        {linha(a, COR.amarelo, '✂️', 'EDITAR', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels do bolo saindo do forno, com modelo. Sábado, 13h.';
const LEGENDA_POST = 'Da massa à mesa em 3 cortes 🎂';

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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 sábado, 13h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ sábado, 13h' : 'Aprovar'}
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
      <Insercao t={t} />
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
  {som: 'pop', em: 0.02, volume: 0.45},
  {som: 'whoosh_in', em: 0.03, volume: 0.35},
  {som: 'ding', em: M.botao - 0.1, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  {som: 'whoosh_in', em: I0 - 0.2, volume: 0.4},
  {som: 'impacto', em: I0, volume: 0.45},
  {som: 'whoosh_out', em: I1 - 0.2, volume: 0.4},
  {som: 'pop', em: M.certo0 - 0.1, volume: 0.4},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'impacto', em: M.modelo1 - 0.05, volume: 0.55},
  {som: 'whoosh_in', em: M.escolhe - 0.2, volume: 0.4},
  {som: 'pop', em: M.musica - 0.1, volume: 0.4},
  {som: 'pop', em: M.cortes - 0.1, volume: 0.4},
  {som: 'ding', em: M.troca1, volume: 0.4},
  {som: 'pop', em: M.seus - 0.1, volume: 0.4},
  {som: 'pop', em: M.proprio - 0.1, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.gostou - 0.1, volume: 0.4},
  {som: 'toque', em: M.modelo2, volume: 0.6},
  {som: 'ding', em: M.modelo2 + 0.15, volume: 0.45},
  {som: 'whoosh_in', em: M.camera - 0.2, volume: 0.4},
  {som: 'toque', em: M.modelos, volume: 0.6},
  {som: 'ding', em: M.modelos + 0.15, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.pedaco - 0.1, volume: 0.4},
  {som: 'pop', em: M.massa - 0.05, volume: 0.45},
  {som: 'pop', em: M.forno - 0.05, volume: 0.45},
  {som: 'pop', em: M.pronto - 0.05, volume: 0.45},
  {som: 'impacto', em: M.batida - 0.05, volume: 0.45},
  {som: 'ding', em: M.nada - 0.1, volume: 0.5},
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
    // Abre com o Reels recriado e o botão "Usar modelo" (fora de cena); a Luísa entra com punch-in (A0, ver sincronia.md).
    // No CTA, o clipe aprovado do 015 (momentos artificiais fora da janela em tela cheia).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.06, 1.1]},
    {de: I0, modo: 'fora'},
    {de: I1, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // no punch-in do gancho a legenda cairia na boca; o rótulo do topo resume a frase
    [A0 - 0.05, T.meio],
    // Dica 1: o celular ocupa a área da legenda e o botão já está escrito na tela
    [M.primeira + 0.6, M.segunda - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'modelo.': COR.amarelo, 'batida,': COR.amarelo, 'nada.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
