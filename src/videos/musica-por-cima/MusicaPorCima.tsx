import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 052 · Quem assiste sai do seu vídeo, e a culpa é da música.
// Música no mesmo volume da voz faz quem assiste se esforçar para entender, cansar e passar. Dica 1: no editor, abaixa a
// música até quase sumir (de fundo, voz na frente). Dica 2: música sem letra (letra cantada por cima da fala = duas pessoas
// falando ao mesmo tempo). Ponte: o Digo Social é um site; "Acesse digosocial.com". CTA de seguir. Código-base: 051.

const T = TRECHOS;
const abaixa = em('abaixa');
const sem = em('sem');
const letra1 = em('letra', sem);
const M = {
  sai: em('sai'),
  e0: em('e'),
  culpa: em('culpa'),
  musica0: em('música'),
  musica1: em('música', T.meio),
  animada: em('animada'),
  volume1: em('volume'),
  voz1: em('voz', T.meio),
  ai: em('aí'),
  esforcar: em('esforçar'),
  entender: em('entender'),
  cansa: em('cansa'),
  passa: em('passa'),
  proximo: em('próximo'),
  primeira: em('primeira'),
  editor: em('editor'),
  abaixa,
  volume2: em('volume', abaixa),
  sumir: em('sumir'),
  fundo: em('fundo'),
  baixinha: em('baixinha'),
  frente: em('frente'),
  segunda: em('segunda'),
  escolhe: em('escolhe'),
  sem,
  letra1,
  cantada: em('cantada'),
  duas: em('duas'),
  tempo: em('tempo'),
  pronto: em('pronto'),
  entende: em('entende'),
  fim: em('fim'),
  ponte: em('e', em('fim')),
  fazer: em('editar'),
  postar: em('postar'),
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

// ---------- Peças comuns (iguais ao 049) ----------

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


// ---------- Peças do 052: faders de volume, ondas de som e o Reels que a pessoa passa ----------

// Fader vertical de volume (0–100).
const Fader: React.FC<{t: number; nivel: number; cor: string; emo: string; nome: string; e?: number; alto?: number}> = ({t, nivel, cor, emo, nome, e = 1, alto = 420}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: e, scale: String(0.7 + 0.3 * e)}}>
    <div style={{position: 'relative', width: 120, height: alto, borderRadius: 30, background: 'rgba(255,255,255,.08)', border: '3px solid rgba(255,255,255,.2)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${nivel}%`, background: `linear-gradient(0deg, ${cor}, ${cor}99)`}} />
      {Array.from({length: 10}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 14, right: 14, bottom: `${i * 10 + 4}%`, height: 4, borderRadius: 4, background: 'rgba(10,20,48,.35)'}} />
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: `calc(${nivel}% - 4px)`, height: 8, background: '#fff', opacity: 0.9 + 0.1 * Math.sin(t * 8)}} />
    </div>
    <div style={{fontSize: 70}}>{emo}</div>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: cor}}>{nome}</div>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{Math.round(nivel)}%</div>
  </div>
);

// Ondinha de equalizador.
const Onda: React.FC<{t: number; cor: string; forca: number; n?: number}> = ({t, cor, forca, n = 14}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 120}}>
    {Array.from({length: n}, (_, i) => {
      const a = 0.25 + 0.75 * Math.abs(Math.sin(t * (6 + i * 1.3) + i));
      return <div key={i} style={{width: 14, borderRadius: 99, height: 10 + 100 * a * forca, background: cor}} />;
    })}
  </div>
);

