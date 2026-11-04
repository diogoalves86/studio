import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 048 · O seu perfil corta um quarto de cada vídeo que você posta.
// Desde jan/2025 a grade do perfil mostra cada post em 3:4 (Adam Mosseri, chefe do Instagram); o Reels é 9:16, então o
// perfil corta 1/8 em cima e 1/8 embaixo. Título da capa na ponta aparece pela metade e ninguém toca. Dica 1: escolher a
// capa (Editar capa: quadro bom ou imagem pronta). Dica 2: título no meio da capa, grande, com poucas palavras.
// Ponte: o Digo Social é um site; "Acesse digosocial.com". CTA de seguir. Código-base: 047 preço no direct.

const T = TRECHOS;
const M = {
  perfil0: em('perfil'),
  corta0: em('corta'),
  quarto: em('quarto'),
  video0: em('vídeo'),
  posta: em('posta'),
  desde: em('desde'),
  y2025: em('2025'),
  grade: em('grade'),
  mostra: em('mostra'),
  retangulo: em('retângulo'),
  tres: em('3 por 4.'),
  so: em('só', T.meio),
  reels: em('reels'),
  comprido: em('comprido'),
  entao: em('então'),
  corta1: em('corta', T.meio),
  cima: em('cima'),
  embaixo: em('embaixo'),
  ese: em('e', em('embaixo')),
  titulo0: em('título'),
  ponta: em('ponta'),
  quem: em('quem'),
  visita: em('visita'),
  metade: em('metade'),
  nao: em('não', em('metade')),
  primeira: em('primeira'),
  escolhe1: em('escolhe'),
  hora: em('hora'),
  toca2: em('toca', em('hora')),
  editar: em('editar'),
  escolhe2: em('escolhe', em('editar')),
  quadro: em('quadro'),
  sobe: em('sobe'),
  imagem: em('imagem'),
  segunda: em('segunda'),
  escreve0: em('escreve'),
  meio: em('meio'),
  grande: em('grande'),
  poucas: em('poucas'),
  assim: em('assim'),
  inteiro: em('inteiro'),
  pronto: em('pronto'),
  vira: em('vira'),
  vitrine: em('vitrine'),
  ponte: em('e', em('vitrine')),
  fazer: em('fazer'),
  postar: em('postar', em('vitrine')),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova'),
  acesse: em('acesse'),
  endereco: em('digosocial.com'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 047) ----------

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

// ---------- Peças do 048: capa 9:16, recorte 3:4 da grade e o perfil ----------

const FUNDOS = [
  'linear-gradient(160deg, #FF8A5B, #E0487A)',
  'linear-gradient(160deg, #7B5CFF, #2F7BFF)',
  'linear-gradient(160deg, #1FB5E8, #2EE59D)',
  'linear-gradient(160deg, #FFB347, #FF6F61)',
  'linear-gradient(160deg, #3A3F5C, #121735)',
  'linear-gradient(160deg, #E0487A, #7B5CFF)',
];

// Capa do Reels em 9:16. `pos` = onde fica o título: na ponta de cima (erro) ou no meio (certo).
const Capa: React.FC<{w: number; titulo: React.ReactNode; pos: 'topo' | 'meio'; fundo?: string; emoji?: string; tam?: number; style?: React.CSSProperties; corTitulo?: string}> = ({w, titulo, pos, fundo = FUNDOS[0], emoji = '🎂', tam = 0.16, style, corTitulo = '#FFFFFF'}) => {
  const h = (w * 16) / 9;
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: fundo, flexShrink: 0, ...style}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: pos === 'topo' ? w * 0.62 : w * 0.95, textAlign: 'center', fontSize: w * 0.36, lineHeight: 1}}>{emoji}</div>
      <div style={{position: 'absolute', left: w * 0.05, right: w * 0.05, top: pos === 'topo' ? w * 0.11 : w * 0.42, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: w * tam, lineHeight: 1.02, color: corTitulo, textShadow: '0 4px 14px rgba(0,0,0,.35)'}}>{titulo}</div>
    </div>
  );
};

