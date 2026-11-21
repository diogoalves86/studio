import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 083 · Os mesmos oito Stories. Num, a pessoa vê até o fim. No outro, sai no segundo.
// Porquê: a diferença tá no primeiro; se ele não diz o que vem, cada toque vira um tchau (desliza pro Story de outra conta).
// Dica 1: começa pelo convite: o primeiro Story diz o que vem ("hoje tem três sabores novos, vem ver").
// Dica 2: nas estatísticas dos Stories, vê em qual as pessoas mais saem; foto repetida → junta numa só.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 082. Telas e números recriados (ilustrativos).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const junta = em('junta');
const ponte = em('e', junta);
const M = {
  mesmos: em('mesmos'),
  oito: em('oito'),
  stories0: em('stories'),
  num: em('num'),
  fim0: em('fim'),
  no0: em('no', em('fim')),
  outro0: em('outro'),
  sai0: em('sai'),
  segundo0: em('segundo'),
  diferenca: em('diferença'),
  primeiro0: em('primeiro', T.meio),
  diz0: em('diz', T.meio),
  vem0: em('vem', T.meio),
  toque: em('toque'),
  tchau: em('tchau'),
  desliza: em('desliza'),
  conta: em('conta'),
  primeira,
  convite: em('convite'),
  primeiro1: em('primeiro', em('convite')),
  tipo: em('tipo'),
  hoje: em('hoje'),
  sabores: em('sabores'),
  ver: em('ver', em('sabores')),
  segunda,
  estatisticas: em('estatísticas'),
  saem: em('saem'),
  foto: em('foto'),
  repetida: em('repetida'),
  junta,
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

const digitar = (t: number, de: number, ate: number, texto: string) => {
  const L = Array.from(texto);
  return L.slice(0, Math.round(interpolate(t, [de, ate], [0, L.length], clamp))).join('');
};
const Cursor: React.FC<{t: number}> = ({t}) => <span style={{opacity: Math.round(t * 4) % 2 ? 1 : 0}}>▍</span>;

const centro = (top: number): React.CSSProperties => ({left: 0, right: 0, top, display: 'flex', justifyContent: 'center'});

// ---------- Peças do 083 (Stories recriados; ilustrativos) ----------

// Celular com um Story: barra de progresso com `n` segmentos (cheios até `cheio`, fração do atual em `frac`).
const Story: React.FC<{e: number; left: number; top?: number; largura?: number; n?: number; cheio: number; frac?: number; cor?: string; children?: React.ReactNode; apagado?: boolean}> = ({e, left, top = 470, largura = 420, n = 8, cheio, frac = 0, cor = 'linear-gradient(170deg, #FFB347, #FF6F61)', children, apagado}) => (
  <div style={{position: 'absolute', left, top, width: largura, height: largura * 1.75, borderRadius: 40, border: '8px solid #1b2340', background: cor, overflow: 'hidden', opacity: e * (apagado ? 0.4 : 1), translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{position: 'absolute', left: 16, right: 16, top: 16, display: 'flex', gap: 6}}>
      {Array.from({length: n}, (_, i) => (
        <div key={i} style={{flex: 1, height: 7, borderRadius: 4, background: 'rgba(255,255,255,.35)', overflow: 'hidden'}}>
          <div style={{width: `${i < cheio ? 100 : i === cheio ? frac * 100 : 0}%`, height: '100%', background: '#fff'}} />
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 20, top: 36, display: 'flex', alignItems: 'center', gap: 10}}>
      <div style={{width: 46, height: 46, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26}}>🧁</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 24, color: '#fff'}}>doces.da.ana</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 110, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center'}}>{children}</div>
  </div>
);

// ---------- Abertura: os mesmos oito Stories ----------

const A0 = M.num; // a Luísa entra em «Num» (ajustado depois da sincronia)

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const a = mola(t, 0.03, 12, 220);
  const b = mola(t, M.mesmos - 0.05, 12, 220);
  const corre = interpolate(t, [0.1, A0], [0, 1.6], {...clamp});
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Story e={a} left={90} top={520} cheio={Math.floor(corre)} frac={corre % 1}><div style={{fontSize: 120}}>🎂</div></Story>
      <Story e={b} left={570} top={520} cheio={Math.floor(corre)} frac={corre % 1}><div style={{fontSize: 120}}>🎂</div></Story>
      {t >= M.oito - 0.1 && <Carimbo t={t} de={M.oito - 0.05} cor={COR.ciano} tamanho={60} rot={-5} style={centro(330)}>🟰 OS MESMOS 8 STORIES</Carimbo>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= M.no0) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, M.no0 - 0.2, 0.15));
  if (e <= 0.01) return null;
  const outro = false;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: outro ? COR.vermelho : COR.verde, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: outro ? COR.branco : COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {outro ? '🚪 NO OUTRO: SAIU NO 2º' : '✓ NUM: VIU ATÉ O FIM'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🎟️ 1º STORY = CONVITE', '🚪 OLHA AS SAÍDAS'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// «No outro, sai no segundo»: motion em tela cheia (boca acelerada no clipe).
const NoOutro: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.no0 - 0.12 || t >= T.meio + 0.3) return null;
  const e = mola(t, M.no0 - 0.1, 12, 230);
  const corre = interpolate(t, [M.no0, M.sai0], [0.4, 1.35], {...clamp});
  const saiu = t >= M.sai0 - 0.05;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #3A1220 0%, #0A0510 75%)', opacity: Math.min(1, e * 2) * (1 - prog(t, T.meio - 0.1, 0.25))}}>
      <div style={{translate: `${saiu ? -900 * interpolate(t, [M.sai0, M.sai0 + 0.4], [0, 1], {...clamp}) : 0}px 0px`}}>
        <Story e={e} left={330} top={440} cheio={saiu ? 1 : Math.floor(corre)} frac={saiu ? 0.35 : corre % 1}><div style={{fontSize: 120}}>🎂</div></Story>
      </div>
      {t >= M.segundo0 - 0.1 && <Carimbo t={t} de={M.segundo0 - 0.05} cor={COR.vermelho} tamanho={60} rot={-6} style={centro(1150)}>🚪 SAIU NO 2º</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- O porquê: a diferença tá no primeiro ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const e = mola(t, T.meio + 0.05, 12, 220);
  const segundo = t >= M.toque - 0.05;
  const desliza = interpolate(t, [M.desliza - 0.05, M.desliza + 0.45], [0, 1], {...clamp});
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.primeiro0 - 0.05} cor={COR.amarelo} tamanho={36} style={{position: 'relative'}}>👆 TUDO DEPENDE DO 1º</Etiqueta>
      </div>
      <div style={{translate: `${-700 * desliza}px 0px`}}>
        <Story e={e} left={330} top={460} cheio={segundo ? 1 : 0} frac={segundo ? 0.3 : interpolate(t, [T.meio, M.toque], [0, 0.9], {...clamp})}>
          {!segundo ? (
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: '#fff'}}>Bom dia! ☀️</div>
          ) : (
            <div style={{fontSize: 110}}>🎂</div>
          )}
        </Story>
      </div>
      {desliza > 0 && (
        <div style={{translate: `${700 * (1 - desliza)}px 0px`}}>
          <Story e={1} left={330} top={460} cheio={0} frac={0.2} cor="linear-gradient(170deg, #6A5BFF, #2B1E6B)">
            <div style={{fontSize: 110}}>🐶</div>
            <div style={{marginTop: 10, fontFamily: INTER, fontWeight: 800, fontSize: 28, color: '#fff'}}>outra conta</div>
          </Story>
        </div>
      )}
      {t >= M.diz0 - 0.05 && t < M.toque - 0.1 && <Carimbo t={t} de={M.diz0} cor={COR.vermelho} tamanho={44} rot={-4} style={centro(1260)}>❓ E O QUE VEM?</Carimbo>}
      <Toque t={t} de={M.toque - 0.3} toque={M.toque} x={820} y={900} />
      {t >= M.tchau - 0.05 && <Carimbo t={t} de={M.tchau - 0.05} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(1260)}>👋 TCHAU</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: o primeiro Story é o convite ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const e = mola(t, M.convite - 0.1, 12, 220);
  const fim = interpolate(t, [M.hoje, M.ver + 0.15], [0, 8], {...clamp});
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {e > 0.01 && (
        <Story e={e} left={330} top={540} cheio={Math.floor(fim)} frac={fim % 1} cor="linear-gradient(170deg, #FF5E9C, #FF9A5B)">
          <div style={{padding: '10px 18px', borderRadius: 14, background: 'rgba(0,0,0,.25)', fontFamily: MONT, fontWeight: 900, fontSize: 28, color: '#fff', opacity: t >= M.primeiro1 - 0.1 ? 1 : 0}}>🎟️ STORY 1</div>
          {t >= M.hoje - 0.1 && <div style={{marginTop: 20, fontFamily: MONT, fontWeight: 900, fontSize: 44, lineHeight: 1.15, color: '#fff'}}>Hoje tem<br />3 sabores<br />novos</div>}
          {t >= M.sabores - 0.1 && <div style={{marginTop: 14, fontSize: 60}}>🍓🍫🍋</div>}
          {t >= M.ver - 0.15 && <div style={{marginTop: 14, padding: '10px 20px', borderRadius: 99, background: '#fff', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: '#FF5E9C'}}>vem ver 👉</div>}
        </Story>
      )}
      {t >= M.convite - 0.05 && t < M.hoje - 0.1 && <Carimbo t={t} de={M.convite - 0.05} cor={COR.amarelo} tamanho={50} rot={-4} style={centro(1340)}>🎟️ COMEÇA PELO CONVITE</Carimbo>}
      {fim >= 7.9 && <Carimbo t={t} de={M.ver + 0.15} cor={COR.verde} tamanho={48} rot={-4} style={centro(1340)}>✓ VIU OS 8</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: estatísticas → saídas → junta a foto repetida ----------

const LINHAS = [
  {i: '🧁', s: 2},
  {i: '🎂', s: 3},
  {i: '🎂', s: 14},
  {i: '🍓', s: 4},
  {i: '📍', s: 2},
];

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const painel = mola(t, M.estatisticas - 0.1, 12, 220);
  const alerta = t >= M.saem - 0.1;
  const juntou = t >= M.junta - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!juntou ? (
        <div style={{position: 'absolute', left: 150, right: 150, top: 560, padding: 30, borderRadius: 34, ...caixa, opacity: painel, translate: `0px ${(1 - painel) * 60}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.ciano}}>📊 ESTATÍSTICAS DOS STORIES</div>
          <div style={{marginTop: 6, fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.cinza}}>Navegação · Saídas</div>
          <div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14}}>
            {LINHAS.map((l, k) => {
              const ruim = alerta && k === 2;
              return (
                <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '12px 18px', borderRadius: 18, background: ruim ? 'rgba(255,77,94,.22)' : 'rgba(255,255,255,.06)', border: ruim ? `3px solid ${COR.vermelho}` : '3px solid transparent', opacity: mola(t, M.estatisticas + k * 0.12, 12, 220)}}>
                  <div style={{width: 56, height: 80, borderRadius: 10, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>{l.i}</div>
                  <div style={{flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 30, color: COR.branco}}>Story {k + 1}</div>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: ruim ? COR.vermelho : COR.branco}}>🚪 {l.s}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center', gap: 30}}>
          {[0, 1].map((k) => {
            const e = mola(t, M.junta + k * 0.15, 12, 220);
            return (
              <div key={k} style={{width: 300, height: 520, borderRadius: 30, border: '6px solid #1b2340', background: 'linear-gradient(170deg, #FFB347, #FF6F61)', opacity: e, scale: String(0.8 + 0.2 * e), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: k === 0 ? 70 : 110, gap: 4, flexWrap: 'wrap', padding: 30, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
                {k === 0 ? <>🎂<br />🎂<br />🎂</> : '🎂'}
              </div>
            );
          })}
        </div>
      )}
      {alerta && !juntou && t < M.foto - 0.1 && <Carimbo t={t} de={M.saem - 0.05} cor={COR.vermelho} tamanho={46} rot={-4} style={centro(1330)}>🚪 AQUI ELES SAEM</Carimbo>}
      {t >= M.foto - 0.1 && !juntou && <Carimbo t={t} de={M.repetida - 0.1} cor={COR.amarelo} tamanho={46} rot={-4} style={centro(1330)}>📸 FOTO REPETIDA</Carimbo>}
      {juntou && <Carimbo t={t} de={M.junta} cor={COR.verde} tamanho={50} rot={-4} style={centro(1250)}>🧩 JUNTA NUMA SÓ</Carimbo>}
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
        {linha(a, COR.amarelo, '📱', 'FAZER STORY', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Story de convite: os 3 sabores novos de hoje. Amanhã, 9h.';
const LEGENDA_POST = 'Hoje tem sabor novo, vem ver 👉';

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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 amanhã, 9h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ amanhã, 9h' : 'Aprovar'}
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
      <NoOutro t={t} />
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
  {som: 'pop', em: M.mesmos - 0.05, volume: 0.45},
  {som: 'impacto', em: M.oito - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'ding', em: M.fim0, volume: 0.4},
  {som: 'impacto', em: M.outro0 - 0.1, volume: 0.45},
  // Porquê
  {som: 'pop', em: T.meio + 0.05, volume: 0.4},
  {som: 'pop', em: M.primeiro0 - 0.05, volume: 0.4},
  {som: 'impacto', em: M.diz0, volume: 0.4},
  {som: 'toque', em: M.toque, volume: 0.6},
  {som: 'impacto', em: M.tchau - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: M.desliza - 0.1, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'impacto', em: M.convite - 0.05, volume: 0.45},
  {som: 'pop', em: M.primeiro1 - 0.1, volume: 0.4},
  {som: 'tecla', em: M.hoje - 0.1, volume: 0.4},
  {som: 'pop', em: M.sabores - 0.1, volume: 0.4},
  {som: 'pop', em: M.ver - 0.15, volume: 0.45},
  {som: 'ding', em: M.ver + 0.15, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'whoosh_in', em: M.estatisticas - 0.3, volume: 0.4},
  {som: 'impacto', em: M.saem - 0.05, volume: 0.45},
  {som: 'pop', em: M.repetida - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.junta - 0.25, volume: 0.4},
  {som: 'ding', em: M.junta, volume: 0.5},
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

// Abre com os dois celulares (fora de cena); a Luísa entra em «Num» com punch-in.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
  {de: M.fim0 - 0.05, modo: 'cheia', escala: [1.2, 1.24], punch: true},
  // «No outro, sai no segundo»: boca acelerada no clipe → motion em tela cheia
  {de: M.no0 - 0.1, modo: 'fora'},
  {de: T.meio, modo: 'fora'},
  {de: T.b, modo: 'fora'},
  {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
  {de: B2, modo: 'fora'},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: ESTADOS,
  semLegenda: [
    // abertura: o carimbo "OS MESMOS 8 STORIES" já escreve a fala
    [0, A0 - 0.05],
    // gancho com a Luísa em tela cheia: o rótulo do topo resume a frase e a legenda cairia no queixo
    [A0 - 0.05, T.meio],
    // porquê: o celular e os carimbos ocupam a área da legenda
    [M.diz0 - 0.1, M.primeira - 0.15],
    // dicas: o Story, o painel e os carimbos ocupam a área da legenda; o que é dito está escrito
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'primeiro.': COR.amarelo, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
