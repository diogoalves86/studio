import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 064 · Tem cliente seu que só usa Facebook e nunca viu o seu Reels, né?
// O Instagram tem uma opção que recomenda os seus Reels no Facebook, até pra quem não te segue (Central de Ajuda do
// Instagram). Ela pode estar desligada. Dica 1: na última tela, antes de compartilhar, liga "Recomendar no Facebook".
// Dica 2: pra valer em todos: perfil → menu → Compartilhamento e remixes → liga "Recomendar no Facebook". Só vale pros
// próximos. Ponte: "Acesse digosocial.com". CTA de seguir. Base: 063. Telas recriadas (ilustrativas), sem logo de marca.

const T = TRECHOS;
const primeira = em('primeira', T.meio - 0.01);
const segunda = em('segunda', T.meio - 0.01);
const pensar = em('pensar');
const M = {
  cliente: em('cliente'),
  usa: em('usa'),
  face0: em('facebook'),
  nunca: em('nunca'),
  viu: em('viu'),
  reels0: em('reels'),
  ne: em('né'),
  opcao: em('opção'),
  recomenda: em('recomenda'),
  face1: em('facebook', T.meio),
  ate: em('até'),
  segueMeio: em('segue', T.meio),
  ta: em('tá', T.meio),
  ajuda: em('ajuda'),
  desligada: em('desligada'),
  primeira,
  ultima: em('última'),
  compartilhar: em('compartilhar'),
  procura: em('procura'),
  recomendar1: em('recomendar', primeira),
  ligado: em('ligado'),
  segunda,
  todos: em('todos'),
  perfil: em('perfil'),
  menu: em('menu'),
  compartilhamento: em('compartilhamento'),
  liga: em('liga', segunda),
  recomendar2: em('recomendar', segunda),
  proximos: em('próximos'),
  postou: em('postou'),
  mudam: em('mudam'),
  ponte: em('e', em('mudam')),
  fazer: pensar,
  postar: em('postar', pensar),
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

// ---------- Peças do 064: telas recriadas (ilustrativas), sem logos de marca ----------

const AZUL_FB = '#1877F2';

// Chave liga/desliga.
const Chave: React.FC<{on: number; tamanho?: number}> = ({on, tamanho = 1}) => (
  <div style={{width: 96 * tamanho, height: 54 * tamanho, borderRadius: 99, background: on > 0.5 ? COR.verde : 'rgba(255,255,255,.22)', position: 'relative', flexShrink: 0, transition: 'none'}}>
    <div style={{position: 'absolute', top: 5 * tamanho, left: (5 + 42 * on) * tamanho, width: 44 * tamanho, height: 44 * tamanho, borderRadius: 99, background: '#fff', boxShadow: '0 3px 8px rgba(0,0,0,.35)'}} />
  </div>
);

// Mini Reels (bolo) usado como "o seu Reels".
const MiniReels: React.FC<{largura: number; style?: React.CSSProperties; apagado?: number}> = ({largura, style, apagado = 0}) => (
  <div style={{width: largura, height: largura * 1.6, borderRadius: largura * 0.1, overflow: 'hidden', border: '5px solid #fff', background: 'linear-gradient(170deg, #FFB347, #FF6F61)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: largura * 0.5, boxShadow: '0 20px 50px rgba(0,0,0,.5)', filter: `grayscale(${apagado}) brightness(${1 - 0.4 * apagado})`, position: 'relative', ...style}}>
    🎂
    <div style={{position: 'absolute', left: 10, bottom: 10, fontFamily: INTER, fontWeight: 800, fontSize: largura * 0.1, color: '#fff'}}>▶ sua.loja</div>
  </div>
);

// Celular genérico com cabeçalho de rede (nome em texto).
const Celular: React.FC<{e: number; left: number; top: number; largura: number; titulo: string; corTitulo: string; children?: React.ReactNode}> = ({e, left, top, largura, titulo, corTitulo, children}) => (
  <div style={{position: 'absolute', left, top, width: largura, height: largura * 1.75, borderRadius: 48, border: '7px solid #fff', overflow: 'hidden', background: '#0E1424', opacity: e, scale: String(0.85 + 0.15 * e), boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
    <div style={{height: 84, display: 'flex', alignItems: 'center', paddingLeft: 26, fontFamily: MONT, fontWeight: 900, fontSize: 36, color: corTitulo, borderBottom: '2px solid rgba(255,255,255,.1)'}}>{titulo}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 84, bottom: 0}}>{children}</div>
  </div>
);

// Linha de configuração com chave.
const LinhaConfig: React.FC<{texto: string; on: number; destaque?: number; icone?: string}> = ({texto, on, destaque = 0, icone}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 26px', borderRadius: 18, background: `rgba(255,216,77,${0.16 * destaque})`, border: `3px solid rgba(255,216,77,${destaque})`}}>
    {icone && <div style={{fontSize: 40}}>{icone}</div>}
    <div style={{flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 32, color: COR.branco}}>{texto}</div>
    <Chave on={on} />
  </div>
);

// Selo de fonte.
const SeloFonte: React.FC<{t: number; de: number; top: number}> = ({t, de, top}) => {
  const mola = useMola();
  const e = mola(t, de, 11, 220);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: e, translate: `0px ${(1 - e) * 40}px`}}>
      <div style={{padding: '14px 24px', borderRadius: 18, background: 'rgba(255,255,255,.95)', fontFamily: INTER, fontWeight: 800, fontSize: 30, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>📌 Fonte: Central de Ajuda do Instagram</div>
    </div>
  );
};

// ---------- Abertura: a cliente que só usa Facebook e nunca viu o seu Reels (família 4, pergunta) ----------

// A0 = quando a Luísa entra em tela cheia (definido pelos momentos artificiais do sincronia.md).
// Momento artificial do clipe em «e nunca» (2,14–2,42 s): a Luísa só entra em "viu".
const A0 = M.viu;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const cel = mola(t, 0, 14, 220);
  const rola = (t * 220) % 340;
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Celular e={cel} left={290} top={430} largura={500} titulo="facebook" corTitulo={AZUL_FB}>
        <div style={{position: 'absolute', left: 20, right: 20, top: -rola, display: 'flex', flexDirection: 'column', gap: 20}}>
          {Array.from({length: 6}, (_, i) => (
            <div key={i} style={{height: 320, borderRadius: 20, background: 'rgba(255,255,255,.08)', padding: 18}}>
              <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
                <div style={{width: 50, height: 50, borderRadius: 99, background: ['#F4A261', '#90BE6D', '#577590'][i % 3]}} />
                <div style={{width: 180, height: 18, borderRadius: 9, background: 'rgba(255,255,255,.3)'}} />
              </div>
              <div style={{marginTop: 18, height: 200, borderRadius: 14, background: ['#2A9D8F', '#E76F51', '#8D99AE'][i % 3], opacity: 0.6}} />
            </div>
          ))}
        </div>
      </Celular>
      <Etiqueta t={t} de={M.cliente - 0.1} cor={COR.ciano} tamanho={36} style={centro(262)}>👩🏽 sua cliente</Etiqueta>
      <Etiqueta t={t} de={M.face0 - 0.1} cor={AZUL_FB} tamanho={34} style={centro(350)}>📘 só usa Facebook</Etiqueta>
      <MiniReels largura={150} apagado={1} style={{position: 'absolute', left: 820, top: 520, rotate: '8deg', opacity: t >= M.nunca - 0.2 ? 1 : 0}} />
      <Carimbo t={t} de={M.nunca - 0.05} cor={COR.vermelho} tamanho={52} rot={-6} style={centro(860)}>👀 NUNCA VIU ✕</Carimbo>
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
      <div style={{padding: '14px 28px', borderRadius: 24, background: AZUL_FB, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#fff', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        📘 NUNCA VIU O SEU REELS?
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['✅ LIGA AO POSTAR', '⚙️ LIGA PRA TODOS'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: a opção que leva o Reels pro Facebook ----------

const Caixa: React.FC<{e: number; cor: string; icone: string; nome: string; style: React.CSSProperties}> = ({e, cor, icone, nome, style}) => (
  <div style={{position: 'absolute', width: 340, padding: '26px 0', borderRadius: 30, ...caixa, border: `5px solid ${cor}`, textAlign: 'center', opacity: e, scale: String(0.7 + 0.3 * e), ...style}}>
    <div style={{fontSize: 80}}>{icone}</div>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: cor, marginTop: 6}}>{nome}</div>
  </div>
);

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.ta - 0.15;
  const viaja = suave(prog(t, M.recomenda, 1.0));
  const chave = 1 - suave(prog(t, M.desligada, 0.35));
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <Caixa e={mola(t, T.meio, 12, 220)} cor={COR.ciano} icone="📸" nome="Instagram" style={{left: 60, top: 560}} />
          <Caixa e={mola(t, M.face1 - 0.1, 12, 220)} cor={AZUL_FB} icone="📘" nome="Facebook" style={{left: 680, top: 560}} />
          {t >= M.opcao - 0.1 && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center'}}>
              <Etiqueta t={t} de={M.opcao - 0.1} cor={'#FFD84D'} tamanho={34} style={{position: 'relative'}}>⚙️ uma opção</Etiqueta>
            </div>
          )}
          {t >= M.recomenda - 0.05 && <MiniReels largura={170} style={{position: 'absolute', left: 145 + 620 * viaja, top: 820 - 160 * Math.sin(Math.PI * viaja), rotate: `${-8 + 16 * viaja}deg`}} />}
          <Etiqueta t={t} de={M.ate - 0.1} cor={COR.verde} tamanho={40} style={centro(1150)}>👥 até pra quem não te segue</Etiqueta>
        </>
      )}
      {fB && (
        <>
          <SeloFonte t={t} de={M.ta - 0.1} top={470} />
          <div style={{position: 'absolute', left: 120, right: 120, top: 640, opacity: mola(t, M.ta - 0.1, 12, 220)}}>
            <LinhaConfig texto="Recomendar no Facebook" on={chave} icone="📘" destaque={t >= M.desligada - 0.1 ? 1 : 0} />
          </div>
          <Carimbo t={t} de={M.desligada - 0.05} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(880)}>⚠️ PODE ESTAR DESLIGADA</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: na última tela, antes de compartilhar, liga "Recomendar no Facebook" ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const tela = mola(t, M.ultima - 0.1, 12, 220);
  const achou = t >= M.procura - 0.1 ? 1 : 0;
  const on = suave(prog(t, M.ligado - 0.2, 0.2));
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Celular e={tela} left={190} top={540} largura={700} titulo="Novo reel" corTitulo={COR.branco}>
        <div style={{padding: 22, display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
            <MiniReels largura={110} />
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 28, color: COR.cinza}}>Escreva uma legenda…</div>
          </div>
          <LinhaConfig texto="Marcar pessoas" on={0} icone="👤" />
          <LinhaConfig texto="Recomendar no Facebook" on={on} icone="📘" destaque={achou} />
        </div>
        <div style={{position: 'absolute', left: 22, right: 22, bottom: 30, padding: '22px 0', borderRadius: 18, textAlign: 'center', background: COR.azul, fontFamily: INTER, fontWeight: 800, fontSize: 34, color: '#fff', opacity: mola(t, M.compartilhar - 0.1, 12, 220)}}>Compartilhar</div>
      </Celular>
      <Toque t={t} de={M.ligado - 0.35} toque={M.ligado - 0.2} x={800} y={950} />
      <Carimbo t={t} de={M.ligado - 0.1} cor={COR.verde} tamanho={50} rot={-5} style={centro(1140)}>✓ LIGADO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: perfil → menu → Compartilhamento e remixes → liga ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const passos = [
    {de: M.perfil, txt: '👤 Seu perfil'},
    {de: M.menu, txt: '☰ Menu'},
    {de: M.compartilhamento, txt: '🔁 Compartilhamento e remixes'},
  ];
  const fim = t >= M.proximos - 0.15;
  const on = suave(prog(t, M.liga - 0.05, 0.25));
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {t >= M.todos - 0.1 && <Etiqueta t={t} de={M.todos - 0.1} cor={COR.ciano} tamanho={34} style={centro(540)}>♾️ vale pra todos</Etiqueta>}
      <div style={{position: 'absolute', left: 110, right: 110, top: 650, display: 'flex', flexDirection: 'column', gap: 18, opacity: fim ? 0.35 : 1}}>
        {passos.map((p, i) => {
          const e = mola(t, p.de - 0.1, 12, 230);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: e, translate: `${(1 - e) * 100}px 0px`}}>
              <div style={{width: 56, height: 56, borderRadius: 99, background: COR.azul, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: '#fff', flexShrink: 0}}>{i + 1}</div>
              <div style={{flex: 1, padding: '18px 22px', borderRadius: 18, ...caixa, fontFamily: INTER, fontWeight: 800, fontSize: 32, color: COR.branco}}>{p.txt}</div>
            </div>
          );
        })}
        <div style={{opacity: mola(t, M.liga - 0.15, 12, 230), display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 56, height: 56, borderRadius: 99, background: COR.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.marinho, flexShrink: 0}}>4</div>
          <div style={{flex: 1}}><LinhaConfig texto="Recomendar no Facebook" on={on} destaque={1} /></div>
        </div>
      </div>
      {fim && (
        <>
          <Etiqueta t={t} de={M.proximos - 0.1} cor={COR.verde} tamanho={38} style={centro(1050)}>⏭️ vale pros próximos</Etiqueta>
          <Carimbo t={t} de={M.mudam - 0.1} cor={'#FFD84D'} tamanho={42} rot={-4} style={centro(1160)}>📼 OS JÁ POSTADOS NÃO MUDAM</Carimbo>
        </>
      )}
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
        {linha(a, COR.amarelo, '🤔', 'PENSAR', 'no Reels já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o bolo de pote no Reels e no Facebook, sexta, 19h.';
const LEGENDA_POST = 'Bolo de pote novo na área 🍫';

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
  {som: 'whoosh_in', em: 0.05, volume: 0.4},
  {som: 'pop', em: M.cliente - 0.1, volume: 0.45},
  {som: 'pop', em: M.face0 - 0.1, volume: 0.45},
  {som: 'impacto', em: M.nunca - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.opcao - 0.1, volume: 0.4},
  {som: 'pop', em: M.face1 - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.recomenda, volume: 0.45},
  {som: 'ding', em: M.ate - 0.1, volume: 0.4},
  {som: 'swoosh', em: M.ta - 0.2, volume: 0.35},
  {som: 'pop', em: M.ta - 0.1, volume: 0.4},
  {som: 'toque', em: M.desligada, volume: 0.55},
  {som: 'impacto', em: M.desligada - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'whoosh_in', em: M.ultima - 0.1, volume: 0.4},
  {som: 'pop', em: M.compartilhar - 0.1, volume: 0.35},
  {som: 'pop', em: M.procura - 0.1, volume: 0.4},
  {som: 'toque', em: M.ligado - 0.2, volume: 0.65},
  {som: 'ding', em: M.ligado - 0.1, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.todos - 0.1, volume: 0.4},
  {som: 'tique', em: M.perfil - 0.1, volume: 0.45},
  {som: 'tique', em: M.menu - 0.1, volume: 0.45},
  {som: 'tique', em: M.compartilhamento - 0.1, volume: 0.45},
  {som: 'toque', em: M.liga, volume: 0.65},
  {som: 'ding', em: M.liga + 0.1, volume: 0.45},
  {som: 'pop', em: M.proximos - 0.1, volume: 0.4},
  {som: 'impacto', em: M.mudam - 0.1, volume: 0.5},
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
    // Abre com o feed do Facebook (fora de cena), cobrindo o momento artificial em «e nunca»; a Luísa entra em "viu"
    // com punch-in. No CTA, o clipe aprovado do 015 (momentos artificiais fora da janela em tela cheia).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // no punch-in do gancho a legenda cairia na boca; o rótulo "NUNCA VIU O SEU REELS?" já escreve a frase
    [A0 - 0.05, T.meio],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'facebook,': '#4C9BFF', 'facebook.': '#4C9BFF', 'desligada.': COR.vermelho, 'ligado.': COR.verde, 'liga': COR.verde, 'próximos.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
