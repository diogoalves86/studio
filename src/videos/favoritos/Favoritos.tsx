import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 069 · Quase ninguém usa, mas o seu cliente pode ver o seu post antes dos outros.
// O feed não mostra tudo na ordem; quem te põe nos Favoritos vê seus posts mais pra cima (Instagram, 2022).
// Dica 1: pede pros clientes fiéis: Seguindo → Adicionar aos favoritos. Dica 2: no mesmo menu, Notificações → posts.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 068. Telas recriadas (ilustrativas).

const T = TRECHOS;
const adicionar = em('adicionar');
const posta = em('posta');
const ponte = em('e', posta);
const M = {
  quase0: em('quase'),
  mas: em('mas'),
  ver: em('ver'),
  post0: em('post'),
  antes: em('antes'),
  feed1: em('feed', T.meio - 0.01),
  ordem: em('ordem'),
  perde: em('perde'),
  tanta: em('tanta'),
  favoritos1: em('favoritos', T.meio - 0.01),
  coloca: em('coloca'),
  cima: em('cima'),
  diz: em('diz'),
  primeira: em('primeira'),
  pede: em('pede'),
  fieis: em('fiéis'),
  perfil: em('perfil'),
  tocam: em('tocam'),
  seguindo: em('seguindo'),
  adicionar,
  favoritos2: em('favoritos', adicionar),
  segunda: em('segunda', T.meio - 0.01),
  menu: em('menu'),
  notificacoes: em('notificações'),
  liga: em('liga'),
  aviso: em('aviso'),
  posta,
  ponte,
  fazer: em('lembrar', ponte),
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

// ---------- Peças do 069 (telas recriadas, ilustrativas) ----------

const LOJA = '@docesdaana';
const OUTROS = ['🍕', '👟', '🐶', '🌮'];

// Feed do cliente: `pos` = posição do seu post (4 = lá embaixo, 0 = no topo).
const Feed: React.FC<{t: number; e: number; top: number; pos: number; estrela?: number; tremor?: number}> = ({t, e, top, pos, estrela = 0, tremor = 0}) => {
  const H = 118;
  const card = (y: number, conteudo: React.ReactNode, destaque: boolean, key: string) => (
    <div key={key} style={{position: 'absolute', left: 16, right: 16, top: 70 + y, height: H - 14, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', background: destaque ? 'linear-gradient(135deg, #3A2A12, #22160A)' : 'rgba(255,255,255,.07)', border: destaque ? `4px solid ${COR.amarelo}` : '2px solid rgba(255,255,255,.08)', boxShadow: destaque ? `0 0 ${20 + 20 * estrela}px rgba(255,210,94,.5)` : 'none', zIndex: destaque ? 2 : 1}}>
      {conteudo}
    </div>
  );
  const linhas = (w: number) => (
    <div style={{flex: 1}}>
      <div style={{width: w, height: 14, borderRadius: 7, background: 'rgba(255,255,255,.35)'}} />
      <div style={{width: w * 0.6, height: 12, borderRadius: 6, background: 'rgba(255,255,255,.18)', marginTop: 10}} />
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 270, right: 270, top, height: 70 + 5 * H + 10, borderRadius: 44, border: '8px solid #1C2440', background: '#070B18', overflow: 'hidden', opacity: e, scale: String(0.8 + 0.2 * e), translate: `${tremor * Math.sin(t * 60) * 8}px 0px`, boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
      <div style={{height: 60, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: MONT, fontWeight: 900, fontSize: 28, color: '#fff'}}>Instagram</div>
      {OUTROS.map((ic, i) => card(i * H + H * Math.min(1, Math.max(0, i + 1 - pos)), <><div style={{fontSize: 56}}>{ic}</div>{linhas(200 + (i % 2) * 60)}</>, false, ic))}
      {card(pos * H, (
        <>
          <div style={{fontSize: 56}}>🎂</div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 26, color: '#fff'}}>{LOJA}</div>
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 22, color: COR.amarelo}}>seu post novo</div>
          </div>
          {estrela > 0.01 && <div style={{fontSize: 50, scale: String(estrela), rotate: `${(1 - estrela) * 90}deg`}}>⭐</div>}
        </>
      ), true, 'seu')}
    </div>
  );
};

