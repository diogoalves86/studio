import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 065 · Esse erro faz o seu cliente esquecer de você entre um post e outro.
// Post solto, cada dia um assunto, sem dia certo: ninguém espera o próximo. Série tem nome e dia, e a pessoa volta.
// Dica 1: nome e dia fixo ("Sexta do sabor novo"). Dica 2: numera e termina puxando o próximo ("semana que vem,
// maracujá"). Ponte: "Acesse digosocial.com". CTA de seguir. Base: 064. Bolo e loja ilustrativos.

const T = TRECHOS;
const primeira = em('primeira', T.meio - 0.01);
const segunda = em('segunda', T.meio - 0.01);
const manter = em('manter');
const M = {
  erro: em('erro'),
  cliente: em('cliente'),
  esquecer: em('esquecer'),
  voce0: em('você'),
  post0: em('post'),
  outro: em('outro'),
  cada: em('cada', T.meio - 0.01),
  assunto: em('assunto'),
  solto: em('solto'),
  certo: em('certo'),
  ninguem: em('ninguém'),
  esperando: em('esperando'),
  serie: em('série', T.meio - 0.01),
  diferente: em('diferente'),
  nome: em('nome', T.meio - 0.01),
  dia2: em('dia', em('nome', T.meio - 0.01)),
  volta: em('volta'),
  continuacao: em('continuação'),
  primeira,
  escolhe: em('escolhe'),
  fixo: em('fixo'),
  sexta: em('sexta', primeira),
  sabor1: em('sabor', primeira),
  toda1: em('toda', primeira),
  bolo: em('bolo'),
  cardapio: em('cardápio'),
  segunda,
  numera: em('numera'),
  termina: em('termina'),
  proximo2: em('próximo', segunda),
  sabor2: em('sabor', segunda + 1),
  tres: em('3'),
  semana: em('semana', segunda),
  maracuja: em('maracujá'),
  ponte: em('e', em('maracujá')),
  fazer: manter,
  postar: em('postar', manter),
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

// ---------- Peças do 065 (ilustrativas) ----------

const SABORES = [
  {e: '🍓', nome: 'morango', cor: '#FF6F91'},
  {e: '🍫', nome: 'brigadeiro', cor: '#8B5A3C'},
  {e: '🥥', nome: 'coco', cor: '#E9E4D4'},
];

// Card de post da série.
const PostSerie: React.FC<{e: number; n: number; emoji: string; cor: string; destaque?: boolean; style?: React.CSSProperties}> = ({e, n, emoji, cor, destaque, style}) => (
  <div style={{width: 270, height: 380, borderRadius: 26, overflow: 'hidden', border: `5px solid ${destaque ? '#FFD84D' : '#fff'}`, background: `linear-gradient(170deg, ${cor}, #2A1A14)`, opacity: e, scale: String(0.7 + 0.3 * e), boxShadow: destaque ? '0 0 50px rgba(255,216,77,.6)' : '0 20px 50px rgba(0,0,0,.5)', position: 'relative', flexShrink: 0, ...style}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 22, color: '#fff', letterSpacing: 1}}>SEXTA DO SABOR NOVO</div>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130}}>{emoji}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 16, display: 'flex', justifyContent: 'center'}}>
      <div style={{padding: '6px 18px', borderRadius: 99, background: '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: '#111'}}>nº {n}</div>
    </div>
  </div>
);

// Semana: 7 dias; `posts` diz em quais dias há post (emoji), `fixo` destaca um dia.
const DIAS = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
const Semana: React.FC<{e: number; top: number; posts: Record<number, string>; fixo?: number; mostrar?: number}> = ({e, top, posts, fixo, mostrar = 1}) => (
  <div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', gap: 10, opacity: e, translate: `0px ${(1 - e) * 60}px`}}>
    {DIAS.map((d, i) => {
      const on = fixo === i;
      const p = posts[i];
      return (
        <div key={d} style={{flex: 1, height: 200, borderRadius: 20, ...caixa, border: `4px solid ${on ? '#FFD84D' : 'rgba(255,255,255,.15)'}`, background: on ? 'rgba(255,216,77,.15)' : 'rgba(8,16,44,.85)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 14}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 26, color: on ? '#FFD84D' : COR.cinza}}>{d}</div>
          {p && <div style={{fontSize: 70, marginTop: 18, opacity: mostrar}}>{p}</div>}
        </div>
      );
    })}
  </div>
);

// ---------- Abertura: o cliente esquece de você entre um post e outro (família 1, sem alerta vermelho) ----------

// A0 = quando a Luísa entra em tela cheia (definido pelo sincronia.md).
// Momento artificial do clipe em «esquecer de» (1,70–1,97 s): a Luísa só entra em "você".
const A0 = M.voce0;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const pessoa = mola(t, 0.1, 12, 220);
  const bal = mola(t, M.esquecer - 0.1, 12, 220);
  const some = suave(prog(t, M.esquecer + 0.05, 0.5));
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Etiqueta t={t} de={0.02} cor={'#FFD84D'} tamanho={40} style={centro(300)}>💭 O ERRO DO SUMIÇO</Etiqueta>
      <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center', opacity: pessoa, scale: String(0.6 + 0.4 * pessoa)}}>
        <div style={{fontSize: 230}}>👩🏽</div>
      </div>
      <Etiqueta t={t} de={M.cliente - 0.1} cor={COR.ciano} tamanho={34} style={centro(1150)}>seu cliente</Etiqueta>
      {bal > 0.01 && (
        <div style={{position: 'absolute', left: 230, right: 230, top: 470, padding: '30px 30px', borderRadius: 40, background: '#fff', opacity: bal, scale: String(0.6 + 0.4 * bal), display: 'flex', alignItems: 'center', gap: 20, justifyContent: 'center'}}>
          <Img src={ARQ.logo} style={{width: 90, height: 90, borderRadius: 22, opacity: 1 - 0.85 * some, filter: `blur(${6 * some}px) grayscale(${some})`}} />
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.marinho, opacity: 1 - 0.8 * some, filter: `blur(${5 * some}px)`}}>sua.loja</div>
          {some > 0.6 && <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: COR.marinho}}>…?</div>}
        </div>
      )}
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
      <div style={{padding: '14px 28px', borderRadius: 24, background: '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        📅 POST ··· ? ··· POST
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🏷️ NOME + DIA FIXO', '🔜 NUMERA E PUXA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: post solto × série ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.serie - 0.15;
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <Semana e={mola(t, M.cada - 0.1, 12, 220)} top={560} posts={t >= M.assunto - 0.1 ? {0: '🎂', 3: '🛵', 5: '🎉'} : {}} />
          <Etiqueta t={t} de={M.solto - 0.1} cor={COR.vermelho} tamanho={36} style={{left: 90, top: 820}}>🎲 assunto solto</Etiqueta>
          <Etiqueta t={t} de={M.certo - 0.1} cor={COR.vermelho} tamanho={36} style={{left: 560, top: 820}}>📅 sem dia certo</Etiqueta>
          <Carimbo t={t} de={M.ninguem - 0.05} cor={'#FFD84D'} tamanho={44} rot={-5} style={centro(980)}>😐 NINGUÉM ESPERA O PRÓXIMO</Carimbo>
        </>
      )}
      {fB && (
        <>
          <Carimbo t={t} de={M.serie - 0.05} cor={COR.verde} tamanho={62} rot={-4} style={centro(460)}>📺 SÉRIE</Carimbo>
          <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 30}}>
            <Etiqueta t={t} de={M.nome - 0.1} cor={COR.ciano} tamanho={44} style={{position: 'relative'}}>🏷️ nome</Etiqueta>
            <Etiqueta t={t} de={M.dia2 - 0.1} cor={COR.ciano} tamanho={44} style={{position: 'relative'}}>📅 dia</Etiqueta>
          </div>
          {t >= M.volta - 0.15 && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}>
              <PostSerie e={mola(t, M.volta - 0.1, 12, 220)} n={1} emoji="🍓" cor="#FF6F91" style={{width: 220, height: 310}} />
              <div style={{fontSize: 90, opacity: mola(t, M.volta, 12, 220)}}>👉</div>
              <PostSerie e={mola(t, M.continuacao - 0.1, 12, 220)} n={2} emoji="❔" cor="#2F7BFF" style={{width: 220, height: 310}} />
            </div>
          )}
          <Etiqueta t={t} de={M.continuacao - 0.1} cor={COR.verde} tamanho={36} style={centro(1150)}>🔁 volta pra ver a continuação</Etiqueta>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: nome e dia fixo ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const titulo = mola(t, M.sexta - 0.1, 10, 230);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 20}}>
        <Etiqueta t={t} de={M.escolhe} cor={COR.ciano} tamanho={36} style={{position: 'relative'}}>🏷️ um nome</Etiqueta>
        <Etiqueta t={t} de={M.fixo - 0.1} cor={COR.ciano} tamanho={36} style={{position: 'relative'}}>📅 um dia fixo</Etiqueta>
      </div>
      {titulo > 0.01 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 680, display: 'flex', justifyContent: 'center', opacity: titulo, scale: String(interpolate(titulo, [0, 1], [1.6, 1])), rotate: `${-3 + (1 - titulo) * 8}deg`}}>
          <div style={{padding: '22px 34px', borderRadius: 30, background: 'linear-gradient(135deg, #FFD84D, #FF9F43)', fontFamily: MONT, fontWeight: 900, fontSize: 60, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 20px 50px rgba(0,0,0,.45)'}}>🎂 SEXTA DO SABOR NOVO</div>
        </div>
      )}
      <Semana e={mola(t, M.toda1 - 0.1, 12, 220)} top={880} posts={t >= M.bolo - 0.1 ? {4: '🎂'} : {}} fixo={t >= M.toda1 - 0.1 ? 4 : undefined} />
      <Etiqueta t={t} de={M.cardapio - 0.1} cor={'#FFD84D'} tamanho={34} style={centro(1120)}>✨ ainda não tá no cardápio</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: numera e termina puxando o próximo ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const fim = t >= M.semana - 0.15;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!fim && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 580, display: 'flex', justifyContent: 'center', gap: 22}}>
            {SABORES.map((s, i) => (
              <PostSerie key={i} e={mola(t, M.numera - 0.1 + 0.15 * i, 12, 230)} n={i + 1} emoji={s.e} cor={s.cor} destaque={i === 2 && t >= M.tres - 0.1} style={{width: 290, height: 410}} />
            ))}
          </div>
          <Etiqueta t={t} de={M.numera - 0.1} cor={'#FFD84D'} tamanho={38} style={centro(1030)}>🔢 nº 1 · nº 2 · nº 3</Etiqueta>
          <Carimbo t={t} de={M.proximo2 - 0.05} cor={COR.verde} tamanho={46} rot={-5} style={centro(1130)}>🔜 PUXA O PRÓXIMO</Carimbo>
        </>
      )}
      {fim && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 580, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30}}>
            <PostSerie e={1} n={3} emoji="🥥" cor="#E9E4D4" style={{width: 290, height: 410}} />
            <div style={{fontSize: 90, opacity: mola(t, M.semana, 12, 220)}}>👉</div>
            <div style={{width: 290, height: 410, borderRadius: 26, border: '5px dashed #FFD84D', background: 'rgba(255,216,77,.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: mola(t, M.semana - 0.1, 12, 220)}}>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: '#FFD84D'}}>SEMANA QUE VEM</div>
              {t >= M.maracuja - 0.1 && <div style={{fontSize: 120, opacity: mola(t, M.maracuja - 0.1, 10, 230)}}>💛</div>}
              {t >= M.maracuja - 0.1 && <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.branco}}>maracujá</div>}
            </div>
          </div>
          <Carimbo t={t} de={M.maracuja + 0.1} cor={COR.verde} tamanho={46} rot={-5} style={centro(1060)}>👀 DÁ VONTADE DE VOLTAR</Carimbo>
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
        {linha(a, COR.amarelo, '🔁', 'MANTER A SÉRIE', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Sexta do sabor novo nº 4: maracujá. Poste sexta, 19h.';
const LEGENDA_POST = 'Sabor novo nº 4: maracujá 💛';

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
  {som: 'pop', em: 0.02, volume: 0.45},
  {som: 'pop', em: M.cliente - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.esquecer - 0.1, volume: 0.4},
  {som: 'risco', em: M.esquecer + 0.3, volume: 0.35},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.assunto - 0.1, volume: 0.4},
  {som: 'pop', em: M.solto - 0.1, volume: 0.4},
  {som: 'pop', em: M.certo - 0.1, volume: 0.4},
  {som: 'impacto', em: M.ninguem - 0.05, volume: 0.5},
  {som: 'impacto', em: M.serie - 0.05, volume: 0.55},
  {som: 'pop', em: M.nome - 0.1, volume: 0.4},
  {som: 'pop', em: M.dia2 - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.volta - 0.1, volume: 0.4},
  {som: 'ding', em: M.continuacao - 0.1, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.escolhe, volume: 0.4},
  {som: 'pop', em: M.fixo - 0.1, volume: 0.4},
  {som: 'impacto', em: M.sexta - 0.1, volume: 0.5},
  {som: 'whoosh_in', em: M.toda1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.bolo - 0.1, volume: 0.4},
  {som: 'ding', em: M.cardapio - 0.1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.numera - 0.1, volume: 0.4},
  {som: 'pop', em: M.numera + 0.05, volume: 0.4},
  {som: 'pop', em: M.numera + 0.2, volume: 0.4},
  {som: 'impacto', em: M.proximo2 - 0.05, volume: 0.5},
  {som: 'ding', em: M.tres - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.semana - 0.1, volume: 0.4},
  {som: 'pop', em: M.maracuja - 0.1, volume: 0.45},
  {som: 'impacto', em: M.maracuja + 0.1, volume: 0.5},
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
    // Abre com o cliente esquecendo a loja (fora de cena); a Luísa entra com punch-in (A0, ver sincronia.md).
    // No CTA, o clipe aprovado do 015 (momentos artificiais fora da janela em tela cheia).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // no punch-in do gancho a legenda cairia na boca; o rótulo do topo resume a frase
    [A0 - 0.05, T.meio],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'solto,': COR.vermelho, 'série': COR.verde, 'fixo.': '#FFD84D', '3.': '#FFD84D', 'maracujá.': '#FFD84D', 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
