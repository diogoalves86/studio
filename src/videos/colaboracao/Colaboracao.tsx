import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 075 · Esse erro faz a sua parceria aparecer só no seu perfil.
// Marcar o @ da outra loja na legenda deixa o post só no seu perfil; o convite de colaboração põe o mesmo post nos dois perfis, pros dois públicos (Instagram, Collabs).
// Dica 1: Marcar pessoas → Convidar colaborador; a outra loja aceita. Dica 2: parceira que vende pro mesmo cliente e não concorre (bolo + decoração de festa).
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 074. Telas do app recriadas (ilustrativas).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const ponte = em('e', em('exemplo'));
const M = {
  erro: em('erro'),
  parceria0: em('parceria'),
  aparecer0: em('aparecer'),
  so0: em('só'),
  no0: em('no'),
  perfil0: em('perfil'),
  post1: em('post', T.meio),
  junto: em('junto'),
  loja1: em('loja'),
  marca: em('marca'),
  dela1: em('dela'),
  legenda1: em('legenda'),
  ai: em('aí'),
  fica: em('fica'),
  perfil1: em('perfil', T.meio),
  seguidores: em('seguidores'),
  veem: em('veem'),
  convite: em('convite'),
  colaboracao: em('colaboração'),
  aparece: em('aparece'),
  dois1: em('dois', T.meio),
  pros: em('pros'),
  publicos: em('públicos'),
  instagram: em('instagram'),
  primeira,
  postar1: em('postar', primeira),
  marcar: em('marcar'),
  convidar: em('convidar'),
  aceita: em('aceita'),
  pronto: em('pronto'),
  segunda,
  parceira: em('parceira'),
  mesmo2: em('mesmo', segunda),
  cliente: em('cliente'),
  concorre: em('concorre'),
  bolo: em('bolo'),
  decoracao: em('decoração'),
  ponte,
  fazer: em('fazer', ponte),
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

// ---------- Peças do 075 (Instagram recriado, ilustrativo) ----------

const LOJAS = {
  doces: {nome: 'docesdaana', emoji: '🎂', cor: 'linear-gradient(135deg, #FF8FB1, #FF5E7E)'},
  festas: {nome: 'festasdabia', emoji: '🎈', cor: 'linear-gradient(135deg, #FFD84D, #FF9F43)'},
};
type Loja = keyof typeof LOJAS;

const Avatar: React.FC<{loja: Loja; tam?: number; anel?: boolean}> = ({loja, tam = 70, anel = true}) => (
  <div style={{width: tam, height: tam, borderRadius: 99, background: LOJAS[loja].cor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: tam * 0.55, border: anel ? `${Math.max(3, tam * 0.05)}px solid #fff` : undefined, flexShrink: 0}}>{LOJAS[loja].emoji}</div>
);

// Post do Instagram: cabeçalho simples (só @docesdaana) ou em colaboração (as duas lojas), foto e legenda com o @ marcado.
const Post: React.FC<{e: number; top?: number; collab?: number; marca?: number; largura?: number}> = ({e, top = 560, collab = 0, marca = 0, largura = 640}) => (
  <div style={{position: 'absolute', left: (1080 - largura) / 2, top, width: largura, borderRadius: 34, background: '#fff', overflow: 'hidden', opacity: e, scale: String(0.85 + 0.15 * e), translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 40px 100px rgba(0,0,0,.55)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 22px'}}>
      <div style={{position: 'relative', width: 64 + 30 * collab, height: 64}}>
        <div style={{position: 'absolute', left: 30 * collab, top: 0, opacity: collab}}><Avatar loja="festas" tam={60} /></div>
        <div style={{position: 'absolute', left: 0, top: 0}}><Avatar loja="doces" tam={60} /></div>
      </div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111', whiteSpace: 'nowrap'}}>
        docesdaana{collab > 0.5 && <span style={{fontWeight: 600}}> e </span>}{collab > 0.5 && 'festasdabia'}
      </div>
    </div>
    <div style={{height: largura * 0.85, background: 'linear-gradient(160deg, #FFE1EC, #FFD3A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontSize: 150}}>
      <span>🎂</span><span>🎈</span>
    </div>
    <div style={{padding: '18px 24px 26px', fontFamily: INTER, fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: '#111'}}>
      <b>docesdaana</b> Festa pronta: bolo + decoração, com a{' '}
      <span style={{position: 'relative', fontWeight: 800, color: '#1A5BD8'}}>
        <span style={{position: 'absolute', left: -6, right: -6, top: 4, bottom: 0, background: '#FFE14D', borderRadius: 6, transformOrigin: '0 50%', scale: `${marca} 1`, zIndex: 0}} />
        <span style={{position: 'relative'}}>@festasdabia</span>
      </span>{' '}🎉
    </div>
  </div>
);

// Perfil em miniatura: avatar, nome e a grade de posts. `tem` = o post da parceria aparece na grade.
const Perfil: React.FC<{loja: Loja; e: number; tem: number; left: number; top?: number; destaque?: string}> = ({loja, e, tem, left, top = 560, destaque}) => (
  <div style={{position: 'absolute', left, top, width: 440, padding: 22, borderRadius: 32, background: 'rgba(8,16,44,.95)', border: `4px solid ${destaque ?? 'rgba(255,255,255,.15)'}`, opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <Avatar loja={loja} tam={74} />
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.branco}}>{LOJAS[loja].nome}</div>
    </div>
    <div style={{marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6}}>
      {Array.from({length: 6}, (_, i) => (
        <div key={i} style={{position: 'relative', aspectRatio: '1', borderRadius: 6, background: 'rgba(255,255,255,.1)', overflow: 'hidden'}}>
          {i === 0 && <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #FFE1EC, #FFD3A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, opacity: tem, scale: String(0.5 + 0.5 * tem)}}>🎂🎈</div>}
        </div>
      ))}
    </div>
  </div>
);

// Público de cada perfil: carinhas que veem (✓) ou não veem (🙈) o post.
const Publico: React.FC<{e: number; ve: number; left: number; top: number}> = ({e, ve, left, top}) => (
  <div style={{position: 'absolute', left, top, width: 440, display: 'flex', justifyContent: 'center', gap: 6, opacity: e, translate: `0px ${(1 - e) * 40}px`}}>
    {['🧑🏽', '👩🏻', '👨🏿', '👩🏾', '🧑🏼'].map((f, i) => (
      <div key={i} style={{position: 'relative', fontSize: 62, filter: ve > 0.5 ? undefined : 'grayscale(1) brightness(.6)'}}>
        {f}
        <div style={{position: 'absolute', right: -6, bottom: -4, fontSize: 30}}>{ve > 0.5 ? '✅' : '🙈'}</div>
      </div>
    ))}
  </div>
);

// ---------- Abertura: o post marcado só com o @ (família 1, erro com perda) ----------

const A0 = M.parceria0;
// Corte rápido cobrindo o momento artificial em «aparecer só» (2,00–2,16 s): a parceira com a grade vazia.
const I0 = M.so0 - 0.1;
const I1 = M.no0;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #2A0F1A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${120 + 60 * Math.abs(Math.sin(t * 7))}px rgba(255,77,94,.55)`}} />
      <Etiqueta t={t} de={M.erro - 0.05} cor={COR.vermelho} tamanho={40} style={centro(300)}>⚠️ ERRO DE PARCERIA</Etiqueta>
      <Post e={mola(t, 0.03, 12, 220)} top={420} marca={interpolate(t, [0.25, 0.7], [0, 1], clamp)} largura={620} />
    </AbsoluteFill>
  );
};

const Insercao: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < I0 - 0.05 || t >= I1 + 0.3) return null;
  const e = prog(t, I0 - 0.05, 0.12) * (1 - prog(t, I1 - 0.02, 0.25));
  return (
    <AbsoluteFill style={{opacity: e, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Perfil loja="doces" e={1} tem={1} left={70} top={560} destaque={COR.verde} />
      <Perfil loja="festas" e={1} tem={0} left={570} top={560} destaque={COR.vermelho} />
      <Carimbo t={t} de={I0 + 0.05} cor={COR.vermelho} tamanho={52} rot={-5} style={centro(1060)}>✕ NÃO APARECE AQUI</Carimbo>
      <div style={{opacity: mola(t, I0, 12, 220)}} />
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
      <div style={{padding: '14px 28px', borderRadius: 24, background: t >= I1 ? COR.vermelho : '#FFD84D', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: t >= I1 ? COR.branco : '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {t >= I1 ? '😬 SÓ NO SEU PERFIL' : '🤝 SUA PARCERIA'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🤝 CONVIDAR COLABORADOR', '🎯 MESMO CLIENTE'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: marcar o @ × convite de colaboração ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.ai - 0.15);
  if (!st) return null;
  const junto = mola(t, M.junto - 0.1, 11, 220);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
        <div style={{opacity: mola(t, T.meio + 0.05, 12, 220), translate: `${(1 - junto) * -80}px 0px`}}><Avatar loja="doces" tam={110} /></div>
        <div style={{fontSize: 70, opacity: junto, scale: String(0.5 + 0.5 * junto)}}>🤝</div>
        <div style={{opacity: mola(t, M.loja1 - 0.15, 12, 220), translate: `${(1 - junto) * 80}px 0px`}}><Avatar loja="festas" tam={110} /></div>
      </div>
      <Post e={mola(t, M.post1 - 0.05, 12, 220)} top={470} marca={interpolate(t, [M.marca, M.dela1 + 0.2], [0, 1], clamp)} largura={600} />
      <Etiqueta t={t} de={M.marca - 0.05} cor={COR.amarelo} tamanho={32} style={centro(1240)}>🏷️ só o @ na legenda</Etiqueta>
    </AbsoluteFill>
  );
};

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ai - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const collab = t >= M.convite - 0.1;
  const temEla = interpolate(t, [M.aparece, M.dois1 + 0.2], [0, 1], clamp);
  const veEla = t >= M.pros - 0.05 ? 1 : 0;
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', height: 90}}>
        {collab ? (
          <Etiqueta t={t} de={M.convite - 0.1} cor={COR.verde} tamanho={38} style={{position: 'relative'}}>🤝 CONVITE DE COLABORAÇÃO</Etiqueta>
        ) : (
          <Etiqueta t={t} de={M.fica - 0.1} cor={COR.vermelho} tamanho={38} style={{position: 'relative'}}>🏷️ SÓ MARCOU O @</Etiqueta>
        )}
      </div>
      <Perfil loja="doces" e={mola(t, M.ai, 12, 220)} tem={1} left={70} top={470} destaque={M.perfil1 <= t ? COR.verde : undefined} />
      <Perfil loja="festas" e={mola(t, M.ai + 0.15, 12, 220)} tem={collab ? temEla : 0} left={570} top={470} destaque={collab ? (temEla > 0.5 ? COR.verde : undefined) : t >= M.seguidores - 0.1 ? COR.vermelho : undefined} />
      <Publico e={mola(t, M.ai + 0.3, 12, 220)} ve={1} left={70} top={1010} />
      <Publico e={mola(t, M.seguidores - 0.1, 12, 220)} ve={veEla} left={570} top={1010} />
      {!collab && <Carimbo t={t} de={M.veem - 0.05} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1130)}>🙈 NEM VEEM</Carimbo>}
      {collab && <Carimbo t={t} de={M.publicos - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(1130)}>✅ OS DOIS PÚBLICOS</Carimbo>}
      {t >= M.instagram - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1250, display: 'flex', justifyContent: 'center', opacity: mola(t, M.instagram - 0.1, 12, 220)}}>
          <div style={{padding: '10px 20px', borderRadius: 14, background: 'rgba(255,255,255,.95)', fontFamily: INTER, fontWeight: 700, fontSize: 26, color: '#111'}}>📰 Fonte: Instagram · Collabs (posts em colaboração)</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: Marcar pessoas → Convidar colaborador ----------

const Linha: React.FC<{icone: string; texto: string; on?: boolean; destaque?: boolean}> = ({icone, texto, on = false, destaque = false}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 26px', borderBottom: '2px solid #eee', background: on ? '#E8F0FF' : '#fff'}}>
    <div style={{fontSize: 36}}>{icone}</div>
    <div style={{flex: 1, fontFamily: INTER, fontWeight: destaque ? 800 : 600, fontSize: 32, color: '#111'}}>{texto}</div>
    <div style={{fontSize: 30, color: '#999'}}>›</div>
  </div>
);

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const tela2 = t >= M.marcar + 0.35;
  const convidou = t >= M.convidar + 0.35;
  const aceitou = t >= M.aceita + 0.1;
  const e = mola(t, M.primeira + 0.05, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 170, top: 560, width: 740, height: 760, borderRadius: 44, background: '#fff', border: '10px solid #1b2340', overflow: 'hidden', opacity: e, scale: String(0.85 + 0.15 * e), translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
        <div style={{padding: '22px 26px', fontFamily: INTER, fontWeight: 800, fontSize: 32, color: '#111', borderBottom: '2px solid #eee', textAlign: 'center'}}>{tela2 ? 'Marcar pessoas' : 'Novo post'}</div>
        {!tela2 ? (
          <>
            <div style={{display: 'flex', gap: 18, padding: 22, borderBottom: '2px solid #eee'}}>
              <div style={{width: 120, height: 120, borderRadius: 10, background: 'linear-gradient(160deg, #FFE1EC, #FFD3A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50}}>🎂🎈</div>
              <div style={{fontFamily: INTER, fontSize: 28, color: '#777', paddingTop: 10}}>Festa pronta: bolo + decoração…</div>
            </div>
            <Linha icone="👤" texto="Marcar pessoas" on={t >= M.marcar - 0.05} destaque />
            <Linha icone="📍" texto="Adicionar localização" />
            <Linha icone="🎵" texto="Adicionar música" />
          </>
        ) : (
          <>
            <div style={{height: 300, background: 'linear-gradient(160deg, #FFE1EC, #FFD3A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110}}>🎂🎈</div>
            <Linha icone="👤" texto="Marcar pessoas" />
            <Linha icone="🤝" texto="Convidar colaborador" on={t >= M.convidar - 0.05} destaque />
            {convidou && (
              <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '20px 26px', opacity: mola(t, M.convidar + 0.35, 12, 220)}}>
                <Avatar loja="festas" tam={64} anel={false} />
                <div style={{flex: 1, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111'}}>festasdabia</div>
                <div style={{padding: '10px 18px', borderRadius: 12, background: aceitou ? '#2EE59D' : '#E8F0FF', fontFamily: INTER, fontWeight: 800, fontSize: 26, color: aceitou ? '#05301D' : '#1A5BD8'}}>{aceitou ? 'Aceito ✓' : 'Convite enviado'}</div>
              </div>
            )}
          </>
        )}
      </div>
      {!tela2 && <Toque t={t} de={M.postar1 - 0.2} toque={M.marcar} x={560} y={860} />}
      {tela2 && !convidou && <Toque t={t} de={M.marcar + 0.4} toque={M.convidar} x={560} y={1060} />}
      {aceitou && <Carimbo t={t} de={M.pronto - 0.05} cor={COR.verde} tamanho={54} rot={-5} style={centro(1360)}>✅ PRONTO</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: mesmo cliente, sem concorrer ----------

const Par: React.FC<{e: number; a: string; b: string; ok: boolean; top: number; nome: string; risco?: number}> = ({e, a, b, ok, top, nome, risco = 0}) => (
  <div style={{position: 'absolute', left: 110, right: 110, top, padding: '24px 30px', borderRadius: 30, ...caixa, border: `4px solid ${ok ? COR.verde : COR.vermelho}`, opacity: e, translate: `${(1 - e) * (ok ? 120 : -120)}px 0px`, display: 'flex', alignItems: 'center', gap: 22}}>
    <div style={{fontSize: 84}}>{a}</div>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco}}>+</div>
    <div style={{fontSize: 84}}>{b}</div>
    <div style={{flex: 1, fontFamily: MONT, fontWeight: 900, fontSize: 34, lineHeight: 1.15, color: ok ? COR.verde : COR.vermelho, textAlign: 'right'}}>{nome}</div>
    {risco > 0 && <div style={{position: 'absolute', left: 20, right: 20, top: '50%', height: 10, borderRadius: 6, background: COR.vermelho, transformOrigin: '0 50%', scale: `${risco} 1`, rotate: '-4deg'}} />}
  </div>
);

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const cliente = mola(t, M.cliente - 0.1, 11, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: cliente, scale: String(0.6 + 0.4 * cliente)}}>
        <div style={{fontSize: 130}}>👩🏽</div>
        <Pilula cor={COR.ciano} tamanho={34}>🎯 O MESMO CLIENTE</Pilula>
      </div>
      <Par e={mola(t, M.concorre - 0.15, 11, 220)} a="🎂" b="🎂" ok={false} top={880} nome={'CONCORRENTE'} risco={interpolate(t, [M.concorre, M.concorre + 0.3], [0, 1], clamp)} />
      <Par e={mola(t, M.bolo - 0.1, 11, 220)} a="🎂" b="🎈" ok top={1080} nome={'BOLO +\nDECORAÇÃO'.replace('\n', ' ')} />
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
        {linha(a, COR.amarelo, '🤝', 'FAZER PARCERIA', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post em colaboração com a @festasdabia. Sábado, 13h.';
const LEGENDA_POST = 'Festa pronta: bolo + decoração 🎂🎈';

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
      <Porque1 t={t} />
      <Porque2 t={t} />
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
  {som: 'impacto', em: M.erro - 0.05, volume: 0.5},
  {som: 'risco', em: 0.25, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.4},
  {som: 'impacto', em: I0 + 0.05, volume: 0.5},
  {som: 'whoosh_out', em: I1 - 0.2, volume: 0.4},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.junto - 0.1, volume: 0.4},
  {som: 'pop', em: M.post1 - 0.05, volume: 0.4},
  {som: 'risco', em: M.marca, volume: 0.45},
  {som: 'whoosh_in', em: M.ai - 0.2, volume: 0.4},
  {som: 'impacto', em: M.veem - 0.05, volume: 0.5},
  {som: 'pop', em: M.convite - 0.1, volume: 0.45},
  {som: 'ding', em: M.aparece + 0.1, volume: 0.45},
  {som: 'impacto', em: M.publicos - 0.05, volume: 0.45},
  {som: 'pop', em: M.instagram - 0.1, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'toque', em: M.marcar, volume: 0.6},
  {som: 'whoosh_in', em: M.marcar + 0.2, volume: 0.35},
  {som: 'toque', em: M.convidar, volume: 0.6},
  {som: 'ding', em: M.aceita + 0.1, volume: 0.5},
  {som: 'impacto', em: M.pronto - 0.05, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.cliente - 0.1, volume: 0.45},
  {som: 'risco', em: M.concorre, volume: 0.5},
  {som: 'ding', em: M.bolo, volume: 0.45},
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
    // Abre com o post marcado só com o @ (fora de cena); a Luísa entra em «parceria».
    // Corte para os dois perfis cobre o momento artificial em «aparecer só» (2,00–2,16 s); ela volta com punch-in em «no».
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
    // no gancho, o rótulo do topo resume a frase e a legenda cairia na boca
    [A0 - 0.05, T.meio],
    // perfis lado a lado: o público e o carimbo ocupam a área da legenda
    [M.ai - 0.15, M.primeira - 0.15],
    // dicas: a tela do app e os pares ocupam a área da legenda; o que é dito está escrito
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'legenda.': COR.amarelo, 'veem.': COR.vermelho, 'colaboração,': COR.verde, 'públicos.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