// Menu que abre ao tocar em "Seguindo" no perfil (recriado).
const MenuSeguindo: React.FC<{t: number; e: number; fav: number; notif: number}> = ({e, fav, notif}) => {
  const item = (ic: string, nome: string, on: number, extra?: string) => (
    <div key={nome} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '20px 24px', borderRadius: 18, background: on > 0.01 ? `rgba(255,210,94,${0.18 * on})` : 'transparent', border: on > 0.01 ? `3px solid rgba(255,210,94,${on})` : '3px solid transparent'}}>
      <div style={{fontSize: 38, width: 46, textAlign: 'center'}}>{ic}</div>
      <div style={{flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 32, color: '#fff'}}>{nome}</div>
      {extra && <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: COR.amarelo}}>{extra}</div>}
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: 820, padding: '22px 18px', borderRadius: 34, background: '#141B33', border: '3px solid rgba(255,255,255,.12)', opacity: e, translate: `0px ${(1 - e) * 200}px`, boxShadow: '0 -20px 60px rgba(0,0,0,.5)'}}>
      <div style={{width: 80, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.3)', margin: '0 auto 12px'}} />
      {item('⭐', fav > 0.5 ? 'Favorito ✓' : 'Adicionar aos favoritos', fav)}
      {item('🔔', 'Notificações', notif, '›')}
      {item('🔇', 'Silenciar', 0, '›')}
      {item('🚫', 'Restringir', 0, '›')}
    </div>
  );
};

