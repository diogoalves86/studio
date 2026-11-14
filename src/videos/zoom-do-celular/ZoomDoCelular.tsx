import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 063 · Mesmo celular, mesmo bolo. Só mudou uma coisa.
// Você chegou perto, em vez de dar zoom: na maioria dos celulares, o zoom com os dedos não chega mais perto, só estica a
// imagem (granulado, sem nitidez, o produto parece pior). Dica 1: câmera no 1x e anda até o produto (dois passos).
// Dica 2: chegou perto, toca na tela em cima do produto para a câmera focar nele, e não no fundo.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 062. Bolo e loja ilustrativos.

const T = TRECHOS;
const primeira = em('primeira', T.meio - 0.01);
const segunda = em('segunda', T.meio - 0.01);
const gravar = em('gravar');
const M = {
  mesmo1: em('mesmo'),
  celular0: em('celular,'),
  bolo0: em('bolo.'),
  so0: em('só'),
  mudou: em('mudou'),
  coisa: em('coisa.'),
  chegou: em('chegou', T.meio - 0.01),
  perto: em('perto,'),
  zoom: em('zoom.'),
  maioria: em('maioria'),
  dedos: em('dedos'),
  chega: em('chega'),
  estica: em('estica'),
  imagem: em('imagem.'),
  isso: em('isso'),
  granulado: em('granulado,'),
  nitidez: em('nitidez,'),
  pior: em('pior'),
  primeira,
  camera1: em('câmera', primeira),
  umx: em('1x', primeira),
  anda: em('anda'),
  produto1: em('produto.', primeira),
  passos: em('passos'),
  resolvem: em('resolvem.'),
  segunda,
  chegou2: em('chegou', segunda),
  toca: em('toca'),
  cima: em('cima'),
  foca: em('foca'),
  fundo: em('fundo.'),
  ponte: em('e', em('fundo.')),
  fazer: gravar,
  postar: em('postar', gravar),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova.'),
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

// ---------- Peças do 063: tela de câmera com o bolo, nítido ou esticado pelo zoom (telas recriadas, ilustrativo) ----------

// Tela da câmera do celular com o bolo. `ruim` (0–1) estica e granula a imagem; `fundo` desfoca o fundo.
const TelaCamera: React.FC<{e: number; left: number; top: number; largura: number; ruim?: number; escala?: number; fundoBlur?: number; rotulo?: React.ReactNode; children?: React.ReactNode}> = ({e, left, top, largura, ruim = 0, escala = 1, fundoBlur = 0, rotulo, children}) => {
  const altura = largura * 1.5;
  return (
    <div style={{position: 'absolute', left, top, width: largura, height: altura, borderRadius: 40, border: '7px solid #fff', overflow: 'hidden', background: '#2A1A14', opacity: e, scale: String(0.85 + 0.15 * e), boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
      {/* fundo da cozinha */}
      <div style={{position: 'absolute', inset: -20, background: 'linear-gradient(180deg, #F3D9B1 0%, #E8BF8A 55%, #8A5A3C 56%, #6B4128 100%)', filter: `blur(${fundoBlur}px)`}}>
        <div style={{position: 'absolute', left: '8%', top: '12%', fontSize: largura * 0.14}}>🪴</div>
        <div style={{position: 'absolute', right: '10%', top: '18%', fontSize: largura * 0.12}}>🫖</div>
      </div>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: largura * 0.42, scale: String(escala), filter: `blur(${ruim * largura * 0.012}px) contrast(${1 + 0.25 * ruim}) saturate(${1 - 0.35 * ruim})`}}>🎂</div>
      {ruim > 0.01 && <div style={{position: 'absolute', inset: 0, opacity: 0.55 * ruim, backgroundImage: 'linear-gradient(rgba(0,0,0,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.35) 1px, transparent 1px)', backgroundSize: `${largura * 0.045}px ${largura * 0.045}px`}} />}
      {ruim > 0.01 && <div style={{position: 'absolute', inset: 0, opacity: 0.35 * ruim, background: 'repeating-radial-gradient(circle at 30% 40%, rgba(255,255,255,.25) 0 1px, transparent 1px 4px)'}} />}
      {rotulo && <div style={{position: 'absolute', left: 0, right: 0, top: 16, display: 'flex', justifyContent: 'center'}}>{rotulo}</div>}
      {children}
    </div>
  );
};

// Seletor de zoom da câmera (0,5 · 1x · 2).
const Seletor: React.FC<{e: number; ativo: number; top: number}> = ({e, ativo, top}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', gap: 18, opacity: e, scale: String(0.8 + 0.2 * e)}}>
    {['0,5', '1x', '2'].map((n, i) => (
      <div key={n} style={{width: i === ativo ? 130 : 100, height: i === ativo ? 130 : 100, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,.6)', border: `4px solid ${i === ativo ? '#FFD84D' : 'rgba(255,255,255,.3)'}`, fontFamily: MONT, fontWeight: 900, fontSize: i === ativo ? 48 : 34, color: i === ativo ? '#FFD84D' : COR.branco}}>{n}</div>
    ))}
  </div>
);

// ---------- Abertura: dois celulares, mesmo bolo; um nítido, outro esticado (família 7, contraste) ----------

// O clipe tem momentos artificiais em «Só» (2,04–2,22 s) e «uma» (2,64–2,91 s): a Luísa só entra em "coisa".
const A0 = M.coisa;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e1 = mola(t, 0, 14, 220);
  const e2 = mola(t, 0.12, 14, 220);
  const rot = (txt: string, cor: string) => <Pilula cor={cor} tamanho={26}>{txt}</Pilula>;
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <TelaCamera e={e1} left={70} top={520} largura={440} ruim={1} escala={1.9} rotulo={rot('ANTES', COR.vermelho)} />
      <TelaCamera e={e2} left={570} top={520} largura={440} rotulo={rot('DEPOIS', COR.verde)} />
      <Etiqueta t={t} de={M.celular0 - 0.15} cor={COR.ciano} tamanho={36} style={centro(400)}>📱 = 📱</Etiqueta>
      <Etiqueta t={t} de={M.bolo0 - 0.1} cor={COR.ciano} tamanho={36} style={centro(1210)}>🎂 = 🎂</Etiqueta>
      <Carimbo t={t} de={M.mudou - 0.05} cor={'#FFD84D'} tamanho={56} rot={-4} style={centro(860)}>❓ SÓ MUDOU…</Carimbo>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2) return null;
  const e = mola(t, Math.max(A0, M.mudou - 0.05), 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 44, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        ❓ SÓ MUDOU 1 COISA
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['👣 CHEGA PERTO', '🎯 TOCA PRA FOCAR'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: chegou perto × zoom; o zoom com os dedos só estica a imagem ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.maioria - 0.15;
  const fC = t >= M.isso - 0.15;
  const anda = suave(prog(t, M.chegou - 0.05, 0.7));
  const pinca = suave(prog(t, M.dedos - 0.1, 0.9));
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, height: 240}}>
            <div style={{position: 'absolute', left: 120 + 420 * anda, top: 40, fontSize: 150, scale: '-1 1'}}>🚶</div>
            <div style={{position: 'absolute', left: 760, top: 30, fontSize: 170}}>🎂</div>
          </div>
          <Etiqueta t={t} de={M.perto - 0.1} cor={COR.verde} tamanho={44} style={centro(880)}>👣 CHEGOU PERTO ✓</Etiqueta>
          <Etiqueta t={t} de={M.zoom - 0.1} cor={COR.vermelho} tamanho={40} style={centro(1030)}>🤏 em vez de dar zoom</Etiqueta>
        </>
      )}
      {fB && !fC && (
        <>
          <TelaCamera e={mola(t, M.maioria - 0.1, 12, 220)} left={320} top={420} largura={440} ruim={pinca} escala={1 + 1.1 * pinca}>
            {t >= M.dedos - 0.2 && t < M.estica + 0.4 && <div style={{position: 'absolute', left: 150 - 50 * pinca, top: 290 - 50 * pinca, fontSize: 110, rotate: '-20deg'}}>🤏</div>}
          </TelaCamera>
          <Etiqueta t={t} de={M.chega - 0.1} cor={COR.vermelho} tamanho={36} style={{left: 0, right: 0, top: 1100, display: 'flex', justifyContent: 'center'}}>🔭 não chega mais perto ✕</Etiqueta>
          <Carimbo t={t} de={M.estica - 0.05} cor={COR.amarelo} tamanho={48} rot={-5} style={centro(1195)}>↔️ SÓ ESTICA A IMAGEM</Carimbo>
        </>
      )}
      {fC && (
        <>
          <TelaCamera e={mola(t, M.isso - 0.1, 12, 220)} left={320} top={420} largura={440} ruim={1} escala={2.1} />
          <Etiqueta t={t} de={M.granulado - 0.1} cor={COR.vermelho} tamanho={36} style={{left: 120, top: 1100}}>🌫️ granulado</Etiqueta>
          <Etiqueta t={t} de={M.nitidez - 0.1} cor={COR.vermelho} tamanho={36} style={{left: 560, top: 1100}}>✕ sem nitidez</Etiqueta>
          <Carimbo t={t} de={M.pior - 0.1} cor={COR.vermelho} tamanho={50} rot={-6} style={centro(1195)}>📉 PARECE PIOR DO QUE É</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: câmera no 1x e anda até o produto ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const sel = mola(t, M.camera1 - 0.1, 12, 220);
  const anda = suave(prog(t, M.anda - 0.05, 1.0));
  const tela = mola(t, M.anda - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <TelaCamera e={tela} left={340} top={530} largura={400} escala={0.7 + 0.55 * anda} rotulo={<Pilula cor={COR.verde} tamanho={26}>{anda > 0.95 ? 'NÍTIDO ✓' : 'CHEGANDO…'}</Pilula>} />
      <Seletor e={sel} ativo={t >= M.umx - 0.1 ? 1 : 2} top={1150} />
      <Etiqueta t={t} de={M.umx - 0.1} cor={'#FFD84D'} tamanho={28} style={{left: 740, top: 1180}}>📷 no 1x</Etiqueta>
      {t >= M.passos - 0.1 && (
        <div style={{position: 'absolute', left: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
          {[0, 1].map((i) => <div key={i} style={{fontSize: 80, opacity: mola(t, M.passos - 0.1 + 0.18 * i, 12, 230), rotate: '-90deg'}}>👣</div>)}
        </div>
      )}
      <Carimbo t={t} de={M.resolvem - 0.1} cor={COR.verde} tamanho={46} rot={-5} style={centro(760)}>👣 2 PASSOS RESOLVEM</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: toca na tela em cima do produto; a câmera foca nele ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const tela = mola(t, M.chegou2 - 0.1, 12, 220);
  const foco = suave(prog(t, M.toca + 0.1, 0.4));
  const quadro = mola(t, M.toca + 0.1, 10, 240);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <TelaCamera e={tela} left={310} top={530} largura={460} ruim={0.55 * (1 - foco)} fundoBlur={2 + 10 * foco} escala={1.15}>
        {quadro > 0.01 && <div style={{position: 'absolute', left: 115, top: 230, width: 230, height: 230, border: '5px solid #FFD84D', borderRadius: 8, opacity: quadro, scale: String(interpolate(quadro, [0, 1], [1.5, 1]))}} />}
      </TelaCamera>
      <Toque t={t} de={M.toca - 0.25} toque={M.toca + 0.05} x={540} y={880} />
      <Etiqueta t={t} de={M.cima - 0.1} cor={'#FFD84D'} tamanho={34} style={{left: 70, top: 1250}}>☝️ em cima do produto</Etiqueta>
      <Carimbo t={t} de={M.foca - 0.05} cor={COR.verde} tamanho={46} rot={-5} style={centro(760)}>🎯 FOCO NO PRODUTO ✓</Carimbo>
      <Etiqueta t={t} de={M.fundo - 0.1} cor={COR.ciano} tamanho={32} style={{left: 600, top: 1250}}>🌫️ fundo suave</Etiqueta>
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
        {linha(a, COR.amarelo, '🎥', 'GRAVAR', 'o produto já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Grave o bolo de pertinho e poste na sexta, 19h.';
const LEGENDA_POST = 'Olha esse recheio de pertinho 😍';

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
      <Marcador t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura
  {som: 'pop', em: 0.05, volume: 0.45},
  {som: 'pop', em: 0.17, volume: 0.4},
  {som: 'pop', em: M.celular0 - 0.15, volume: 0.45},
  {som: 'pop', em: M.bolo0 - 0.1, volume: 0.45},
  {som: 'impacto', em: M.mudou - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'whoosh_in', em: M.chegou - 0.05, volume: 0.4},
  {som: 'ding', em: M.perto - 0.1, volume: 0.4},
  {som: 'risco', em: M.zoom - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.maioria - 0.4, volume: 0.4},
  {som: 'whoosh_in', em: M.dedos - 0.1, volume: 0.45},
  {som: 'pop', em: M.chega - 0.1, volume: 0.4},
  {som: 'impacto', em: M.estica - 0.05, volume: 0.5},
  {som: 'pop', em: M.granulado - 0.1, volume: 0.4},
  {som: 'pop', em: M.nitidez - 0.1, volume: 0.4},
  {som: 'impacto', em: M.pior - 0.1, volume: 0.55},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.camera1 - 0.1, volume: 0.4},
  {som: 'toque', em: M.umx - 0.1, volume: 0.6},
  {som: 'whoosh_in', em: M.anda - 0.1, volume: 0.45},
  {som: 'pop', em: M.passos - 0.1, volume: 0.4},
  {som: 'pop', em: M.passos + 0.08, volume: 0.4},
  {som: 'impacto', em: M.resolvem - 0.1, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.chegou2 - 0.1, volume: 0.4},
  {som: 'toque', em: M.toca + 0.05, volume: 0.65},
  {som: 'ding', em: M.toca + 0.15, volume: 0.4},
  {som: 'pop', em: M.cima - 0.1, volume: 0.4},
  {som: 'impacto', em: M.foca - 0.05, volume: 0.5},
  {som: 'pop', em: M.fundo - 0.1, volume: 0.4},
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
    // Abre com os dois celulares (ANTES esticado × DEPOIS nítido), fora de cena, cobrindo os momentos artificiais em
    // «Só» e «uma»; a Luísa entra em "coisa" com punch-in. No CTA, o clipe aprovado do 015.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // no punch-in do gancho a legenda cairia na boca; o rótulo "SÓ MUDOU 1 COISA" já escreve a frase
    [A0 - 0.05, T.meio],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'perto,': COR.verde, 'zoom.': COR.vermelho, 'estica': '#FFD84D', 'pior': COR.vermelho, '1x': '#FFD84D', 'foca': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