const ReelsMini: React.FC<{w: number; e?: number; children?: React.ReactNode}> = ({w, e = 1, children}) => (
  <div style={{position: 'relative', width: w, height: w * 1.45, borderRadius: 34, overflow: 'hidden', background: 'linear-gradient(170deg, #7F5AF0 0%, #2CB1BC 100%)', opacity: e, scale: String(0.85 + 0.15 * e), boxShadow: '0 30px 80px rgba(0,0,0,.5)', border: '5px solid #fff'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: w * 0.28, textAlign: 'center', fontSize: w * 0.34}}>🗣️</div>
    <div style={{position: 'absolute', left: 22, top: 22, display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 50, height: 50, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26}}>🍓</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,.4)'}}>sua.loja</div>
    </div>
    <div style={{position: 'absolute', left: 22, right: 22, bottom: 22, fontFamily: INTER, fontWeight: 700, fontSize: 26, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,.5)'}}>♪ Música animada · ÁUDIO ALTO</div>
    {children}
  </div>
);

// ---------- Abertura: quem assiste sai do seu vídeo ----------

const A0 = M.e0 - 0.08;
// o sincronia.md marca 2,42–2,65 s («é») como artificial: a Luísa vai para o card antes do "é".
const A1 = em('é', M.culpa) - 0.12;