// Topo do perfil da loja, com o botão "Seguindo".
const Perfil: React.FC<{e: number; aperta?: number}> = ({e, aperta = 1}) => (
  <div style={{position: 'absolute', left: 90, right: 90, top: 560, padding: 26, borderRadius: 34, ...caixa, opacity: e, translate: `0px ${(1 - e) * 60}px`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{width: 110, height: 110, borderRadius: 99, background: 'linear-gradient(135deg, #FFB347, #FF6F61)', border: '4px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58}}>🎂</div>
      <div style={{flex: 1}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: '#fff'}}>{LOJA}</div>
        <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 26, color: COR.cinza}}>bolos sob encomenda</div>
      </div>
    </div>
    <div style={{marginTop: 22, display: 'flex', gap: 14}}>
      <div style={{flex: 1, padding: '16px 0', borderRadius: 16, textAlign: 'center', background: 'rgba(255,255,255,.14)', fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#fff', scale: String(aperta)}}>Seguindo ▾</div>
      <div style={{flex: 1, padding: '16px 0', borderRadius: 16, textAlign: 'center', background: 'rgba(255,255,255,.14)', fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#fff'}}>Mensagem</div>
    </div>
  </div>
);

// ---------- Abertura: o post enterrado no feed (família 5, revelação) ----------

// A0 = quando a Luísa entra em tela cheia: depois do «mas», que o sincronia.md marca como artificial (1,30–1,61 s).
const A0 = em('o', M.mas);

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Etiqueta t={t} de={0.02} cor={COR.amarelo} tamanho={40} style={centro(300)}>🤫 QUASE NINGUÉM USA</Etiqueta>
      <Feed t={t} e={mola(t, 0.03, 12, 220)} top={420} pos={4} />
    </AbsoluteFill>
  );
};

// Corte rápido para o feed em «ver o» (momento artificial 2,54–2,83 s): o post pula para o topo; a Luísa volta em «post».
const Pulo: React.FC<{t: number}> = ({t}) => {
  if (t < M.ver - 0.12 || t >= M.post0 + 0.2) return null;
  const o = prog(t, M.ver - 0.12, 0.08) * (1 - prog(t, M.post0 - 0.02, 0.18));
  return (
    <AbsoluteFill style={{opacity: o, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden', zIndex: 3}}>
      <Feed t={t} e={1} top={420} pos={4 - 4 * suave(prog(t, M.ver - 0.05, 0.35))} estrela={suave(prog(t, M.ver + 0.15, 0.2))} />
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
        {t >= M.antes - 0.1 ? '⭐ SEU POST ANTES DOS OUTROS' : '🤫 QUASE NINGUÉM USA'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['⭐ FAVORITOS', '🔔 NOTIFICAÇÕES'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: o feed não é em ordem; Favoritos sobe o post ----------

const Selo: React.FC<{t: number; de: number}> = ({t, de}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 220);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1215, display: 'flex', justifyContent: 'center', opacity: e, translate: `0px ${(1 - e) * 40}px`}}>
      <div style={{padding: '12px 22px', borderRadius: 16, background: '#fff', fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.marinho, whiteSpace: 'nowrap'}}>📰 Fonte: Instagram · anúncio do “Favoritos” no feed (2022)</div>
    </div>
  );
};

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.favoritos1 - 0.15;
  const afunda = 2 + 2 * suave(prog(t, M.perde - 0.1, 0.4));
  const sobe = 4 - 4 * suave(prog(t, M.cima - 0.15, 0.5));
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <Feed t={t} e={mola(t, T.meio + 0.05, 12, 220)} top={430} pos={afunda} tremor={prog(t, M.perde, 0.2) * (1 - prog(t, M.perde + 0.3, 0.2))} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1110, display: 'flex', justifyContent: 'center', gap: 16}}>
            <Etiqueta t={t} de={M.ordem - 0.1} cor={COR.vermelho} tamanho={32} style={{position: 'relative'}}>🔀 não é em ordem</Etiqueta>
            <Etiqueta t={t} de={M.perde - 0.1} cor={COR.vermelho} tamanho={32} style={{position: 'relative'}}>😵 post perdido</Etiqueta>
          </div>
        </>
      )}
      {fB && (
        <>
          <Carimbo t={t} de={M.favoritos1 - 0.05} cor={COR.amarelo} tamanho={56} rot={-4} style={centro(300)}>⭐ FAVORITOS</Carimbo>
          <Feed t={t} e={mola(t, M.favoritos1, 12, 220)} top={430} pos={sobe} estrela={mola(t, M.coloca - 0.1, 10, 240)} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1110, display: 'flex', justifyContent: 'center'}}>
            <Etiqueta t={t} de={M.cima - 0.1} cor={COR.verde} tamanho={34} style={{position: 'relative'}}>⬆️ mais pra cima no feed</Etiqueta>
          </div>
          <Selo t={t} de={M.diz - 0.1} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: pede pros clientes fiéis → Adicionar aos favoritos ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const aperta = interpolate(t, [M.tocam, M.tocam + 0.08, M.tocam + 0.18], [1, 0.9, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.pede - 0.1} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>🙏 pede pros clientes fiéis</Etiqueta>
      </div>
      <Perfil e={mola(t, M.perfil - 0.1, 12, 220)} aperta={aperta} />
      <Toque t={t} de={M.perfil} toque={M.tocam} x={300} y={730} />
      <MenuSeguindo t={t} e={mola(t, M.seguindo - 0.05, 12, 220)} fav={suave(prog(t, M.favoritos2 - 0.1, 0.25))} notif={0} />
      <Toque t={t} de={M.seguindo + 0.1} toque={M.favoritos2} x={560} y={880} />
    </AbsoluteFill>
  );
};