// Como a grade do perfil mostra a capa: janela 3:4 no centro do 9:16 (corta 1/8 em cima e 1/8 embaixo).
const CORTE = (16 / 9 - 4 / 3) / 2; // 0,222 da largura
const Recorte: React.FC<{w: number; children: React.ReactNode; style?: React.CSSProperties; borda?: string}> = ({w, children, style, borda}) => (
  <div style={{position: 'relative', width: w, height: (w * 4) / 3, overflow: 'hidden', flexShrink: 0, outline: borda ? `5px solid ${borda}` : undefined, ...style}}>
    <div style={{position: 'absolute', left: 0, top: -w * CORTE}}>{children}</div>
  </div>
);

// Cabeçalho do perfil recriado (loja ilustrativa).
const Perfil: React.FC<{e: number; top?: number}> = ({e, top = 430}) => (
  <div style={{position: 'absolute', left: 80, right: 80, top, display: 'flex', alignItems: 'center', gap: 24, opacity: e, translate: `0px ${(1 - e) * -40}px`}}>
    <div style={{width: 96, height: 96, borderRadius: 99, background: 'linear-gradient(135deg, #FF8A5B, #E0487A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50, border: '4px solid #fff'}}>🍫</div>
    <div>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>sua.loja</div>
      <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 26, color: COR.cinza}}>doces sob encomenda</div>
    </div>
  </div>
);

const TITULOS: [string, string][] = [
  ['3 ERROS NO BOLO', '🎂'],
  ['BOLO DE POTE', '🧁'],
  ['ANTES × DEPOIS', '✨'],
  ['ENCOMENDAS ABERTAS', '📦'],
  ['DICA RÁPIDA', '💡'],
  ['CLIENTE AMOU', '😍'],
];

// Grade 3 × 2 do perfil: cada quadradinho é a capa 9:16 recortada em 3:4.
const GradePerfil: React.FC<{t: number; de: number; pos: 'topo' | 'meio'; w?: number; top?: number; passo?: number; destaque?: number}> = ({t, de, pos, w = 300, top = 580, passo = 0.08, destaque = -1}) => {
  const mola = useMola();
  return (
    <div style={{position: 'absolute', left: (1080 - (3 * w + 2 * 10)) / 2, top, width: 3 * w + 20, display: 'flex', flexWrap: 'wrap', gap: 10}}>
      {TITULOS.map(([tit, emo], i) => {
        const e = mola(t, de + i * passo, 12, 220);
        return (
          <div key={tit} style={{opacity: e, scale: String(0.7 + 0.3 * e)}}>
            <Recorte w={w} borda={i === destaque ? COR.amarelo : undefined}>
              <Capa w={w} titulo={tit} pos={pos} fundo={FUNDOS[i]} emoji={emo} tam={0.14} />
            </Recorte>
          </div>
        );
      })}
    </div>
  );
};

const Fonte: React.FC<{t: number; de: number; top?: number}> = ({t, de, top = 1420}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 200);
  return (
    <div style={{position: 'absolute', ...centro(top), opacity: e}}>
      <div style={{padding: '10px 20px', borderRadius: 14, background: 'rgba(8,16,44,.92)', border: '2px solid rgba(255,255,255,.25)', fontFamily: INTER, fontWeight: 700, fontSize: 24, color: COR.cinza}}>
        📌 Fonte: Adam Mosseri, chefe do Instagram (jan/2025)
      </div>
    </div>
  );
};

