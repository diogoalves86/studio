import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 037 · O Instagram esconde quase toda a sua legenda.
// No feed e no Reels só aparece o comecinho; o resto fica atrás do "… mais". Se o comecinho é "Bom dia, gente!", ninguém toca.
// Abertura (a legenda longa encolhendo até uma linha) → o porquê (a cortina com cadeado, "Bom dia, gente!" e passa)
// → dica 1: começa pelo que a pessoa ganha → dica 2: termina a primeira linha com uma promessa, o toque no "mais" abre tudo
// → ponte: o Digo Social é um site; acessa o Digo, tá no link da bio → CTA de seguir. Sem crédito extra: tudo animação.

const T = TRECHOS;
const M = {
  instagram: em('instagram'),
  esconde: em('esconde'),
  quase: em('quase'),
  legenda0: em('legenda'),
  feed: em('feed', T.meio),
  reels: em('reels', T.meio),
  comecinho: em('comecinho', T.meio),
  resto: em('resto'),
  escondido: em('escondido'),
  mais: em('mais', T.meio),
  bom: em('bom'),
  gente: em('gente'),
  ninguem: em('ninguém'),
  toca: em('toca'),
  ler: em('ler'),
  passa: em('passa'),
  primeira: em('primeira', T.meio),
  comeca: em('começa'),
  ganha: em('ganha'),
  tipo: em('tipo'),
  bolo: em('bolo'),
  seco: em('seco'),
  segunda: em('segunda'),
  termina: em('termina'),
  linha: em('linha'),
  promessa: em('promessa'),
  assim: em('assim'),
  comete: em('comete'),
  toca2: em('toca', em('comete')),
  mais2: em('mais', em('comete')),
  saber: em('saber'),
  pronto: em('pronto'),
  escondida: em('escondida'),
  escrever: em('escrever'),
  precisa: em('precisa'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve'),
  legenda: em('legenda', em('escreve')),
  agenda: em('agenda'),
  aprova: em('aprova', em('agenda')),
  acesse: em('acesse', em('aprova', em('agenda'))),
  link: em('link'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 036) ----------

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
    <div style={{position: 'absolute', left: 0, right: 0, top: 430, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.8, 1])), rotate: `${-4 + (1 - e) * 10}deg`, zIndex: 5}}>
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
    <div style={{position: 'absolute', opacity: e, scale: String(interpolate(e, [0, 1], [1.6, 1])), zIndex: 6, ...style}}>
      <div style={{padding: '12px 20px', borderRadius: 18, background: 'rgba(8,16,44,.95)', border: `4px solid ${cor}`, fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.branco, whiteSpace: 'nowrap', boxShadow: `0 0 30px ${cor}55`}}>{children}</div>
    </div>
  );
};

const digitar = (t: number, de: number, ate: number, texto: string) => {
  const L = Array.from(texto);
  return L.slice(0, Math.round(interpolate(t, [de, ate], [0, L.length], clamp))).join('');
};
const Cursor: React.FC<{t: number}> = ({t}) => <span style={{opacity: Math.round(t * 4) % 2 ? 1 : 0}}>▍</span>;

// ---------- O post do feed recriado (ilustrativo: perfil "ana.bolos") ----------
// `linha1`/`linha2`: o que aparece antes do "… mais"; `resto`: as linhas escondidas; `aberta` 0→1 abre a legenda;
// `cortina` cobre o resto com o cadeado; `luz` acende a primeira linha; `pulso` faz o "… mais" piscar.

const RESTO = ['1️⃣ Forno quente demais', '2️⃣ Tirar antes da hora', '3️⃣ Pouca manteiga', 'Salva pra lembrar no próximo bolo 💾'];

