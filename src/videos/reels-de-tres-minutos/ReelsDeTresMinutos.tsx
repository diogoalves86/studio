import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 081 · Seu Reels não chega em quem não te segue. E a culpa não é do assunto. É o tamanho.
// Porquê: passou de 3 minutos, o próprio Instagram avisa que o Reels não vai ser recomendado a quem não te conhece;
// a Buffer (2,7 milhões de Reels, nov/2026) viu esses vídeos alcançarem quase metade a menos (−49,3%).
// Dica 1: live, aula ou tutorial comprido → partes de até 3 min, um assunto por parte.
// Dica 2: quer manter o inteiro? Posta, e faz um corte de 30 s com a melhor parte chamando pro completo.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 080.

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const perfil = em('perfil.', segunda);
const ponte = em('e', perfil);
const corta = em('corta');
const M = {
  reels0: em('reels'),
  chega: em('chega'),
  quem: em('quem'),
  segue0: em('segue'),
  e1: T.a,
  a1: em('a', T.a),
  nao1: em('não', em('culpa')),
  e2: em('é', em('assunto')),
  culpa: em('culpa'),
  assunto0: em('assunto'),
  tamanho: em('tamanho'),
  quando: T.meio,
  minutos0: em('minutos', T.meio),
  instagram: em('instagram', T.meio),
  avisa: em('avisa'),
  recomendado: em('recomendado'),
  conhece: em('conhece'),
  estudo: em('estudo'),
  buffer: em('buffer'),
  milhoes: em('milhões'),
  alcancarem: em('alcançarem'),
  metade: em('metade'),
  primeira,
  live: em('live'),
  aula: em('aula'),
  tutorial: em('tutorial'),
  corta,
  partes: em('partes'),
  minutos1: em('minutos', corta),
  cada: em('cada'),
  assunto1: em('assunto', corta),
  segunda,
  inteiro: em('inteiro'),
  posta: em('posta'),
  corte: em('corte', segunda),
  segundos: em('segundos', segunda),
  melhor: em('melhor'),
  chamando: em('chamando'),
  perfil,
  ponte,
  fazer: em('cortar', ponte),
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

// ---------- Peças comuns (iguais ao 080) ----------

const Grade: React.FC<{t: number}> = ({t}) => {
  const o = prog(t, T.meio, 0.4) * (1 - prog(t, T.b - 0.3, 0.3));
  if (o <= 0) return null;
  return <AbsoluteFill style={{opacity: 0.22 * o, backgroundImage: 'radial-gradient(rgba(62,198,255,.9) 2px, transparent 2.5px)', backgroundSize: '54px 54px', backgroundPosition: `${(t * 8) % 54}px ${(t * 14) % 54}px`, maskImage: 'radial-gradient(circle at 50% 45%, black 20%, transparent 75%)'}} />;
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

// Selo de fonte (guia 6, seção 12): entra junto com a fala.
const Fonte: React.FC<{t: number; de: number; top: number; children: React.ReactNode}> = ({t, de, top, children}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 220);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top, display: 'flex', justifyContent: 'center', opacity: e, translate: `0px ${(1 - e) * 30}px`, zIndex: 6}}>
      <div style={{padding: '10px 20px', borderRadius: 14, background: 'rgba(255,255,255,.95)', fontFamily: INTER, fontWeight: 700, fontSize: 25, color: '#1a2340', whiteSpace: 'nowrap'}}>📰 Fonte: {children}</div>
    </div>
  );
};

const digitar = (t: number, de: number, ate: number, texto: string) => {
  const L = Array.from(texto);
  return L.slice(0, Math.round(interpolate(t, [de, ate], [0, L.length], clamp))).join('');
};
const Cursor: React.FC<{t: number}> = ({t}) => <span style={{opacity: Math.round(t * 4) % 2 ? 1 : 0}}>▍</span>;

const centro = (top: number): React.CSSProperties => ({left: 0, right: 0, top, display: 'flex', justifyContent: 'center'});

