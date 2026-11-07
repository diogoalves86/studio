import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 055 · Quase ninguém sabe, mas o seu Reels pode aparecer no Google.
// Desde jul/2025 o Instagram deixa buscadores mostrarem posts públicos de conta profissional (Central de Ajuda).
// Dica 1: conferir a opção em Privacidade da conta. Dica 2: o Google pode mostrar post desde 2020; arquivar os velhos.
// Ponte: o Digo Social é um site; "Acesse digosocial.com". CTA de seguir. Código-base: 054.

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', T.meio);
const M = {
  quase: em('quase'),
  ninguem: em('ninguém'),
  mas: em('mas'),
  reels: em('reels'),
  google0: em('google'),
  julho: em('julho'),
  instagram: em('instagram', T.meio),
  google1: em('google', T.meio),
  publicos: em('públicos'),
  profissional: em('profissional'),
  quem: em('quem', T.meio),
  pesquisa: em('pesquisa'),
  campinas: em('campinas'),
  cair: em('cair'),
  video: em('vídeo', T.meio),
  primeira,
  confere: em('confere'),
  ligado: em('ligado'),
  perfil: em('perfil', primeira),
  menu: em('menu'),
  privacidade: em('privacidade'),
  mecanismos: em('mecanismos'),
  segunda,
  ano2020: em('2020', segunda),
  preco: em('preço'),
  produto: em('produto'),
  arquiva: em('arquiva'),
  some: em('some'),
  apagado: em('apagado'),
  ponte: em('e', em('apagado')),
  fazer: em('cuidar'),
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
  // No 055 o card de voz entra já no gancho (a Luísa não aparece falando nele).
  const entra = mola(t, M.ninguem, 14, 180);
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

// ---------- Peças do 055: barra de busca e resultado (recriados, sem logo de marca) ----------

const Busca: React.FC<{texto: string; cursor?: boolean; t: number; largura?: number}> = ({texto, cursor, t, largura = 900}) => (
  <div style={{width: largura, height: 110, borderRadius: 60, background: '#fff', display: 'flex', alignItems: 'center', gap: 22, padding: '0 36px', boxShadow: '0 20px 60px rgba(0,0,0,.45)'}}>
    <div style={{fontSize: 48}}>🔎</div>
    <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 40, color: texto ? '#1B1F33' : '#9AA0B4', whiteSpace: 'nowrap', overflow: 'hidden'}}>
      {texto || 'Pesquisar'}
      {cursor && <Cursor t={t} />}
    </div>
  </div>
);

const Resultado: React.FC<{e: number; destaque?: number; titulo?: string; emoji?: string}> = ({e, destaque = 0, titulo = 'Bolo de pote em Campinas 🍰', emoji = '🍰'}) => (
  <div style={{width: 900, padding: 26, borderRadius: 30, background: '#fff', display: 'flex', gap: 24, alignItems: 'center', opacity: e, translate: `0px ${(1 - e) * 60}px`, boxShadow: `0 0 ${50 * destaque}px rgba(46,229,157,${0.8 * destaque})`, border: `${6 * destaque}px solid ${COR.verde}`}}>
    <div style={{width: 150, height: 210, borderRadius: 18, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, flexShrink: 0, position: 'relative'}}>
      {emoji}
      <div style={{position: 'absolute', right: 10, bottom: 10, fontSize: 30}}>▶️</div>
    </div>
    <div style={{flex: 1}}>
      <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 26, color: '#4D5570'}}>instagram.com › reel</div>
      <div style={{marginTop: 8, fontFamily: INTER, fontWeight: 800, fontSize: 38, lineHeight: 1.15, color: '#1A3FB8'}}>{titulo}</div>
      <div style={{marginTop: 8, fontFamily: INTER, fontWeight: 500, fontSize: 26, color: '#4D5570'}}>@seunegocio · Reels</div>
    </div>
  </div>
);

// ---------- Abertura: "Quase ninguém sabe" (família 5, revelação: sem alerta vermelho) ----------
// O clipe A saiu sem fala (Seedance gerou ruído; sincronia 50% > 45 ms): o gancho fica 100% em motion, com o card de voz.