// ---------- Dica 2: Notificações → posts ligados ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const sub = mola(t, M.notificacoes + 0.25, 12, 220);
  const ligado = t >= M.liga + 0.15;
  const banner = mola(t, M.aviso - 0.1, 11, 220);
  const toggle = (nome: string, on: boolean) => (
    <div key={nome} style={{display: 'flex', alignItems: 'center', padding: '18px 24px'}}>
      <div style={{flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 34, color: '#fff'}}>{nome}</div>
      <div style={{width: 96, height: 54, borderRadius: 99, background: on ? COR.verde : 'rgba(255,255,255,.2)', position: 'relative'}}>
        <div style={{position: 'absolute', top: 5, left: on ? 47 : 5, width: 44, height: 44, borderRadius: 99, background: '#fff'}} />
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {sub < 0.5 && <MenuSeguindo t={t} e={mola(t, M.menu - 0.15, 12, 220) * (1 - sub)} fav={1} notif={suave(prog(t, M.notificacoes - 0.1, 0.25))} />}
      {sub > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 620, padding: '24px 18px', borderRadius: 34, background: '#141B33', border: '3px solid rgba(255,255,255,.12)', opacity: sub, translate: `${(1 - sub) * 200}px 0px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.amarelo, padding: '0 24px 10px'}}>🔔 Notificações</div>
          {toggle('Posts', ligado)}
          {toggle('Stories', false)}
          {toggle('Reels', false)}
        </div>
      )}
      <Toque t={t} de={M.liga - 0.3} toque={M.liga + 0.1} x={760} y={730} />
      {banner > 0.01 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 300, display: 'flex', alignItems: 'center', gap: 18, padding: '20px 24px', borderRadius: 28, background: 'rgba(255,255,255,.96)', opacity: banner, translate: `0px ${(1 - banner) * -120}px`, boxShadow: '0 20px 50px rgba(0,0,0,.45)', zIndex: 8}}>
          <div style={{fontSize: 50}}>🎂</div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: COR.marinho}}>Instagram</div>
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 28, color: '#333'}}>{LOJA} publicou um post novo</div>
          </div>
          <div style={{fontSize: 40}}>🔔</div>
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1150, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.posta - 0.1} cor={COR.verde} tamanho={34} style={{position: 'relative'}}>✅ postou, ele fica sabendo</Etiqueta>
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
        {linha(a, COR.amarelo, '🙏', 'LEMBRAR O CLIENTE', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Story pedindo pros clientes te favoritarem. Quinta, 19h.';
const LEGENDA_POST = 'Não perca nenhum bolo novo ⭐';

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
      <Pulo t={t} />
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
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  {som: 'ding', em: M.antes - 0.05, volume: 0.35},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.ordem - 0.1, volume: 0.4},
  {som: 'risco', em: M.perde - 0.1, volume: 0.45},
  {som: 'impacto', em: M.favoritos1 - 0.05, volume: 0.55},
  {som: 'pop', em: M.coloca - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.cima - 0.25, volume: 0.45},
  {som: 'pop', em: M.diz - 0.1, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.pede - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.perfil - 0.1, volume: 0.4},
  {som: 'toque', em: M.tocam, volume: 0.6},
  {som: 'whoosh_in', em: M.seguindo - 0.15, volume: 0.4},
  {som: 'toque', em: M.favoritos2, volume: 0.6},
  {som: 'ding', em: M.favoritos2 + 0.1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.notificacoes - 0.1, volume: 0.4},
  {som: 'toque', em: M.liga + 0.1, volume: 0.6},
  {som: 'ding', em: M.aviso - 0.05, volume: 0.5},
  {som: 'pop', em: M.posta - 0.1, volume: 0.4},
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
    // Abre com o post enterrado no feed (fora de cena); a Luísa entra com punch-in (A0, ver sincronia.md).
    // No CTA, o clipe aprovado do 015 (momentos artificiais fora da janela em tela cheia).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.06, 1.1]},
    {de: M.ver - 0.05, modo: 'fora'},
    {de: M.post0, modo: 'cheia', escala: [1.14, 1.2], punch: true},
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
  corEspecial: {'perde': COR.vermelho, 'Favoritos:': COR.amarelo, 'cima': COR.verde, 'favoritos.': COR.verde, 'Notificações.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