// Barra de duração de um vídeo (recriada; ilustrativa).
const Barra: React.FC<{cheio: number; marca3?: boolean; cor?: string; rotulo?: string; largura?: number}> = ({cheio, marca3 = true, cor = COR.azul, rotulo, largura = 860}) => (
  <div style={{position: 'relative', width: largura, height: 46, borderRadius: 99, background: 'rgba(255,255,255,.12)', overflow: 'visible'}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${cheio * 100}%`, borderRadius: 99, background: cor}} />
    {marca3 && (
      <div style={{position: 'absolute', left: '50%', top: -26, bottom: -26, width: 6, borderRadius: 3, background: COR.amarelo}}>
        <div style={{position: 'absolute', top: -46, left: -50, width: 106, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.amarelo}}>3:00</div>
      </div>
    )}
    {rotulo && <div style={{position: 'absolute', right: 0, top: 58, fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco}}>{rotulo}</div>}
  </div>
);

// ---------- Abertura: o Reels chega em quem te segue, não em gente nova ----------

const A0 = M.a1; // a Luísa entra em «a culpa» (o «E» tem boca acelerada no clipe)

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const reels = mola(t, 0.03, 12, 220);
  const seg = mola(t, M.chega - 0.1, 12, 220);
  const nova = mola(t, M.quem - 0.1, 12, 220);
  const bloqueia = t >= M.segue0 - 0.05;
  const voo = interpolate(t, [M.chega - 0.1, M.chega + 0.5], [0, 1], {...clamp});
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      {/* Reels no centro */}
      <div style={{position: 'absolute', left: 390, top: 300, width: 300, height: 480, borderRadius: 32, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '6px solid #fff', boxShadow: '0 30px 80px rgba(0,0,0,.5)', opacity: reels, scale: String(0.7 + 0.3 * reels), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontSize: 120}}>🎬</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: '#fff'}}>SEU REELS</div>
      </div>
      {/* Para quem te segue: chega */}
      <div style={{position: 'absolute', left: 60, top: 900, width: 440, padding: 28, borderRadius: 30, ...caixa, border: `4px solid ${COR.verde}`, opacity: seg, translate: `0px ${(1 - seg) * 60}px`, textAlign: 'center'}}>
        <div style={{fontSize: 80}}>👥</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco}}>QUEM TE SEGUE</div>
        <div style={{marginTop: 12, fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.verde}}>✓ CHEGA</div>
      </div>
      {/* Gente nova: não chega */}
      <div style={{position: 'absolute', left: 580, top: 900, width: 440, padding: 28, borderRadius: 30, ...caixa, border: `4px solid ${bloqueia ? COR.vermelho : 'rgba(255,255,255,.25)'}`, opacity: nova, translate: `0px ${(1 - nova) * 60}px`, textAlign: 'center'}}>
        <div style={{fontSize: 80}}>🆕</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco}}>QUEM NÃO TE SEGUE</div>
        <div style={{marginTop: 12, fontFamily: MONT, fontWeight: 900, fontSize: 40, color: bloqueia ? COR.vermelho : COR.cinza}}>{bloqueia ? '✕ NÃO CHEGA' : '…'}</div>
      </div>
      {/* setinha que voa do Reels para os seguidores */}
      {voo > 0 && voo < 1 && <div style={{position: 'absolute', left: interpolate(voo, [0, 1], [500, 260]), top: interpolate(voo, [0, 1], [700, 880]), fontSize: 60}}>📲</div>}
      {bloqueia && <Carimbo t={t} de={M.segue0 - 0.05} cor={COR.vermelho} tamanho={54} rot={-6} style={centro(1300)}>🚫 GENTE NOVA NÃO VÊ</Carimbo>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= M.e2) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, M.e2 - 0.2, 0.15));
  if (e <= 0.01) return null;
  const tam = t >= M.tamanho - 0.1;
  const assunto = t >= M.assunto0 - 0.1;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: tam ? COR.amarelo : '#FFFFFF', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {tam ? '📏 É O TAMANHO' : assunto ? <span><s style={{textDecorationColor: COR.vermelho, textDecorationThickness: 6}}>O ASSUNTO</s> ✕</span> : '🤔 A CULPA…'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['✂️ PARTES ATÉ 3 MIN', '⭐ CORTE DE 30 s'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// «É o tamanho»: motion em tela cheia (o clipe acelera a boca nesse trecho).
const Tamanho: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.e2 - 0.1 || t >= T.meio + 0.3) return null;
  const e = mola(t, M.e2 - 0.08, 12, 230);
  const cheio = interpolate(t, [M.e2, M.tamanho + 0.4], [0.3, 1], {...clamp});
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #3A2A08 0%, #0A0805 75%)', opacity: Math.min(1, e * 2) * (1 - prog(t, T.meio - 0.1, 0.25))}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', fontSize: 200, scale: String(0.8 + 0.2 * e)}}>📏</div>
      <div style={{position: 'absolute', left: 110, top: 860}}>
        <Barra cheio={cheio} cor={cheio > 0.5 ? COR.vermelho : COR.azul} rotulo={cheio > 0.5 ? '12:30' : undefined} />
      </div>
      {t >= M.tamanho - 0.1 && <Carimbo t={t} de={M.tamanho - 0.05} cor={COR.amarelo} tamanho={64} rot={-6} style={centro(1100)}>É O TAMANHO</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- O porquê: passou de 3 minutos, o Instagram avisa; a Buffer mediu ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const estudo = t >= M.estudo - 0.1;
  if (!estudo) {
    const cheio = interpolate(t, [T.meio + 0.1, M.minutos0 + 0.5], [0.1, 0.78], {...clamp});
    const passou = cheio > 0.5;
    const aviso = mola(t, M.avisa - 0.15, 11, 220);
    return (
      <AbsoluteFill style={st}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={T.meio + 0.05} cor={COR.ciano} tamanho={36} style={{position: 'relative'}}>⏱️ DURAÇÃO DO REELS</Etiqueta>
        </div>
        <div style={{position: 'absolute', left: 110, top: 520}}>
          <Barra cheio={cheio} cor={passou ? COR.vermelho : COR.azul} rotulo={passou ? `${Math.floor(cheio * 6)}:${String(Math.floor((cheio * 360) % 60)).padStart(2, '0')}` : undefined} />
        </div>
        {aviso > 0.01 && (
          <div style={{position: 'absolute', left: 110, right: 110, top: 700, padding: 34, borderRadius: 32, background: '#FFFFFF', opacity: aviso, scale: String(0.85 + 0.15 * aviso), boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#555'}}>
              <div style={{width: 54, height: 54, borderRadius: 14, background: 'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>⚠️</div>
              AVISO DO INSTAGRAM
            </div>
            <div style={{marginTop: 18, fontFamily: INTER, fontWeight: 700, fontSize: 38, lineHeight: 1.3, color: '#111'}}>
              Reels com mais de 3 minutos <b style={{color: '#D6264A'}}>não serão recomendados</b> a novos públicos.
            </div>
          </div>
        )}
        {t >= M.recomendado - 0.05 && <Carimbo t={t} de={M.recomendado} cor={COR.vermelho} tamanho={46} rot={-4} style={centro(1150)}>🚫 NÃO VAI PRA GENTE NOVA</Carimbo>}
        <Fonte t={t} de={M.avisa} top={1270}>Buffer · aviso do app ao postar (nov/2026)</Fonte>
      </AbsoluteFill>
    );
  }
  const graf = mola(t, M.estudo - 0.05, 12, 220);
  const queda = interpolate(t, [M.metade - 0.2, M.metade + 0.5], [1, 0.507], {...clamp});
  const barra = (rot: string, v: number, cor: string, txt: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
      <div style={{width: 220, fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco}}>{rot}</div>
      <div style={{flex: 1, height: 70, borderRadius: 16, background: 'rgba(255,255,255,.08)'}}>
        <div style={{width: `${v * 100}%`, height: '100%', borderRadius: 16, background: cor, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 16, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: '#fff'}}>{txt}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 440, padding: 36, borderRadius: 34, ...caixa, opacity: graf, translate: `0px ${(1 - graf) * 60}px`}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.ciano}}>📊 ESTUDO DA BUFFER</div>
        <div style={{marginTop: 8, fontFamily: INTER, fontWeight: 700, fontSize: 30, color: COR.cinza}}>{t >= M.milhoes - 0.1 ? '2,7 milhões de Reels analisados' : ' '}</div>
        <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 26}}>
          {barra('até 3 min', 1, COR.azul, 'alcance normal')}
          {t >= M.alcancarem - 0.1 && barra('3 min ou +', queda, t >= M.metade - 0.1 ? COR.vermelho : COR.azul, t >= M.metade + 0.3 ? '−49%' : '')}
        </div>
      </div>
      {t >= M.metade - 0.05 && <Carimbo t={t} de={M.metade} cor={COR.vermelho} tamanho={50} rot={-4} style={centro(1000)}>📉 QUASE METADE A MENOS</Carimbo>}
      <Fonte t={t} de={M.buffer} top={1120}>Buffer · estudo com 2,7 mi de Reels (nov/2026)</Fonte>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: corta em partes de até 3 minutos, um assunto por parte ----------

const PARTES = [
  {d: '2:40', s: '🎂 a massa', cor: '#FF8A5B'},
  {d: '2:55', s: '🍫 o recheio', cor: '#B57BFF'},
  {d: '2:30', s: '✨ a decoração', cor: '#2EE59D'},
];

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const cortado = t >= M.corta - 0.05;
  const chips: [number, string][] = [[M.live, '🔴 LIVE · 42:10'], [M.aula, '📚 AULA · 25:00'], [M.tutorial, '🎓 TUTORIAL · 12:30']];
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!cortado ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
          {chips.map(([de, txt]) => {
            const e = mola(t, de - 0.1, 12, 220);
            return <div key={txt} style={{width: 720, padding: '26px 30px', borderRadius: 26, ...caixa, border: `4px solid ${COR.vermelho}`, opacity: e, translate: `${(1 - e) * -100}px 0px`, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco}}>{txt}</div>;
          })}
        </div>
      ) : (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center'}}>
            <Etiqueta t={t} de={M.corta - 0.05} cor={COR.amarelo} tamanho={40} style={{position: 'relative'}}>✂️ CORTA EM PARTES</Etiqueta>
          </div>
          <div style={{position: 'absolute', left: 90, right: 90, top: 720, display: 'flex', flexDirection: 'column', gap: 24}}>
            {PARTES.map((p, i) => {
              const e = mola(t, M.partes + i * 0.2, 12, 220);
              const tema = t >= M.assunto1 - 0.15 + i * 0.12;
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '22px 28px', borderRadius: 26, ...caixa, border: `4px solid ${p.cor}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 38, color: p.cor, width: 200}}>PARTE {i + 1}</div>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.branco, width: 140}}>{p.d}</div>
                  <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 34, color: COR.branco, opacity: tema ? 1 : 0}}>{p.s}</div>
                </div>
              );
            })}
          </div>
          {t >= M.minutos1 - 0.05 && t < M.cada - 0.1 && <Carimbo t={t} de={M.minutos1 - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(1250)}>✓ ATÉ 3:00 CADA</Carimbo>}
          {t >= M.assunto1 - 0.1 && <Carimbo t={t} de={M.assunto1 - 0.05} cor={COR.ciano} tamanho={46} rot={-4} style={centro(1250)}>1️⃣ UM ASSUNTO POR PARTE</Carimbo>}
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: posta o inteiro + corte de 30 s com a melhor parte ----------

