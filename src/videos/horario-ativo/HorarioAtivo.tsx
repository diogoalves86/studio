import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 077 · Mesmo bolo, mesma legenda. Só mudou a hora de postar.
// Quem segue vê o post quando abre o Instagram; postar quando os seguidores estão ocupados deixa o post ir ficando pra baixo.
// Dica 1: Painel profissional → Seguidores → Períodos mais ativos (horas e dias). Dica 2: postar antes do pico, testar duas semanas e comparar.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 076. Telas e gráficos recriados (ilustrativos).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const ponte = em('e', em('rendeu'));
const M = {
  mesma: em('mesma'),
  legenda0: em('legenda'),
  so0: em('só'),
  mudou: em('mudou'),
  hora0: em('hora'),
  postar0: em('postar'),
  segue1: em('segue', T.meio),
  abre: em('abre'),
  posta1: em('posta', T.meio),
  ocupados: em('ocupados'),
  ficando: em('ficando'),
  baixo: em('baixo'),
  proprio: em('próprio'),
  certa: em('certa'),
  primeira,
  perfil: em('perfil', primeira),
  painel: em('painel'),
  seguidores2: em('seguidores', primeira),
  embaixo: em('embaixo'),
  periodos: em('períodos'),
  dias: em('dias'),
  horas: em('horas'),
  segunda,
  pico: em('pico'),
  testa: em('testa'),
  semanas: em('semanas'),
  compara: em('compara'),
  visualizacoes: em('visualizações'),
  rendeu: em('rendeu'),
  ponte,
  fazer: em('descobrir', ponte),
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

// ---------- Peças do 077 (Instagram recriado, ilustrativo) ----------

// Reels em miniatura: mesma foto e mesma legenda; muda só o relógio. `alcance` 0–1 enche a barra de visualizações.
const Mini: React.FC<{e: number; left: number; hora?: string; horaE?: number; alcance?: number; cor?: string}> = ({e, left, hora, horaE = 0, alcance = 0, cor = COR.ciano}) => (
  <div style={{position: 'absolute', left, top: 460, width: 400, borderRadius: 30, background: '#fff', overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{height: 420, background: 'linear-gradient(160deg, #FFE1EC, #FFD3A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 170}}>🎂</div>
    <div style={{padding: '16px 20px', fontFamily: INTER, fontWeight: 600, fontSize: 26, color: '#111'}}><b>docesdaana</b> Bolo de pote de ninho 🤍</div>
    <div style={{padding: '0 20px 20px', opacity: horaE}}>
      <div style={{display: 'inline-block', padding: '8px 16px', borderRadius: 12, background: '#0A1430', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: cor}}>⏰ {hora}</div>
      <div style={{marginTop: 14, height: 22, borderRadius: 99, background: '#E6E9F2', overflow: 'hidden'}}>
        <div style={{width: `${alcance * 100}%`, height: '100%', borderRadius: 99, background: cor}} />
      </div>
      <div style={{marginTop: 6, fontFamily: INTER, fontWeight: 700, fontSize: 22, color: '#667'}}>👁 visualizações</div>
    </div>
  </div>
);

// Gráfico de "Períodos mais ativos" (ilustrativo): barras por hora, pico à noite.
const BARRAS = [0.18, 0.12, 0.3, 0.42, 0.38, 0.45, 0.62, 0.9, 1, 0.7];
const ROTULOS = ['0h', '3h', '6h', '9h', '12h', '15h', '18h', '19h', '20h', '21h'];
const Grafico: React.FC<{p: number; destaque?: number; pin?: number; aba?: 'horas' | 'dias'}> = ({p, destaque = 0, pin = 0, aba = 'horas'}) => (
  <div>
    <div style={{display: 'flex', gap: 10, marginBottom: 16}}>
      {['Horas', 'Dias'].map((a) => (
        <div key={a} style={{padding: '6px 16px', borderRadius: 10, fontFamily: INTER, fontWeight: 800, fontSize: 24, background: a.toLowerCase() === aba ? '#111' : '#EEF0F5', color: a.toLowerCase() === aba ? '#fff' : '#555'}}>{a}</div>
      ))}
    </div>
    <div style={{position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 10, height: 240}}>
      {BARRAS.map((b, i) => {
        const h = interpolate(p, [i * 0.06, i * 0.06 + 0.4], [0, b], clamp);
        const pico = i >= 7 && i <= 8;
        return (
          <div key={i} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
            <div style={{width: '100%', height: 220 * h, borderRadius: 8, background: pico && destaque > 0.5 ? '#7B3FF2' : '#9DB4FF'}} />
            <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 18, color: '#666'}}>{ROTULOS[i]}</div>
          </div>
        );
      })}
      {pin > 0.01 && (
        <div style={{position: 'absolute', left: '63%', bottom: 230, opacity: pin, translate: `0px ${(1 - pin) * -30}px`, padding: '6px 12px', borderRadius: 10, background: COR.verde, fontFamily: MONT, fontWeight: 900, fontSize: 22, color: '#05301D', whiteSpace: 'nowrap'}}>📌 posta aqui</div>
      )}
    </div>
  </div>
);

// Tela do celular (fundo branco) com título.
const Tela: React.FC<{e: number; titulo: string; top?: number; altura?: number; children: React.ReactNode}> = ({e, titulo, top = 620, altura = 760, children}) => (
  <div style={{position: 'absolute', left: 150, top, width: 780, height: altura, borderRadius: 44, background: '#fff', border: '10px solid #1b2340', overflow: 'hidden', opacity: e, scale: String(0.85 + 0.15 * e), translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
    <div style={{padding: '22px 26px', fontFamily: INTER, fontWeight: 800, fontSize: 32, color: '#111', borderBottom: '2px solid #eee', textAlign: 'center'}}>{titulo}</div>
    {children}
  </div>
);

const Item: React.FC<{icone: string; texto: string; on?: boolean}> = ({icone, texto, on = false}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 26px', borderBottom: '2px solid #eee', background: on ? '#E8F0FF' : '#fff'}}>
    <div style={{fontSize: 36}}>{icone}</div>
    <div style={{flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 32, color: '#111'}}>{texto}</div>
    <div style={{fontSize: 30, color: '#999'}}>›</div>
  </div>
);

// ---------- Abertura: dois Reels iguais, horários diferentes (família 7, contraste) ----------

const A0 = M.so0;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 16}}>
        <Etiqueta t={t} de={0.05} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>🎂 MESMO BOLO</Etiqueta>
        <Etiqueta t={t} de={M.mesma - 0.05} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>✍️ MESMA LEGENDA</Etiqueta>
      </div>
      <Mini e={mola(t, 0.03, 12, 220)} left={70} />
      <Mini e={mola(t, 0.12, 12, 220)} left={610} />
      <div style={{position: 'absolute', left: 520, top: 640, fontFamily: MONT, fontWeight: 900, fontSize: 70, color: COR.branco, opacity: mola(t, M.mesma, 12, 220)}}>=</div>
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
        {t >= M.hora0 - 0.1 ? '⏰ SÓ MUDOU A HORA' : '🔁 SÓ MUDOU…'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📊 PERÍODOS MAIS ATIVOS', '🧪 TESTA 2 SEMANAS'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: seguidores ocupados, post descendo no feed ----------

const POSTS_FEED = ['🍕 pizzaria.do.ze', '👟 loja.tenis', '🐶 petshop.lu', '💅 studio.nail', '🎮 games.br'];

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const ocupado = t >= M.ocupados - 0.1;
  const desce = interpolate(t, [M.ficando, M.baixo + 0.4], [0, 1], {...clamp, easing: suave});
  const novos = Math.round(interpolate(t, [M.ficando, M.baixo + 0.4], [0, POSTS_FEED.length], clamp));
  const certa = mola(t, M.proprio - 0.1, 11, 220);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', gap: 22, opacity: mola(t, T.meio + 0.05, 12, 220)}}>
        {[['🧑🏽', '💼'], ['👩🏻', '🍳'], ['👨🏿', '🚌'], ['👩🏾', '😴']].map(([f, o], i) => (
          <div key={i} style={{position: 'relative', fontSize: 90, filter: ocupado ? 'grayscale(.7) brightness(.7)' : undefined}}>
            {f}
            {ocupado && <div style={{position: 'absolute', right: -14, top: -10, fontSize: 48, opacity: mola(t, M.ocupados - 0.1 + i * 0.08, 12, 220)}}>{o}</div>}
            {!ocupado && t >= M.abre - 0.1 && <div style={{position: 'absolute', right: -10, top: -6, fontSize: 40}}>📱</div>}
          </div>
        ))}
      </div>
      {ocupado && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={M.ocupados - 0.05} cor={COR.amarelo} tamanho={32} style={{position: 'relative'}}>😴 seguidores ocupados</Etiqueta>
        </div>
      )}
      <div style={{position: 'absolute', left: 190, top: 570, width: 700, height: 640, borderRadius: 40, background: '#0E1220', border: '8px solid #1b2340', overflow: 'hidden', opacity: mola(t, M.segue1, 12, 220)}}>
        <div style={{position: 'absolute', left: 20, right: 20, top: 20 - 0, display: 'flex', flexDirection: 'column', gap: 12}}>
          {POSTS_FEED.slice(0, novos).reverse().map((p) => (
            <div key={p} style={{padding: '22px 24px', borderRadius: 18, background: '#262B3D', fontFamily: INTER, fontWeight: 700, fontSize: 30, color: '#cfd6ea'}}>{p}</div>
          ))}
          <div style={{padding: '22px 24px', borderRadius: 18, background: 'linear-gradient(135deg, #FF8FB1, #FFB347)', fontFamily: INTER, fontWeight: 900, fontSize: 32, color: '#111', opacity: 1 - 0.3 * desce}}>🎂 docesdaana · seu post</div>
        </div>
        {desce > 0.05 && <div style={{position: 'absolute', right: 26, bottom: 20, fontSize: 70, opacity: desce}}>⬇️</div>}
      </div>
      {certa > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1230, display: 'flex', justifyContent: 'center', opacity: certa, scale: String(interpolate(certa, [0, 1], [1.6, 1]))}}>
          <Pilula cor={COR.verde} tamanho={42} fundo="linear-gradient(135deg, #1FB5E8, #2EE59D)">📊 O INSTAGRAM MOSTRA A HORA</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: Painel profissional → Seguidores → Períodos mais ativos ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const tela = t < M.painel + 0.35 ? 0 : t < M.seguidores2 + 0.35 ? 1 : 2;
  const e = mola(t, M.primeira + 0.05, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {tela === 0 && (
        <Tela e={e} titulo="docesdaana">
          <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: 26}}>
            <div style={{width: 120, height: 120, borderRadius: 99, background: 'linear-gradient(135deg, #FF8FB1, #FF5E7E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 66}}>🎂</div>
            <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 28, color: '#333'}}>Doces da Ana · confeitaria</div>
          </div>
          <div style={{margin: '0 26px', padding: '24px 26px', borderRadius: 18, background: t >= M.painel - 0.05 ? '#E8F0FF' : '#F2F4F8'}}>
            <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111'}}>📊 Painel profissional</div>
            <div style={{fontFamily: INTER, fontWeight: 500, fontSize: 24, color: '#777', marginTop: 4}}>Insights, ferramentas e mais</div>
          </div>
        </Tela>
      )}
      {tela === 1 && (
        <Tela e={1} titulo="Painel profissional">
          <div style={{padding: '18px 26px', fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#777'}}>Insights</div>
          <Item icone="👁" texto="Visualizações" />
          <Item icone="💬" texto="Interações" />
          <Item icone="👥" texto="Seguidores" on={t >= M.seguidores2 - 0.05} />
        </Tela>
      )}
      {tela === 2 && (
        <Tela e={1} titulo="Seguidores">
          <div style={{padding: '20px 30px 0', fontFamily: INTER, fontWeight: 800, fontSize: 32, color: '#111', opacity: mola(t, M.embaixo, 12, 220)}}>Períodos mais ativos</div>
          <div style={{padding: '16px 30px', opacity: mola(t, M.periodos - 0.1, 12, 220)}}>
            <Grafico p={interpolate(t, [M.periodos, M.horas + 0.6], [0, 1], clamp)} aba={t >= M.dias - 0.05 && t < M.horas - 0.05 ? 'dias' : 'horas'} destaque={t >= M.horas ? 1 : 0} />
          </div>
          <div style={{padding: '0 30px', fontFamily: INTER, fontWeight: 600, fontSize: 24, color: '#888', opacity: t >= M.periodos ? 1 : 0}}>Gráfico ilustrativo</div>
        </Tela>
      )}
      {tela === 0 && <Toque t={t} de={M.perfil - 0.2} toque={M.painel} x={560} y={900} />}
      {tela === 1 && <Toque t={t} de={M.painel + 0.4} toque={M.seguidores2} x={560} y={1040} />}
      {tela === 2 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1420, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={M.horas} cor={COR.verde} tamanho={32} style={{position: 'relative'}}>🟣 quando seus seguidores estão on-line</Etiqueta>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: posta antes do pico, testa duas semanas e compara ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const fase2 = t >= M.testa - 0.15;
  const dias = Math.round(interpolate(t, [M.testa, M.semanas + 0.5], [0, 14], clamp));
  const comp = t >= M.compara - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!fase2 ? (
        <Tela e={mola(t, M.segunda + 0.05, 12, 220)} titulo="Períodos mais ativos" altura={520}>
          <div style={{padding: '22px 30px'}}>
            <Grafico p={1} destaque={1} pin={mola(t, M.pico - 0.1, 11, 220)} />
          </div>
        </Tela>
      ) : !comp ? (
        <div style={{position: 'absolute', left: 150, right: 150, top: 620, padding: 30, borderRadius: 34, ...caixa}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.ciano}}>🧪 TESTE: 2 SEMANAS</div>
          <div style={{marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12}}>
            {Array.from({length: 14}, (_, i) => (
              <div key={i} style={{aspectRatio: '1', borderRadius: 12, background: i < dias ? (i < 7 ? COR.azul : '#7B3FF2') : 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 24, color: '#fff'}}>{i + 1}</div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{position: 'absolute', left: 120, right: 120, top: 600, display: 'flex', gap: 30}}>
          {[{h: '⏰ 12h', v: 0.45, ok: false}, {h: '⏰ 18h30', v: 0.9, ok: true}].map((c, i) => {
            const e = mola(t, M.compara - 0.1 + i * 0.15, 12, 220);
            const win = c.ok && t >= M.rendeu - 0.1;
            return (
              <div key={i} style={{flex: 1, padding: 26, borderRadius: 30, ...caixa, border: `4px solid ${win ? COR.verde : 'rgba(255,255,255,.15)'}`, opacity: e, translate: `0px ${(1 - e) * 60}px`, textAlign: 'center'}}>
                <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{c.h}</div>
                <div style={{margin: '24px auto 0', width: 120, height: 340, borderRadius: 20, background: 'rgba(255,255,255,.08)', display: 'flex', alignItems: 'flex-end', overflow: 'hidden'}}>
                  <div style={{width: '100%', height: `${100 * c.v * interpolate(t, [M.visualizacoes - 0.1, M.visualizacoes + 0.5], [0, 1], clamp)}%`, background: win ? COR.verde : COR.azul, borderRadius: 20}} />
                </div>
                <div style={{marginTop: 14, fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.cinza}}>👁 visualizações</div>
              </div>
            );
          })}
        </div>
      )}
      {comp && <Carimbo t={t} de={M.rendeu - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(1150)}>✅ FICA COM ESSE</Carimbo>}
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
        {linha(a, COR.amarelo, '⏰', 'DESCOBRIR O HORÁRIO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels do bolo de pote, antes do pico dos seus seguidores. Sexta, 18h30.';
const LEGENDA_POST = 'Bolo de pote de ninho saindo agora 🤍';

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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 sexta, 18h30</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ sexta, 18h30' : 'Aprovar'}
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
  {som: 'pop', em: M.mesma - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.4},
  {som: 'tique', em: M.hora0 - 0.1, volume: 0.5},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.abre - 0.1, volume: 0.4},
  {som: 'pop', em: M.ocupados - 0.1, volume: 0.45},
  {som: 'whoosh_out', em: M.ficando, volume: 0.4},
  {som: 'impacto', em: M.proprio - 0.1, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'toque', em: M.painel, volume: 0.6},
  {som: 'whoosh_in', em: M.painel + 0.2, volume: 0.35},
  {som: 'toque', em: M.seguidores2, volume: 0.6},
  {som: 'whoosh_in', em: M.seguidores2 + 0.2, volume: 0.35},
  {som: 'pop', em: M.periodos, volume: 0.4},
  {som: 'ding', em: M.horas, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.pico - 0.1, volume: 0.45},
  {som: 'tique', em: M.testa, volume: 0.4},
  {som: 'tique', em: M.semanas, volume: 0.4},
  {som: 'whoosh_in', em: M.compara - 0.2, volume: 0.4},
  {som: 'ding', em: M.rendeu - 0.05, volume: 0.5},
  {som: 'impacto', em: M.rendeu, volume: 0.45},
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
    // Abre com os dois Reels iguais (fora de cena); a Luísa entra em «Só» com punch-in.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // abertura: as etiquetas "MESMO BOLO / MESMA LEGENDA" já escrevem a fala
    [0, A0 - 0.05],
    // no gancho, o rótulo do topo resume a frase e a legenda cairia na boca
    [A0 - 0.05, T.meio],
    // o feed e a pílula ocupam a área da legenda
    [M.ficando - 0.1, M.primeira - 0.15],
    // dicas: as telas e os gráficos ocupam a área da legenda; o que é dito está escrito
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'ocupados,': COR.amarelo, 'baixo.': COR.vermelho, 'certa.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