const A0 = M.mas - 0.1;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.3) return null;
  const sai1 = prog(t, A0 - 0.05, 0.25);
  const e = mola(t, M.quase - 0.05, 12, 220);
  const dedo = 0.5 + 0.5 * Math.sin(t * 6);
  const barra = mola(t, A0, 12, 220);
  const reels = mola(t, M.reels - 0.05, 11, 220);
  const res = mola(t, M.google0 - 0.05, 11, 220);
  const voa = suave(prog(t, M.google0 - 0.15, 0.35));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: 1 - sai1, scale: String(1 + 0.2 * sai1), filter: `blur(${14 * sai1}px)`}}>
        <div style={{position: 'absolute', ...centro(560), fontSize: 230, opacity: e, scale: String(0.6 + 0.4 * e + 0.03 * dedo)}}>🤫</div>
        <div style={{position: 'absolute', ...centro(880), opacity: e, scale: String(0.8 + 0.2 * e)}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 84, color: COR.branco, textAlign: 'center', lineHeight: 1.05}}>
            QUASE <span style={{color: COR.amarelo}}>NINGUÉM</span><br />SABE
          </div>
        </div>
      </AbsoluteFill>
      {barra > 0.01 && (
        <AbsoluteFill style={{opacity: barra, scale: String(0.88 + 0.12 * barra), filter: `blur(${10 * (1 - barra)}px)`}}>
          <div style={{position: 'absolute', ...centro(470)}}><Busca t={t} texto="" /></div>
          {reels > 0.01 && voa < 0.99 && (
            <div style={{position: 'absolute', left: 390, top: 700 + 120 * voa, width: 300, height: 480, borderRadius: 34, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '6px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130, opacity: reels * (1 - voa), scale: String((0.6 + 0.4 * reels) * (1 - 0.5 * voa)), rotate: `${4 - 8 * voa}deg`}}>
              ▶️
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 20, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 40, color: '#fff'}}>SEU REELS</div>
            </div>
          )}
          <div style={{position: 'absolute', ...centro(680)}}>
            <Resultado e={res} destaque={suave(prog(t, M.google0 + 0.1, 0.3))} titulo="Seu Reels aparece aqui ✓" emoji="▶️" />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, M.google0 - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', ...centro(1000), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: COR.branco, whiteSpace: 'nowrap'}}>
        🔎 SEU REELS <span style={{color: COR.amarelo}}>NO GOOGLE</span>
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['✅ CONFERE A OPÇÃO', '🗄️ ARQUIVA O VELHO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// Selo de fonte (autoridade): entra com "Instagram" e fica até o fim do porquê.
const Fonte: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.instagram - 0.1 || t >= M.primeira - 0.1) return null;
  const e = mola(t, M.instagram - 0.05, 12, 220) * (1 - prog(t, M.primeira - 0.35, 0.25));
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 1215, display: 'flex', justifyContent: 'center', opacity: e, translate: `0px ${(1 - e) * 40}px`, zIndex: 6}}>
      <div style={{padding: '12px 22px', borderRadius: 16, background: 'rgba(8,16,44,.92)', border: '2px solid rgba(255,255,255,.25)', fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.cinza, whiteSpace: 'nowrap'}}>
        📰 Fonte: <span style={{color: COR.branco}}>Central de Ajuda do Instagram</span>
      </div>
    </div>
  );
};