// Faixa vermelha com tesoura sobre a parte que a grade corta.
const Faixa: React.FC<{e: number; w: number; h: number; lado: 'cima' | 'baixo'}> = ({e, w, h, lado}) => {
  if (e <= 0.01) return null;
  const alt = w * CORTE;
  return (
    <div style={{position: 'absolute', left: 0, width: w, height: alt, top: lado === 'cima' ? 0 : h - alt, background: `rgba(255,77,94,${0.72 * e})`, borderTop: lado === 'baixo' ? `5px dashed ${COR.branco}` : undefined, borderBottom: lado === 'cima' ? `5px dashed ${COR.branco}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: alt * 0.5, opacity: e}}>
      <span style={{translate: `${(1 - e) * -w}px 0px`}}>✂️</span>
    </div>
  );
};

// ---------- Abertura: o perfil corta um quarto do vídeo ----------

// A0/A1 saem do sincronia.md (ver CONFIG.estados): fora de cena até "corta"; a Luísa fala "corta um quarto"; volta o motion em "de".
const A0 = M.corta0 - 0.08;
const A1 = em('de', M.quarto) - 0.05;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.1) return null;
  const parte2 = t >= A1 - 0.05;
  if (t >= A0 + 0.25 && !parte2) return null;
  const sai = parte2 ? 1 - prog(t, A1 - 0.05, 0.2) : prog(t, A0 - 0.05, 0.25);
  const W = 470;
  const H = (W * 16) / 9;
  const corta = prog(t, A1, 0.35, saida);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      {!parte2 && (
        <>
          <Perfil e={mola(t, 0, 12, 200)} top={400} />
          <GradePerfil t={t} de={0.05} pos="topo" w={290} top={540} passo={0.06} destaque={0} />
        </>
      )}
      {parte2 && (
        <div style={{position: 'absolute', left: (1080 - W) / 2, top: 360, width: W, height: H}}>
          <Capa w={W} titulo="3 ERROS NO BOLO" pos="topo" />
          <Faixa e={corta} w={W} h={H} lado="cima" />
          <Faixa e={corta} w={W} h={H} lado="baixo" />
        </div>
      )}
      {parte2 && (
        <div style={{position: 'absolute', ...centro(1290), opacity: mola(t, A1 + 0.1, 9, 260), scale: String(interpolate(mola(t, A1 + 0.1, 9, 260), [0, 1], [2, 1]))}}>
          <div style={{padding: '14px 34px', borderRadius: 26, background: COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 92, color: COR.marinho, boxShadow: '0 0 60px rgba(255,210,94,.6)'}}>−25%</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho (família 8, número concreto): número amarelo, sem alerta vermelho.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  const num = t >= M.quarto - 0.05;
  return (
    <div style={{position: 'absolute', ...centro(250), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco, whiteSpace: 'nowrap'}}>
        ✂️ SEU PERFIL CORTA {num && <span style={{color: COR.amarelo}}>1/4</span>}
      </div>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🖼️ ESCOLHE A CAPA', '✍️ TÍTULO NO MEIO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): desde 2025 a grade é 3:4 ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.so - 0.15);
  if (!st) return null;
  const tres = mola(t, M.tres - 0.05, 9, 260);
  return (
    <AbsoluteFill style={st}>
      <Etiqueta t={t} de={M.y2025 - 0.05} cor={COR.ciano} tamanho={34} style={{left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center'}}>📅 DESDE 2025</Etiqueta>
      <GradePerfil t={t} de={M.grade - 0.1} pos="meio" w={280} top={560} passo={0.1} />
      {tres > 0.01 && (
        <div style={{position: 'absolute', left: 120, top: 640, opacity: tres, scale: String(interpolate(tres, [0, 1], [2, 1])), zIndex: 3}}>
          <div style={{padding: '10px 24px', borderRadius: 20, background: COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 64, color: COR.marinho, boxShadow: '0 0 40px rgba(255,210,94,.6)'}}>3:4</div>
        </div>
      )}
      <Fonte t={t} de={M.grade} top={1490} />
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): o Reels é mais comprido, a grade corta em cima e embaixo ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.so - 0.15, M.ese - 0.15);
  if (!st) return null;
  const junta = prog(t, M.entao - 0.1, 0.4, suave);
  const W = 330;
  const H = (W * 16) / 9;
  const estica = interpolate(prog(t, M.comprido - 0.1, 0.35, saida), [0, 1], [(W * 4) / 3, H]);
  const reels = mola(t, M.reels - 0.1, 12, 200);
  // antes de "então": 3:4 à esquerda e 9:16 esticando à direita; depois, os dois se sobrepõem no centro
  const xGrade = interpolate(junta, [0, 1], [130, (1080 - W) / 2]);
  const xReels = interpolate(junta, [0, 1], [620, (1080 - W) / 2]);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: xReels, top: 560, width: W, height: estica, opacity: reels, overflow: 'hidden', borderRadius: 18}}>
        <Capa w={W} titulo="3 ERROS NO BOLO" pos="topo" />
        <Faixa e={mola(t, M.cima - 0.1, 11, 220)} w={W} h={H} lado="cima" />
        <Faixa e={mola(t, M.embaixo - 0.1, 11, 220)} w={W} h={H} lado="baixo" />
      </div>
      <div style={{position: 'absolute', left: xGrade, top: 560 + W * CORTE * junta, width: W, height: (W * 4) / 3, border: `6px dashed ${COR.amarelo}`, borderRadius: 10, opacity: mola(t, M.so - 0.1, 12, 200), background: junta > 0.5 ? 'transparent' : 'rgba(255,210,94,.1)'}} />
      <div style={{position: 'absolute', left: xGrade, width: W, top: 520, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.amarelo, opacity: 1 - junta}}>GRADE 3:4</div>
      <div style={{position: 'absolute', left: xReels, width: W, top: 520, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.ciano, opacity: reels * (1 - junta)}}>REELS 9:16</div>
      <Carimbo t={t} de={M.corta1 - 0.05} cor={COR.vermelho} tamanho={46} rot={-4} style={centro(1175)}>✂️ CORTA EM CIMA E EMBAIXO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- O porquê (3): título na ponta aparece pela metade ----------

const Porque3: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ese - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const W = 330;
  const capa = mola(t, M.titulo0 - 0.1, 12, 200);
  const grade = mola(t, M.quem - 0.1, 12, 200);
  const ponta = t >= M.ponta - 0.05 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 7)) : 0;
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 110, top: 500, width: W, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco, opacity: capa}}>SUA CAPA</div>
      <div style={{position: 'absolute', left: 110, top: 550, opacity: capa, translate: `${(1 - capa) * -80}px 0px`, borderRadius: 16, overflow: 'hidden', outline: ponta ? `5px solid rgba(255,77,94,${ponta})` : undefined}}>
        <Capa w={W} titulo="3 ERROS NO BOLO" pos="topo" />
      </div>
      <div style={{position: 'absolute', left: 470, top: 830, fontSize: 90, opacity: grade, fontFamily: MONT, fontWeight: 900, color: COR.cinza}}>→</div>
      <div style={{position: 'absolute', left: 640, top: 500, width: W, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco, opacity: grade}}>NO PERFIL</div>
      <div style={{position: 'absolute', left: 640, top: 550 + W * CORTE, opacity: grade, scale: String(0.8 + 0.2 * grade)}}>
        <Recorte w={W} borda={t >= M.metade - 0.05 ? COR.vermelho : undefined}>
          <Capa w={W} titulo="3 ERROS NO BOLO" pos="topo" />
        </Recorte>
      </div>
      <Etiqueta t={t} de={M.metade - 0.05} cor={COR.vermelho} tamanho={34} style={{left: 620, top: 1080, rotate: '4deg'}}>😕 SÓ METADE</Etiqueta>
      <Carimbo t={t} de={M.nao - 0.05} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(1160)}>🙅 NÃO TOCA</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: escolhe a capa (Editar capa → quadro bom ou imagem pronta) ----------

const QUADROS: [string, boolean][] = [['😑', false], ['🫣', false], ['😄', true], ['🙃', false], ['😶', false]];

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const tela = mola(t, M.hora - 0.1, 12, 200);
  const editou = t >= M.editar + 0.1;
  const fita = mola(t, M.escolhe2 - 0.1, 12, 200);
  const sel = interpolate(t, [M.escolhe2, M.quadro], [0, 2], {...clamp, easing: saida});
  const galeria = mola(t, M.sobe - 0.1, 11, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Titulo t={t} de={M.escolhe1 - 0.1} top={540} tamanho={52}>🖼️ ESCOLHE <span style={{color: COR.amarelo}}>A CAPA</span></Titulo>
      {tela > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 650, padding: 26, ...caixa, opacity: tela, translate: `0px ${(1 - tela) * 80}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.cinza, letterSpacing: 2}}>NOVO REELS</div>
          <div style={{display: 'flex', gap: 24, marginTop: 16, alignItems: 'center'}}>
            <div style={{borderRadius: 14, overflow: 'hidden', outline: editou ? `4px solid ${COR.verde}` : undefined}}>
              <Capa w={150} titulo={editou && t >= M.quadro ? 'BOLO DE POTE' : ''} pos="meio" fundo={FUNDOS[0]} emoji={t >= M.quadro ? '😄' : '😑'} tam={0.18} />
            </div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 30, color: COR.cinza}}>Escreva uma legenda…</div>
              <div style={{display: 'inline-block', marginTop: 18, padding: '14px 26px', borderRadius: 16, background: editou ? COR.azul : 'rgba(255,255,255,.14)', fontFamily: INTER, fontWeight: 800, fontSize: 32, color: COR.branco}}>Editar capa</div>
            </div>
          </div>
        </div>
      )}
      <Toque t={t} de={M.toca2 - 0.1} toque={M.editar} x={600} y={850} />
      {fita > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 1000, opacity: fita, translate: `0px ${(1 - fita) * 60}px`}}>
          <div style={{display: 'flex', gap: 12, justifyContent: 'center', position: 'relative'}}>
            {QUADROS.map(([emo], i) => (
              <div key={i} style={{width: 150, height: 200, borderRadius: 14, background: FUNDOS[0], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, opacity: Math.abs(i - sel) < 0.5 ? 1 : 0.55}}>{emo}</div>
            ))}
            <div style={{position: 'absolute', top: -8, left: (900 - 5 * 150 - 4 * 12) / 2 + sel * 162 - 8, width: 166, height: 216, borderRadius: 18, border: `6px solid ${t >= M.quadro ? COR.verde : COR.branco}`}} />
          </div>
          <Etiqueta t={t} de={M.quadro + 0.1} cor={COR.verde} tamanho={30} style={{left: 270, top: 230}}>✓ QUADRO BOM</Etiqueta>
        </div>
      )}
      {galeria > 0.01 && (
        <div style={{position: 'absolute', ...centro(1330), opacity: galeria, scale: String(interpolate(galeria, [0, 1], [1.5, 1]))}}>
          <div style={{padding: '16px 28px', borderRadius: 20, ...caixa, border: `4px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.branco}}>
            ou 📲 <span style={{color: COR.ciano}}>IMAGEM PRONTA</span> da galeria
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: título no meio da capa, grande, poucas palavras ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const W = 380;
  const H = (W * 16) / 9;
  const p2 = prog(t, M.assim - 0.15, 0.35);
  const janela = mola(t, M.meio - 0.1, 11, 220);
  const grande = interpolate(mola(t, M.grande - 0.05, 10, 230), [0, 1], [0.11, 0.17]);
  const texto = digitar(t, M.escreve0 - 0.05, M.meio, 'BOLO SECO?');
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <div style={{position: 'absolute', left: 110, top: 560, width: W, height: H, borderRadius: 18, overflow: 'hidden', opacity: mola(t, M.escreve0 - 0.15, 12, 200)}}>
          <Capa w={W} titulo={texto} pos="meio" fundo={FUNDOS[3]} emoji="🎂" tam={grande} />
          {janela > 0.01 && <div style={{position: 'absolute', left: 6, right: 6, top: W * CORTE, height: (W * 4) / 3, border: `5px dashed ${COR.amarelo}`, borderRadius: 8, opacity: janela}} />}
        </div>
        <Etiqueta t={t} de={M.meio - 0.05} cor={COR.amarelo} tamanho={32} style={{left: 540, top: 760}}>📍 NO MEIO</Etiqueta>
        <Etiqueta t={t} de={M.grande - 0.05} cor={COR.ciano} tamanho={32} style={{left: 540, top: 880}}>🔠 GRANDE</Etiqueta>
        <Etiqueta t={t} de={M.poucas - 0.05} cor={COR.verde} tamanho={32} style={{left: 540, top: 1000}}>✂️ POUCAS PALAVRAS</Etiqueta>
      </div>
      {p2 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 525, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.branco}}>NO PERFIL</div>
          <div style={{position: 'absolute', left: (1080 - 400) / 2, top: 580, scale: String(0.85 + 0.15 * p2)}}>
            <Recorte w={400} borda={t >= M.inteiro - 0.05 ? COR.verde : undefined}>
              <Capa w={400} titulo="BOLO SECO?" pos="meio" fundo={FUNDOS[3]} emoji="🎂" tam={0.17} />
            </Recorte>
          </div>
          <Carimbo t={t} de={M.inteiro - 0.05} cor={COR.verde} tamanho={48} rot={-4} style={centro(1150)}>✓ APARECE INTEIRO</Carimbo>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fecho: o perfil vira vitrine ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.pronto - 0.15, M.ponte - 0.15);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <Perfil e={1} top={420} />
      <GradePerfil t={t} de={M.pronto - 0.1} pos="meio" w={290} top={550} passo={0.07} />
      <Carimbo t={t} de={M.vitrine - 0.05} cor={COR.verde} tamanho={54} rot={-5} style={centro(1120)}>🛍️ VIROU VITRINE ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: fazer capa já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '🖼️', 'FAZER CAPA', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o Reels dos 3 erros do bolo na quinta, 19h.';
const LEGENDA_POST = 'O erro que deixa o seu bolo seco 🎂 (e como evitar).';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'radial-gradient(circle at 50% 60%, #F6D7B0 0%, #E9B98A 60%, #C98F5E 100%)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🧁</div>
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
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Porque3 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Fecho t={t} />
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
  // Abertura: perfil, grade e o corte de 1/4
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'risco', em: M.corta0, volume: 0.45},
  {som: 'whoosh_in', em: A1 - 0.27, volume: 0.45},
  {som: 'impacto', em: A1 + 0.1, volume: 0.6},
  // Porquê
  {som: 'pop', em: M.y2025 - 0.05, volume: 0.4},
  {som: 'swoosh', em: M.grade - 0.2, volume: 0.35},
  {som: 'ding', em: M.tres - 0.05, volume: 0.45},
  {som: 'swoosh', em: M.so - 0.3, volume: 0.4},
  {som: 'pop', em: M.reels - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.entao - 0.1, volume: 0.4},
  {som: 'risco', em: M.cima - 0.1, volume: 0.45},
  {som: 'risco', em: M.embaixo - 0.1, volume: 0.45},
  {som: 'impacto', em: M.corta1 - 0.05, volume: 0.45},
  {som: 'swoosh', em: M.ese - 0.3, volume: 0.35},
  {som: 'pop', em: M.titulo0 - 0.1, volume: 0.4},
  {som: 'pop', em: M.quem - 0.1, volume: 0.4},
  {som: 'risco', em: M.metade - 0.05, volume: 0.45},
  {som: 'impacto', em: M.nao - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.hora - 0.1, volume: 0.4},
  {som: 'toque', em: M.editar, volume: 0.6},
  {som: 'swoosh', em: M.escolhe2 - 0.1, volume: 0.35},
  {som: 'tique', em: M.escolhe2 + 0.3, volume: 0.4},
  {som: 'ding', em: M.quadro + 0.1, volume: 0.45},
  {som: 'pop', em: M.sobe - 0.1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'tecla', em: M.escreve0, volume: 0.4},
  {som: 'pop', em: M.meio - 0.05, volume: 0.4},
  {som: 'pop', em: M.grande - 0.05, volume: 0.45},
  {som: 'pop', em: M.poucas - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.assim - 0.15, volume: 0.4},
  {som: 'ding', em: M.inteiro - 0.05, volume: 0.5},
  // Fecho
  {som: 'swoosh', em: M.pronto - 0.15, volume: 0.4},
  {som: 'impacto', em: M.vitrine - 0.05, volume: 0.5},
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
    // Abre com o perfil e a grade (fora de cena); a Luísa fala "corta um quarto" em tela cheia; volta o motion com o −25%.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.12, 1.18], punch: true},
    {de: A1, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    [A1, T.meio],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'corta': COR.vermelho, 'quarto': COR.amarelo, 'comprido,': COR.ciano, 'embaixo.': COR.vermelho, 'metade': COR.vermelho, 'toca.': COR.vermelho, 'capa.': COR.amarelo, 'bom,': COR.verde, 'meio': COR.amarelo, 'grande,': COR.ciano, 'inteiro': COR.verde, 'vitrine.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