const Celular: React.FC<{e: number; left: number; cor: string; titulo: string; dur: string; publico: string; estrela?: boolean; rodape?: React.ReactNode}> = ({e, left, cor, titulo, dur, publico, estrela, rodape}) => (
  <div style={{position: 'absolute', left, top: 560, width: 420, opacity: e, translate: `0px ${(1 - e) * 80}px`}}>
    <div style={{height: 560, borderRadius: 40, border: '8px solid #1b2340', background: `linear-gradient(170deg, ${cor}, #0E1220)`, position: 'relative', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
      <div style={{position: 'absolute', top: 24, left: 24, right: 24, fontFamily: MONT, fontWeight: 900, fontSize: 32, color: '#fff'}}>{titulo}</div>
      <div style={{position: 'absolute', top: 180, left: 0, right: 0, textAlign: 'center', fontSize: 130}}>{estrela ? '⭐' : '🎬'}</div>
      <div style={{position: 'absolute', bottom: 24, right: 24, padding: '8px 16px', borderRadius: 12, background: 'rgba(0,0,0,.6)', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: '#fff'}}>{dur}</div>
      {rodape}
    </div>
    <div style={{marginTop: 20, padding: '16px 10px', borderRadius: 20, ...caixa, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.branco}}>{publico}</div>
  </div>
);

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const inteiro = mola(t, M.inteiro - 0.15, 12, 220);
  const corte = mola(t, M.corte - 0.1, 12, 220);
  const chama = mola(t, M.chamando - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Celular e={inteiro} left={80} cor="#3F6BFF" titulo="VÍDEO INTEIRO" dur="12:30" publico={t >= M.posta - 0.1 ? '👥 quem já te segue' : ' '} />
      {corte > 0.01 && (
        <Celular
          e={corte} left={580} cor="#FF8A5B" titulo="CORTE" dur={t >= M.segundos - 0.1 ? '0:30' : '…'} estrela={t >= M.melhor - 0.1}
          publico={t >= M.melhor - 0.1 ? '🆕 gente nova' : ' '}
          rodape={chama > 0.01 ? <div style={{position: 'absolute', left: 16, right: 16, bottom: 90, padding: '14px 10px', borderRadius: 16, background: '#fff', textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#111', opacity: chama, scale: String(0.8 + 0.2 * chama)}}>▶️ Vídeo completo no perfil</div> : undefined}
        />
      )}
      {t >= M.melhor - 0.05 && t < M.chamando - 0.1 && <Carimbo t={t} de={M.melhor - 0.05} cor={COR.amarelo} tamanho={46} rot={-4} style={centro(1300)}>⭐ A MELHOR PARTE</Carimbo>}
      {t >= M.perfil - 0.1 && <Carimbo t={t} de={M.perfil - 0.05} cor={COR.verde} tamanho={44} rot={-4} style={centro(1300)}>👉 LEVA PRO COMPLETO</Carimbo>}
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
        {linha(a, COR.amarelo, '✂️', 'CORTAR VÍDEO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Corte de 30 s da sua live de sábado. Quinta, 19h.';
const LEGENDA_POST = 'A parte que todo mundo perguntou 👀';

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
      <Rotulo t={t} />
      <Tamanho t={t} />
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
  {som: 'pop', em: M.chega - 0.1, volume: 0.45},
  {som: 'pop', em: M.quem - 0.1, volume: 0.45},
  {som: 'impacto', em: M.segue0 - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'risco', em: M.assunto0 - 0.1, volume: 0.45},
  {som: 'impacto', em: M.tamanho - 0.1, volume: 0.5},
  // Porquê
  {som: 'pop', em: T.meio + 0.05, volume: 0.4},
  {som: 'tique', em: M.minutos0 - 0.3, volume: 0.5},
  {som: 'tique', em: M.minutos0, volume: 0.5},
  {som: 'whoosh_in', em: M.avisa - 0.3, volume: 0.4},
  {som: 'impacto', em: M.recomendado, volume: 0.45},
  {som: 'pop', em: M.avisa, volume: 0.35},
  {som: 'whoosh_in', em: M.estudo - 0.25, volume: 0.4},
  {som: 'pop', em: M.milhoes - 0.1, volume: 0.4},
  {som: 'pop', em: M.alcancarem - 0.1, volume: 0.4},
  {som: 'impacto', em: M.metade, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.live - 0.1, volume: 0.4},
  {som: 'pop', em: M.aula - 0.1, volume: 0.4},
  {som: 'pop', em: M.tutorial - 0.1, volume: 0.4},
  {som: 'risco', em: M.corta - 0.05, volume: 0.5},
  {som: 'pop', em: M.partes, volume: 0.35},
  {som: 'pop', em: M.partes + 0.2, volume: 0.35},
  {som: 'pop', em: M.partes + 0.4, volume: 0.35},
  {som: 'ding', em: M.minutos1 - 0.05, volume: 0.4},
  {som: 'impacto', em: M.assunto1 - 0.05, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.inteiro - 0.15, volume: 0.4},
  {som: 'whoosh_in', em: M.corte - 0.3, volume: 0.4},
  {som: 'ding', em: M.melhor - 0.05, volume: 0.45},
  {som: 'pop', em: M.chamando - 0.1, volume: 0.4},
  {som: 'impacto', em: M.perfil - 0.05, volume: 0.45},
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

// Abre com o Reels e os dois públicos (fora de cena); a Luísa entra em «E a culpa» com punch-in.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
  // «não é» sai lento no clipe (0,6×): punch-in curto por cima
  {de: M.nao1 + 0.1, modo: 'cheia', escala: [1.2, 1.24], punch: true},
  // «É o tamanho»: boca acelerada → motion em tela cheia
  {de: M.e2 - 0.08, modo: 'fora'},
  {de: T.b, modo: 'fora'},
  {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
  {de: B2, modo: 'fora'},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: ESTADOS,
  semLegenda: [
    // abertura: os cartões "QUEM TE SEGUE / QUEM NÃO TE SEGUE" já escrevem a fala
    [0, A0 - 0.05],
    // no gancho, o rótulo do topo resume a frase; em «É o tamanho» o carimbo escreve a fala
    [A0 - 0.05, T.meio],
    // porquê: a barra e o aviso ocupam a área da legenda até o estudo
    [M.avisa + 0.3, M.estudo - 0.1],
    [M.estudo + 0.4, M.primeira - 0.15],
    // dicas: as listas e os celulares ocupam a área da legenda; o que é dito está escrito
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'tamanho.': COR.amarelo, 'segue.': COR.vermelho, 'menos.': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