// ---------- O porquê (1): desde julho de 2025, posts públicos de conta profissional no Google ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.quem - 0.15);
  if (!st) return null;
  const ig = mola(t, M.instagram - 0.05, 12, 220);
  const gg = mola(t, M.google1 - 0.05, 12, 220);
  const seta = suave(prog(t, M.google1 - 0.1, 0.4));
  const bloco2 = (e: number, emo: string, nome: string, cor: string) => (
    <div style={{width: 340, height: 300, borderRadius: 34, ...caixa, border: `5px solid ${cor}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: e, scale: String(0.7 + 0.3 * e)}}>
      <div style={{fontSize: 120}}>{emo}</div>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{nome}</div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <Etiqueta t={t} de={M.julho - 0.05} cor={COR.amarelo} tamanho={40} style={centro(440)}>📅 DESDE JULHO DE 2025</Etiqueta>
      <div style={{position: 'absolute', left: 60, right: 60, top: 580, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        {bloco2(ig, '📸', 'Instagram', COR.ciano)}
        <div style={{fontSize: 100, color: COR.amarelo, opacity: seta, translate: `${(seta - 1) * 40}px 0px`}}>➜</div>
        {bloco2(gg, '🔎', 'Google', COR.verde)}
      </div>
      <Etiqueta t={t} de={M.publicos - 0.1} cor={COR.ciano} tamanho={32} style={{left: 90, top: 940, rotate: '-3deg'}}>🌐 POST PÚBLICO</Etiqueta>
      <Etiqueta t={t} de={M.profissional - 0.1} cor={COR.ciano} tamanho={32} style={{right: 80, top: 1030, rotate: '3deg'}}>💼 CONTA PROFISSIONAL</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): quem pesquisa "bolo de pote em Campinas" cai no seu vídeo ----------

const BUSCA = 'bolo de pote em campinas';

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.quem - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const barra = mola(t, M.quem - 0.1, 12, 220);
  const res = mola(t, M.cair - 0.05, 12, 200);
  const destaque = suave(prog(t, M.video - 0.1, 0.3));
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(480), opacity: barra, scale: String(0.85 + 0.15 * barra)}}>
        <Busca t={t} texto={digitar(t, M.pesquisa, M.campinas + 0.3, BUSCA)} cursor={t < M.cair} />
      </div>
      <div style={{position: 'absolute', ...centro(660)}}>
        <Resultado e={res} destaque={destaque} />
      </div>
      <Carimbo t={t} de={M.video - 0.05} cor={COR.verde} tamanho={52} rot={-4} style={centro(1000)}>SEU VÍDEO ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: Perfil → menu → Privacidade da conta → mecanismos de pesquisa ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const passos: [string, string, number][] = [['👤', 'Perfil', M.perfil], ['☰', 'Menu', M.menu], ['🔒', 'Privacidade da conta', M.privacidade]];
  const chave = mola(t, M.mecanismos - 0.05, 12, 220);
  const liga = suave(prog(t, M.mecanismos + 0.5, 0.3));
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Titulo t={t} de={M.confere - 0.1} top={540} tamanho={50}>✅ CONFERE SE <span style={{color: COR.verde}}>TÁ LIGADO</span></Titulo>
      <div style={{position: 'absolute', left: 120, right: 120, top: 640, display: 'flex', flexDirection: 'column', gap: 16}}>
        {passos.map(([emo, nome, de], i) => {
          const e = mola(t, de - 0.08, 11, 230);
          const ativo = t >= de - 0.08 && (i === 2 ? t < M.mecanismos - 0.05 : t < passos[i + 1][2] - 0.08);
          return (
            <div key={nome} style={{height: 96, borderRadius: 24, ...caixa, border: `4px solid ${ativo ? COR.ciano : 'rgba(255,255,255,.15)'}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
              <div style={{fontSize: 46, width: 56, textAlign: 'center', color: COR.branco}}>{emo}</div>
              <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 36, color: COR.branco}}>{nome}</div>
              <div style={{marginLeft: 'auto', fontSize: 40, color: COR.cinza}}>›</div>
            </div>
          );
        })}
        {chave > 0.01 && (
          <div style={{marginTop: 10, borderRadius: 28, background: '#fff', padding: '26px 30px', display: 'flex', alignItems: 'center', gap: 22, opacity: chave, scale: String(0.85 + 0.15 * chave), boxShadow: `0 0 ${40 * liga}px rgba(46,229,157,.7)`}}>
            <div style={{flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: '#1B1F33'}}>Aparecer em mecanismos de pesquisa</div>
            <div style={{width: 120, height: 66, borderRadius: 40, background: liga > 0.5 ? COR.verde : '#C9CEDB', position: 'relative', flexShrink: 0}}>
              <div style={{position: 'absolute', top: 6, left: 6 + 54 * liga, width: 54, height: 54, borderRadius: 99, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,.3)'}} />
            </div>
          </div>
        )}
      </div>
      <Toque t={t} de={M.mecanismos + 0.1} toque={M.mecanismos + 0.5} x={895} y={1090} />
    </AbsoluteFill>
  );
};