// Conteúdo ao lado do card no fim do gancho: a culpada é a música.
const Culpada: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A1 - 0.1 || t >= T.meio + 0.15) return null;
  const sai = prog(t, T.meio - 0.1, 0.25);
  const e = mola(t, M.musica0 - 0.05, 10, 230);
  return (
    <div style={{position: 'absolute', left: 64, width: 520, top: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, opacity: 1 - sai}}>
      {e > 0.01 && (
        <>
          <div style={{fontSize: 210, opacity: e, scale: String(interpolate(e, [0, 1], [1.8, 1])), rotate: `${Math.sin(t * 14) * 6}deg`}}>🎵</div>
          <div style={{opacity: e, rotate: '-5deg'}}>
            <Pilula cor={COR.vermelho} tamanho={52}>A MÚSICA ✕</Pilula>
          </div>
        </>
      )}
    </div>
  );
};

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const r = mola(t, 0, 12, 200);
  const passa = suave(prog(t, M.sai, 0.45));
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 290, top: 400, translate: `0px ${-passa * 1200}px`, rotate: `${-passa * 6}deg`}}>
        <ReelsMini w={500} e={r}>
          <div style={{position: 'absolute', right: 26, top: 300, display: 'flex', flexDirection: 'column', gap: 10}}>
            <Onda t={t} cor="#fff" forca={1} n={5} />
          </div>
        </ReelsMini>
      </div>
      {passa > 0.05 && <Toque t={t} de={M.sai - 0.2} toque={M.sai} x={560} y={1050} />}
      <Carimbo t={t} de={M.sai + 0.1} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(900)}>👆 PASSOU</Carimbo>
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho (família 2, culpa no lugar errado), em amarelo: sem alerta vermelho.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  return (
    <div style={{position: 'absolute', ...centro(250), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: COR.branco, whiteSpace: 'nowrap'}}>
        🕵️ QUEM É O <span style={{color: COR.amarelo}}>CULPADO?</span>
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🎚️ MÚSICA BAIXINHA', '🎹 SEM LETRA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): música animada no mesmo volume da voz ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.ai - 0.15);
  if (!st) return null;
  const mus = mola(t, M.musica1 - 0.1, 12, 220);
  const voz = mola(t, M.voz1 - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.volume1 - 0.1} top={440} tamanho={56}>NO <span style={{color: COR.vermelho}}>MESMO VOLUME</span></Titulo>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 120}}>
        <Fader t={t} nivel={100 * suave(prog(t, M.musica1, 0.5))} cor={COR.vermelho} emo="🎵" nome="MÚSICA" e={mus} />
        {voz > 0.01 && <Fader t={t} nivel={100 * suave(prog(t, M.voz1, 0.4))} cor={COR.ciano} emo="🗣️" nome="SUA VOZ" e={voz} />}
      </div>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): esforço para entender, cansa e passa ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ai - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const balao = mola(t, M.esforcar - 0.1, 12, 220);
  const queda = suave(prog(t, M.cansa, 0.8));
  const ret = mola(t, M.cansa - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(450), opacity: mola(t, M.ai, 12, 220)}}>
        <div style={{fontSize: 170}}>👂</div>
      </div>
      {balao > 0.01 && (
        <div style={{position: 'absolute', left: 120, right: 120, top: 700, padding: '26px 30px', borderRadius: 30, background: '#fff', opacity: balao, scale: String(0.7 + 0.3 * balao), rotate: `${Math.sin(t * 20) * 1.2}deg`, fontFamily: INTER, fontWeight: 800, fontSize: 42, color: '#121735', textAlign: 'center', filter: `blur(${1.5 * Math.abs(Math.sin(t * 7))}px)`}}>
          “O pre… <span style={{color: COR.vermelho}}>♪♫</span> …de hoj… <span style={{color: COR.vermelho}}>♫♪</span>” 🤔
        </div>
      )}
      {ret > 0.01 && (
        <div style={{position: 'absolute', left: 120, right: 120, top: 900, opacity: ret}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.cinza, letterSpacing: 2, marginBottom: 10}}>👀 QUEM AINDA ESTÁ ASSISTINDO</div>
          <div style={{height: 34, borderRadius: 99, background: 'rgba(255,255,255,.12)'}}>
            <div style={{width: `${100 - 82 * queda}%`, height: '100%', borderRadius: 99, background: queda > 0.5 ? COR.vermelho : COR.amarelo}} />
          </div>
        </div>
      )}
      <Carimbo t={t} de={M.passa - 0.05} cor={COR.vermelho} tamanho={54} rot={-5} style={centro(1060)}>👆 PASSA PRO PRÓXIMO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: no editor, abaixa a música até quase sumir ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const ed = mola(t, M.editor - 0.1, 12, 210);
  const nivel = interpolate(t, [M.abaixa, M.sumir + 0.3], [100, 10], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 140, right: 140, top: 540, padding: '24px 30px 30px', ...caixa, border: `4px solid ${COR.ciano}`, opacity: ed, translate: `0px ${(1 - ed) * 80}px`}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.ciano, letterSpacing: 2, textAlign: 'center', marginBottom: 20}}>🎚️ NO EDITOR</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 110}}>
          <Fader t={t} nivel={nivel} cor={nivel < 30 ? COR.verde : COR.vermelho} emo="🎵" nome="MÚSICA" alto={270} />
          <Fader t={t} nivel={100} cor={COR.ciano} emo="🗣️" nome="SUA VOZ" alto={270} />
        </div>
      </div>
      {t >= M.abaixa && t < M.sumir + 0.4 && <Toque t={t} de={M.abaixa - 0.2} toque={M.abaixa} x={380} y={720 + (100 - nivel) * 2.1} />}
      <Etiqueta t={t} de={M.fundo - 0.1} cor={COR.verde} tamanho={28} style={{left: 50, top: 1190, rotate: '-3deg'}}>🎵 DE FUNDO, BAIXINHA</Etiqueta>
      <Etiqueta t={t} de={M.frente - 0.1} cor={COR.ciano} tamanho={28} style={{right: 50, top: 1190, rotate: '3deg'}}>🗣️ VOZ NA FRENTE</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: música sem letra ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const bom = mola(t, M.sem - 0.1, 12, 220);
  const ruim = mola(t, M.cantada - 0.1, 12, 220);
  const card = (e: number, cor: string, emo: string, titulo: string, marca: string, conteudo: React.ReactNode) => (
    <div style={{width: 400, height: 470, borderRadius: 34, ...caixa, border: `5px solid ${cor}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: e, scale: String(0.7 + 0.3 * e)}}>
      <div style={{fontSize: 120}}>{emo}</div>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 38, color: cor}}>{titulo}</div>
      {conteudo}
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 60, color: cor}}>{marca}</div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Titulo t={t} de={M.escolhe - 0.1} top={540} tamanho={52}>🎹 MÚSICA <span style={{color: COR.verde}}>SEM LETRA</span></Titulo>
      <div style={{position: 'absolute', left: 60, right: 60, top: 660, display: 'flex', justifyContent: 'space-between'}}>
        {card(ruim, COR.vermelho, '🎤', 'COM LETRA', '✕', <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: COR.branco}}>🗣️ + 🎤 = 😵</div>)}
        {card(bom, COR.verde, '🎹', 'SEM LETRA', '✓', <Onda t={t} cor={COR.verde} forca={0.35} n={9} />)}
      </div>
      <Carimbo t={t} de={M.duas - 0.05} cor={COR.vermelho} tamanho={44} rot={-4} style={centro(1170)}>😵 DUAS PESSOAS FALANDO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Fecho: entende de primeira e fica até o fim ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const e = mola(t, M.entende - 0.1, 12, 220);
  const enche = suave(prog(t, M.entende, 1.6));
  return (
    <AbsoluteFill style={st}>
      <Carimbo t={t} de={M.entende - 0.1} cor={COR.verde} tamanho={54} rot={-4} style={centro(560)}>✓ ENTENDE DE PRIMEIRA</Carimbo>
      <div style={{position: 'absolute', left: 120, right: 120, top: 800, opacity: e}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.cinza, letterSpacing: 2, marginBottom: 10}}>👀 QUEM ESTÁ ASSISTINDO</div>
        <div style={{height: 34, borderRadius: 99, background: 'rgba(255,255,255,.12)'}}>
          <div style={{width: `${30 + 70 * enche}%`, height: '100%', borderRadius: 99, background: COR.verde}} />
        </div>
      </div>
      <Etiqueta t={t} de={M.fim - 0.1} cor={COR.verde} tamanho={40} style={{left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center'}}>🏁 FICA ATÉ O FIM</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Ponte: editar o vídeo já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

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
        {linha(a, COR.amarelo, '✂️', 'EDITAR O VÍDEO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o vídeo do sabor novo na sexta, 19h.';
const LEGENDA_POST = 'Sabor novo chegando: prova e me conta 🍓';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🍓</div>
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
      <Culpada t={t} />
      <Porque1 t={t} />
      <Porque2 t={t} />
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
  // Abertura: o Reels sobe (passou) e a Luísa diz de quem é a culpa
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'whoosh_out', em: M.sai - 0.1, volume: 0.5},
  {som: 'impacto', em: M.sai + 0.1, volume: 0.5},
  {som: 'impacto', em: M.musica0 - 0.05, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.musica1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.volume1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.voz1 - 0.1, volume: 0.4},
  {som: 'swoosh', em: M.ai - 0.3, volume: 0.35},
  {som: 'pop', em: M.esforcar - 0.1, volume: 0.4},
  {som: 'risco', em: M.cansa, volume: 0.4},
  {som: 'impacto', em: M.passa - 0.05, volume: 0.55},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.editor - 0.1, volume: 0.4},
  {som: 'risco', em: M.abaixa, volume: 0.45},
  {som: 'ding', em: M.sumir + 0.2, volume: 0.45},
  {som: 'pop', em: M.fundo - 0.1, volume: 0.4},
  {som: 'pop', em: M.frente - 0.1, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.escolhe - 0.1, volume: 0.4},
  {som: 'ding', em: M.sem - 0.1, volume: 0.4},
  {som: 'pop', em: M.cantada - 0.1, volume: 0.4},
  {som: 'impacto', em: M.duas - 0.05, volume: 0.5},
  // Fecho
  {som: 'swoosh', em: M.pronto - 0.15, volume: 0.4},
  {som: 'impacto', em: M.entende - 0.1, volume: 0.5},
  {som: 'ding', em: M.fim - 0.1, volume: 0.5},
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
    // Abre com o Reels que a pessoa passa (fora de cena); a Luísa diz "e a culpa é da música" em tela cheia, com punch-in.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.12, 1.18], punch: true},
    {de: A1, modo: 'card'},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'música.': COR.vermelho, 'voz.': COR.ciano, 'próximo.': COR.vermelho, 'sumir.': COR.verde, 'frente.': COR.ciano, 'letra.': COR.verde, 'tempo.': COR.vermelho, 'fim.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