const Post: React.FC<{t: number; linha1: React.ReactNode; linha2?: React.ReactNode; aberta?: number; cortina?: number; luz?: number; pulso?: number; borda?: string; style?: React.CSSProperties}> = ({t, linha1, linha2, aberta = 0, cortina = 0, luz = 0, pulso = 0, borda = 'rgba(255,255,255,.12)', style}) => {
  const p = 0.5 + 0.5 * Math.abs(Math.sin(t * 6));
  const mais = (
    <span style={{color: pulso > 0.01 ? COR.ciano : '#8E8E8E', fontWeight: 700, display: 'inline-block', scale: String(1 + 0.25 * pulso * p), textShadow: pulso > 0.01 ? `0 0 ${20 * pulso}px ${COR.ciano}` : undefined}}> … mais</span>
  );
  return (
    <div style={{position: 'absolute', left: 80, width: 920, top: 540, borderRadius: 30, background: '#0E0E12', border: `4px solid ${borda}`, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,.55)', ...style}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 22px'}}>
        <div style={{width: 58, height: 58, borderRadius: 99, background: 'linear-gradient(135deg, #FFD25E, #FF4D5E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32}}>🎂</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 30, color: '#fff'}}>ana.bolos</div>
        <div style={{marginLeft: 'auto', fontSize: 34, color: '#fff'}}>⋯</div>
      </div>
      <div style={{height: interpolate(aberta, [0, 1], [250, 100], clamp), background: 'linear-gradient(135deg, #6B3F26, #C98A4B 55%, #F2C38B)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 150}}>🎂</div>
      <div style={{display: 'flex', gap: 26, padding: '14px 22px 4px', fontSize: 40, color: '#fff'}}>♡ <span>💬</span> <span>➤</span></div>
      <div style={{padding: '8px 22px 24px', fontFamily: INTER, fontWeight: 500, fontSize: 42, lineHeight: 1.3, color: '#F2F2F2'}}>
        <div style={{display: 'inline', background: luz > 0.01 ? `rgba(62,198,255,${0.28 * luz})` : undefined, boxShadow: luz > 0.01 ? `0 0 0 6px rgba(62,198,255,${0.28 * luz})` : undefined, borderRadius: 6}}>
          <b style={{fontWeight: 700}}>ana.bolos</b> {linha1}
          {linha2 && <> {linha2}</>}
        </div>
        {aberta < 0.5 && mais}
        <div style={{position: 'relative', marginTop: 10, height: interpolate(aberta, [0, 1], [cortina > 0.01 ? 130 : 0, 230], clamp), overflow: 'hidden'}}>
          <div style={{opacity: Math.max(aberta, 0.55 * cortina), filter: `blur(${(1 - aberta) * 7}px)`}}>
            {RESTO.map((l) => <div key={l}>{l}</div>)}
          </div>
          {cortina * (1 - aberta) > 0.01 && (
            <div style={{position: 'absolute', inset: 0, opacity: cortina * (1 - aberta), background: 'repeating-linear-gradient(135deg, rgba(10,12,24,.92) 0 18px, rgba(20,24,44,.92) 18px 36px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.cinza, translate: `0px ${(1 - cortina) * -150}px`}}>
              🔒 ESCONDIDO
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const LINHA_LONGA = 'Bom dia, gente! ☀️ Hoje eu quero contar uma coisa que aprendi depois de anos fazendo bolo: três erros que deixam a massa seca e como fugir deles…';

// ---------- Abertura: a legenda longa encolhe até uma linha ----------

// A abertura cobre o clipe até "sua": em "esconde" e "toda a" a boca da Luísa sai artificial (ver sincronia.md).
const A0 = em('sua') - 0.05;

const Abertura: React.FC<{t: number}> = ({t}) => {
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const encolhe = prog(t, 0.25, Math.max(0.3, M.esconde + 0.2 - 0.25), suave);
  const n = Math.round(interpolate(encolhe, [0, 1], [LINHA_LONGA.length, 16], clamp));
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: '#05091A', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, scale: String(1 + 0.05 * t), transformOrigin: '50% 45%'}}>
        <Post t={t} linha1={<>{Array.from(LINHA_LONGA).slice(0, n).join('')}</>} cortina={encolhe} pulso={encolhe} style={{top: 470}} />
      </div>
      <Etiqueta t={t} de={0.15} cor={COR.vermelho} style={{left: 360, top: 1360}}>🙈 ESCONDIDA</Etiqueta>
    </AbsoluteFill>
  );
};

const Alerta: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0, 12, 200) * (1 - prog(t, T.meio - 0.15, 0.3));
  const pulso = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
  const texto = mola(t, 0.05, 11, 220);
  return (
    <>
      <AbsoluteFill style={{pointerEvents: 'none', boxShadow: `inset 0 0 ${140 * pulso}px rgba(255,40,60,${0.7 * e})`, border: `${8 * e}px solid rgba(255,77,94,${0.8 * pulso * e})`}} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 270, textAlign: 'center', opacity: texto * (1 - prog(t, T.meio - 0.15, 0.3)), scale: String(interpolate(texto, [0, 1], [1.6, 1])), zIndex: 7}}>
        <div style={{display: 'inline-block', padding: '14px 26px', borderRadius: 24, background: 'rgba(20,4,8,.88)', border: `4px solid ${COR.vermelho}`, boxShadow: `0 0 ${40 * pulso}px rgba(255,77,94,.6)`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: COR.branco}}>
            <span style={{scale: String(1 + 0.12 * pulso), display: 'inline-block'}}>🙈</span> LEGENDA<br /><span style={{color: COR.vermelho}}>ESCONDIDA</span>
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
      <Carimbo t={t} de={M.legenda0 - 0.1} cor={COR.vermelho} tamanho={56} rot={-6} style={{left: 230, top: 1530}}>👀 SÓ 1 LINHA</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🎁 O QUE ELA GANHA', '👇 PROMESSA PRO MAIS'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): só aparece o comecinho; o resto fica atrás do "mais" ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.bom - 0.15);
  if (!st) return null;
  const post = mola(t, T.meio - 0.05, 12, 200);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', inset: 0, opacity: post, translate: `0px ${(1 - post) * 140}px`}}>
        <Post t={t} linha1="Hoje eu quero contar uma coisa…" luz={prog(t, M.comecinho - 0.1, 0.3)} cortina={prog(t, M.resto - 0.1, 0.4, saida)} pulso={prog(t, M.mais - 0.1, 0.2)} />
      </div>
      <Etiqueta t={t} de={M.feed - 0.1} cor={COR.ciano} style={{left: 140, top: 440}}>📱 Na tela do próprio Instagram</Etiqueta>
      <Etiqueta t={t} de={M.comecinho - 0.1} cor={COR.ciano} style={{left: 120, top: 680}}>👀 só isso aparece</Etiqueta>
      <Etiqueta t={t} de={M.mais - 0.1} cor={COR.vermelho} style={{left: 560, top: 760}}>👆 atrás do “mais”</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): "Bom dia, gente!"… ninguém toca pra ler, e passa ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.bom - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const sobe = prog(t, M.passa - 0.05, 0.45, suave);
  const ninguem = prog(t, M.ninguem - 0.1, 0.25);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', inset: 0, translate: `0px ${-1500 * sobe}px`}}>
        <Post t={t} linha1={<span style={{color: ninguem > 0.5 ? COR.vermelho : undefined}}>{digitar(t, M.bom - 0.05, M.gente + 0.2, 'Bom dia, gente! ☀️')}</span>} cortina={1} borda={ninguem > 0.5 ? COR.vermelho : undefined} />
      </div>
      <Etiqueta t={t} de={M.ninguem - 0.1} cor={COR.vermelho} style={{left: 520, top: 700, opacity: 1 - sobe}}>✕ 0 toques no “mais”</Etiqueta>
      {t >= M.passa - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center'}}>
          <Carimbo t={t} de={M.passa - 0.05} cor={COR.vermelho} tamanho={60} rot={-4} style={{position: 'relative'}}>PRÓXIMO ⬆️</Carimbo>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: começa pelo que a pessoa ganha ----------

const GANHO = 'O erro que deixa o seu bolo seco 🎂';

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const risca = prog(t, M.comeca - 0.05, 0.35);
  const novo = t >= M.tipo - 0.1;
  const linha = novo ? (
    <span style={{color: COR.verde, fontWeight: 700}}>{digitar(t, M.tipo - 0.1, M.seco + 0.1, GANHO)}{t < M.seco + 0.1 && <Cursor t={t} />}</span>
  ) : (
    <span style={{position: 'relative', color: COR.cinza}}>
      Bom dia, gente! ☀️
      <span style={{position: 'absolute', left: 0, top: '55%', height: 5, width: `${100 * risca}%`, background: COR.vermelho, borderRadius: 3}} />
    </span>
  );
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Post t={t} linha1={linha} cortina={1} luz={novo ? 1 : 0} borda={t >= M.seco ? COR.verde : undefined} />
      <Etiqueta t={t} de={M.ganha - 0.1} cor={COR.amarelo} style={{left: 500, top: 700}}>🎁 O QUE ELA GANHA</Etiqueta>
      <Carimbo t={t} de={M.seco - 0.05} cor={COR.verde} tamanho={44} rot={-5} style={{left: 200, top: 1230}}>DÁ VONTADE DE LER ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: termina a primeira linha com uma promessa; o toque no "mais" abre tudo ----------

const PROMESSA = '… e o segundo, quase todo mundo comete 👇';

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const abre = prog(t, M.mais2 + 0.1, 0.5, saida);
    return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', inset: 0}}>
        <Post
          t={t}
          linha1={<span style={{color: COR.verde, fontWeight: 700}}>{GANHO}</span>}
          linha2={t >= M.assim - 0.1 ? <span style={{color: COR.amarelo, fontWeight: 700}}>{digitar(t, M.assim - 0.1, M.comete + 0.2, PROMESSA)}</span> : undefined}
          cortina={1}
          aberta={abre}
          luz={prog(t, M.linha - 0.1, 0.3)}
          pulso={prog(t, M.toca2 - 0.2, 0.2) * (1 - abre)}
          borda={abre > 0.5 ? COR.verde : undefined}
        />
      </div>
      <Etiqueta t={t} de={M.promessa - 0.1} cor={COR.amarelo} style={{left: 600, top: 700, opacity: 1 - abre}}>👇 uma promessa</Etiqueta>
      <Toque t={t} de={M.toca2 - 0.35} toque={M.mais2} x={490} y={1040} />
      <Carimbo t={t} de={M.saber - 0.1} cor={COR.verde} tamanho={44} rot={-5} style={{left: 220, top: 1250}}>TOCOU NO “MAIS” ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Fecho: a legenda para de ficar escondida ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.pronto - 0.15, M.escrever - 0.15);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', inset: 0}}>
        <Post t={t} linha1={<span style={{color: COR.verde, fontWeight: 700}}>{GANHO}</span>} linha2={<span style={{color: COR.amarelo, fontWeight: 700}}>{PROMESSA}</span>} aberta={1} borda={COR.verde} />
      </div>
      <Carimbo t={t} de={M.escondida - 0.1} cor={COR.verde} tamanho={46} rot={-4} style={{left: 190, top: 1250}}>📖 LEGENDA À VISTA ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: escrever legenda dá trabalho, não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.escrever - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.escrever - 0.1, 11, 220);
  const b = mola(t, M.precisa - 0.1, 11, 220);
  const linha = (e: number, cor: string, icone: string, verbo: string, resto: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 36px', borderRadius: 32, ...caixa, border: `4px solid ${cor}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
      <div style={{fontSize: 90}}>{icone}</div>
      <div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 58, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '✍️', 'ESCREVER LEGENDA', 'já dá trabalho 😮‍💨')}
        {linha(b, COR.verde, '📲', 'NÃO PRECISA', 'dar trabalho ✓')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o Reels do bolo de cenoura na quinta, 19h.';
const LEGENDA_POST = 'O erro que deixa o seu bolo seco 🎂 (o segundo, quase todo mundo comete) 👇';

const Ponte2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.digo1 - 0.15, T.b - 0.1);
  if (!st) return null;
  const logo = mola(t, M.digo1 - 0.1, 11, 190);
  const sug = mola(t, M.sugere - 0.1, 12, 200);
  const pronto = mola(t, M.escreve - 0.1, 12, 200);
  const agenda = mola(t, M.agenda - 0.1, 10, 230);
  const aprovado = t >= M.aprova + 0.12;
  const site = mola(t, M.site - 0.1, 10, 230);
  const acessa = mola(t, M.acesse - 0.12, 10, 230);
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
          {digitar(t, M.sugere, M.escreve - 0.15, SUGESTAO)}
          {t < M.escreve - 0.15 && <Cursor t={t} />}
        </div>
      </div>
      {pronto > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 790, padding: 30, ...caixa, border: `4px solid ${COR.verde}`, opacity: pronto * (1 - 0.5 * acessa), translate: `0px ${(1 - pronto) * 80}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.verde, letterSpacing: 2}}>POST PRONTO</div>
          <div style={{marginTop: 14, display: 'flex', gap: 20, alignItems: 'center'}}>
            <div style={{position: 'relative', width: 120, height: 190, borderRadius: 16, overflow: 'hidden', background: 'linear-gradient(135deg, #6B3F26, #C98A4B 55%, #F2C38B)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64}}>
              🎂
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,.6)'}}>▶</div>
            </div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 28, lineHeight: 1.3, color: COR.branco, minHeight: 80}}>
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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: COR.ciano, marginBottom: 18}}>📝 PRIMEIRA LINHA QUE PRENDE</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>🎁 Começa pelo que a pessoa ganha<br />👇 Termina com uma promessa</div>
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
  {som: 'whoosh_out', em: A0 - 0.1, volume: 0.45},
  {som: 'impacto', em: M.legenda0 - 0.1, volume: 0.65},
  // Porquê
  {som: 'whoosh_in', em: T.meio - 0.05, volume: 0.4},
  {som: 'pop', em: M.feed - 0.1, volume: 0.4},
  {som: 'risco', em: M.comecinho - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.resto - 0.1, volume: 0.4},
  {som: 'pop', em: M.mais - 0.1, volume: 0.45},
  {som: 'tecla', em: M.bom - 0.05, volume: 0.45},
  {som: 'impacto', em: M.ninguem - 0.1, volume: 0.45},
  {som: 'whoosh_out', em: M.passa - 0.05, volume: 0.5},
  {som: 'impacto', em: M.passa, volume: 0.45},
  // Dicas
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'risco', em: M.comeca - 0.05, volume: 0.45},
  {som: 'pop', em: M.ganha - 0.1, volume: 0.45},
  {som: 'tecla', em: M.tipo - 0.1, volume: 0.45},
  {som: 'ding', em: M.seco - 0.05, volume: 0.5},
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.promessa - 0.1, volume: 0.4},
  {som: 'tecla', em: M.assim - 0.1, volume: 0.45},
  {som: 'toque', em: M.mais2, volume: 0.6},
  {som: 'whoosh_in', em: M.mais2 + 0.1, volume: 0.4},
  {som: 'ding', em: M.saber - 0.1, volume: 0.5},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'ding', em: M.escondida - 0.1, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.escrever - 0.15, volume: 0.4},
  {som: 'pop', em: M.precisa - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.digo1 - 0.1, volume: 0.45},
  {som: 'pop', em: M.site - 0.1, volume: 0.45},
  {som: 'tecla', em: M.sugere, volume: 0.35},
  {som: 'pop', em: M.escreve - 0.1, volume: 0.4},
  {som: 'tecla', em: M.legenda, volume: 0.35},
  {som: 'pop', em: M.agenda - 0.1, volume: 0.4},
  {som: 'toque', em: M.aprova, volume: 0.6},
  {som: 'ding', em: M.aprova + 0.12, volume: 0.55},
  {som: 'impacto', em: M.acesse - 0.12, volume: 0.5},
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
    // Até "quase" a abertura (a legenda encolhendo) cobre o começo do clipe.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.14, 1.22], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // "Bom dia, gente!" e as frases das dicas já aparecem digitadas no post
    [M.bom - 0.1, M.ninguem - 0.05],
    [M.tipo - 0.1, M.segunda - 0.15],
    [M.assim - 0.1, M.toca2 - 0.05],
    // "TOCOU NO MAIS" e "LEGENDA À VISTA" já fecham a frase na tela
    [M.saber - 0.1, M.escrever - 0.15],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'legenda.': COR.vermelho, 'mais.': COR.ciano, 'passa.': COR.vermelho, 'ganha.': COR.verde, 'promessa.': COR.verde, 'saber.': COR.verde, 'escondida.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