// ---------- Dica 2: post desde 2020; preço velho / produto que não vende → arquiva ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const post = mola(t, M.preco - 0.15, 12, 220);
  const botao = mola(t, M.arquiva - 0.15, 12, 230);
  const some = suave(prog(t, M.some - 0.05, 0.45));
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Titulo t={t} de={M.ano2020 - 0.1} top={540} tamanho={50}>📅 POST <span style={{color: COR.amarelo}}>DESDE 2020</span></Titulo>
      {post > 0.01 && (
        <div style={{position: 'absolute', left: 110, top: 650, width: 420, padding: 22, borderRadius: 30, background: '#fff', opacity: post * (1 - 0.85 * some), scale: String((0.8 + 0.2 * post) * (1 - 0.35 * some)), rotate: `${-3 + 10 * some}deg`, translate: `0px ${some * 120}px`, filter: `grayscale(${some})`}}>
          <div style={{height: 300, borderRadius: 20, background: 'linear-gradient(170deg, #E9C9A0, #C98B5B)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130}}>🎂</div>
          <div style={{marginTop: 14, fontFamily: INTER, fontWeight: 800, fontSize: 34, color: '#1B1F33'}}>Bolo de festa · R$ 25</div>
          <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 24, color: '#6B7390'}}>postado em 2021</div>
        </div>
      )}
      <Etiqueta t={t} de={M.preco - 0.1} cor={COR.vermelho} tamanho={30} style={{right: 70, top: 690, rotate: '4deg'}}>💸 PREÇO VELHO</Etiqueta>
      <Etiqueta t={t} de={M.produto - 0.1} cor={COR.vermelho} tamanho={30} style={{right: 60, top: 790, rotate: '-3deg'}}>🚫 NÃO VENDE MAIS</Etiqueta>
      {botao > 0.01 && (
        <div style={{position: 'absolute', right: 80, top: 920, opacity: botao, scale: String(interpolate(botao, [0, 1], [1.4, 1]))}}>
          <div style={{padding: '22px 34px', borderRadius: 24, background: t >= M.arquiva + 0.2 ? COR.verde : COR.azul, fontFamily: MONT, fontWeight: 900, fontSize: 38, color: t >= M.arquiva + 0.2 ? COR.marinho : COR.branco}}>🗄️ Arquivar</div>
        </div>
      )}
      <Toque t={t} de={M.arquiva - 0.1} toque={M.arquiva + 0.15} x={840} y={960} />
      <Etiqueta t={t} de={M.some - 0.05} cor={COR.ciano} tamanho={30} style={{right: 80, top: 1060, rotate: '2deg'}}>👻 SOME DO PERFIL</Etiqueta>
      <Carimbo t={t} de={M.apagado - 0.05} cor={COR.verde} tamanho={44} rot={-4} style={centro(1170)}>NÃO É APAGADO ✓</Carimbo>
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
        {linha(a, COR.amarelo, '🗂️', 'CUIDAR DO PERFIL', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o bolo de pote da semana na sexta, 19h.';
const LEGENDA_POST = 'Bolo de pote fresquinho em Campinas 🍰';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🍰</div>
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
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Ponte1 t={t} />
      <Ponte2 t={t} />
      <Endereco t={t} />
      <CardVoz t={t} />
      <Fonte t={t} />
      <Marcador t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura
  {som: 'pop', em: 0.02, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.reels - 0.05, volume: 0.45},
  {som: 'impacto', em: M.google0 - 0.05, volume: 0.5},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.julho - 0.05, volume: 0.4},
  {som: 'pop', em: M.instagram - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.google1 - 0.3, volume: 0.4},
  {som: 'pop', em: M.publicos - 0.1, volume: 0.4},
  {som: 'pop', em: M.profissional - 0.1, volume: 0.4},
  {som: 'swoosh', em: M.quem - 0.3, volume: 0.35},
  {som: 'tecla', em: M.pesquisa, volume: 0.35},
  {som: 'pop', em: M.cair - 0.05, volume: 0.45},
  {som: 'ding', em: M.video - 0.05, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.confere - 0.1, volume: 0.4},
  {som: 'tique', em: M.perfil - 0.08, volume: 0.45},
  {som: 'tique', em: M.menu - 0.08, volume: 0.45},
  {som: 'tique', em: M.privacidade - 0.08, volume: 0.45},
  {som: 'pop', em: M.mecanismos - 0.05, volume: 0.4},
  {som: 'toque', em: M.mecanismos + 0.5, volume: 0.6},
  {som: 'ding', em: M.mecanismos + 0.55, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.ano2020 - 0.1, volume: 0.4},
  {som: 'risco', em: M.preco - 0.1, volume: 0.45},
  {som: 'risco', em: M.produto - 0.1, volume: 0.45},
  {som: 'toque', em: M.arquiva + 0.15, volume: 0.6},
  {som: 'whoosh_out', em: M.some - 0.1, volume: 0.4},
  {som: 'impacto', em: M.apagado - 0.05, volume: 0.5},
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
    // Gancho todo em motion (o clipe A saiu sem fala); a Luísa aparece falando no CTA (clipe aprovado do 015).
    {de: T.a, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, T.meio],
    // gancho: o rótulo "SEU REELS NO GOOGLE" e o resultado já escrevem a frase
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'google.': COR.amarelo, 'públicos': COR.ciano, 'profissional.': COR.ciano, 'ligado.': COR.verde, 'velho': COR.vermelho, 'arquiva.': COR.verde, 'apagado.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
