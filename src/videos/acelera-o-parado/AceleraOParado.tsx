import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, TRECHOS, PALAVRAS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 087 · Mesmo bolo, mesma receita. Um vídeo prende até o fim; o outro perde a pessoa no meio. Só mudou a velocidade.
// Porquê: todo processo tem uma parte em que nada muda (bater, crescer, assar); na tela fica tudo igual e parece travado.
// Dica 1: acelera essa parte (2× a 3×; 10 s viram 3). Dica 2: volta pra velocidade normal no momento bonito.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 086. Telas ilustrativas (sem dado).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const olhar = em('olhar');
const ponte = em('e', olhar);
const M = {
  mesmo: em('mesmo'),
  receita: em('receita'),
  um: em('um'),
  prende: em('prende'),
  fim: em('fim'),
  outro: em('outro'),
  perde: em('perde'),
  meio0: em('meio'),
  velocidade0: em('velocidade', T.a - 0.01),
  nada: em('nada', T.meio - 0.01),
  bater: em('bater'),
  crescer: em('crescer'),
  assar: em('assar'),
  tela: em('tela'),
  igual: em('igual'),
  travou: em('travou'),
  passa: em('passa'),
  primeira,
  acelera: em('acelera'),
  duas: em('duas'),
  tres1: em('três', primeira),
  dez: em('dez'),
  viram: em('viram'),
  tres2: em('três', em('viram')),
  segunda,
  volta: em('volta'),
  normal: em('normal'),
  bonito: em('bonito'),
  faca: em('faca'),
  calda: em('calda'),
  ali: em('ali'),
  olhar,
  ponte,
  fazer: em('editar', ponte),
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

// ---------- Peças comuns (iguais ao 086) ----------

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

const digitar = (t: number, de: number, ate: number, texto: string) => {
  const L = Array.from(texto);
  return L.slice(0, Math.round(interpolate(t, [de, ate], [0, L.length], clamp))).join('');
};
const Cursor: React.FC<{t: number}> = ({t}) => <span style={{opacity: Math.round(t * 4) % 2 ? 1 : 0}}>▍</span>;

const centro = (top: number): React.CSSProperties => ({left: 0, right: 0, top, display: 'flex', justifyContent: 'center'});

// ---------- Peças do 087 ----------

// Celular com um vídeo de processo: o emoji grande, o rótulo de velocidade e a barra de progresso.
const Celular: React.FC<{left: number; top: number; largura?: number; emoji: string; balanca?: number; progresso: number; corBarra?: string; selo?: string; seloCor?: string; apagado?: number}> = ({left, top, largura = 400, emoji, balanca = 0, progresso, corBarra = COR.ciano, selo, seloCor = COR.ciano, apagado = 0}) => {
  const altura = largura * 1.75;
  return (
    <div style={{position: 'absolute', left, top, width: largura, height: altura, borderRadius: 42, border: '8px solid #1b2340', background: 'linear-gradient(170deg,#FFB347,#FF6F9C)', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: largura * 0.48, rotate: `${balanca}deg`, filter: `grayscale(${apagado}) brightness(${1 - 0.45 * apagado})`}}>{emoji}</div>
      {selo && (
        <div style={{position: 'absolute', left: 18, top: 18, padding: '6px 14px', borderRadius: 12, background: 'rgba(0,0,0,.55)', border: `3px solid ${seloCor}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: seloCor}}>{selo}</div>
      )}
      <div style={{position: 'absolute', left: 18, right: 18, bottom: 22, height: 12, borderRadius: 6, background: 'rgba(255,255,255,.35)'}}>
        <div style={{width: `${progresso * 100}%`, height: '100%', borderRadius: 6, background: corBarra}} />
      </div>
    </div>
  );
};

// ---------- Abertura: dois vídeos do mesmo bolo ----------

// «Só» sai acelerado no clipe (6,37–6,56 s, até 2,9×): motion até ali; a Luísa entra em «mudou».
const A0 = em('mudou') + 0.02;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e1 = mola(t, M.mesmo - 0.05, 12, 220);
  const e2 = mola(t, M.mesmo + 0.15, 12, 220);
  // Vídeo 1 vai até o fim (a partir de «prende»); o 2 trava no meio e perde a pessoa em «meio».
  const p1 = t < M.um ? interpolate(t, [0, M.um], [0, 0.3], clamp) : interpolate(t, [M.um, M.fim + 0.3], [0.3, 1], clamp);
  const p2 = t < M.outro ? interpolate(t, [0, M.um], [0, 0.3], clamp) : interpolate(t, [M.outro, M.meio0], [0.3, 0.5], clamp);
  const perdeu = t >= M.meio0 - 0.05;
  const foco1 = t >= M.um - 0.1 && t < M.outro - 0.1;
  const foco2 = t >= M.outro - 0.1;
  const esc = (foco: boolean, outro: boolean) => (foco ? 1.06 : outro ? 0.94 : 1);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: e1, translate: `0px ${(1 - e1) * 80}px`, scale: String(esc(foco1, foco2)), transformOrigin: '30% 50%'}}>
        <Celular left={90} top={560} emoji="🎂" balanca={Math.sin(t * 3) * 4} progresso={p1} corBarra={COR.verde} selo="VÍDEO 1" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: e2 * (perdeu ? 0.85 : 1), translate: `0px ${(1 - e2) * 80}px`, scale: String(esc(foco2, foco1)), transformOrigin: '70% 50%'}}>
        <Celular left={590} top={560} emoji="🎂" progresso={p2} corBarra={COR.vermelho} selo="VÍDEO 2" seloCor={COR.amarelo} apagado={perdeu ? 1 : 0} />
      </div>
      <Carimbo t={t} de={M.mesmo} cor={COR.ciano} tamanho={46} rot={-3} style={centro(300)}>🎂 MESMO BOLO</Carimbo>
      {t >= M.receita - 0.1 && <Carimbo t={t} de={M.receita - 0.05} cor={COR.ciano} tamanho={40} rot={3} style={centro(410)}>📋 MESMA RECEITA</Carimbo>}
      {t >= M.fim - 0.1 && <Carimbo t={t} de={M.fim - 0.05} cor={COR.verde} tamanho={40} rot={-6} style={{left: 110, top: 1320}}>✓ ATÉ O FIM</Carimbo>}
      {perdeu && <Carimbo t={t} de={M.meio0 - 0.05} cor={COR.vermelho} tamanho={40} rot={6} style={{left: 610, top: 1320}}>👋 PASSOU</Carimbo>}
      {t >= M.perde - 0.1 && (
        <div style={{position: 'absolute', left: 700, top: interpolate(t, [M.perde, M.meio0 + 0.2], [1100, 760], clamp), fontSize: 110, opacity: 1 - prog(t, M.meio0 + 0.25, 0.2)}}>👆</div>
      )}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.velocidade0 - 0.1 || t >= T.meio) return null;
  const e = mola(t, M.velocidade0 - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>⏩ SÓ MUDOU A VELOCIDADE</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['⏩ ACELERA O PARADO', '▶️ NORMAL NO BONITO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: a parte em que nada muda ----------

const ETAPAS = [
  {i: '🥣', n: 'bater', k: 'bater' as const},
  {i: '⏳', n: 'crescer', k: 'crescer' as const},
  {i: '🔥', n: 'assar', k: 'assar' as const},
];

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const tela = t >= M.tela - 0.1;
  return (
    <AbsoluteFill style={st}>
      {!tela ? (
        <>
          <div style={{position: 'absolute', left: 90, right: 90, top: 470, padding: '26px 30px', borderRadius: 30, ...caixa, opacity: mola(t, T.meio + 0.05, 12, 220), textAlign: 'center'}}>
            {t < M.nada - 0.1 ? (
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>🎬 TODO PROCESSO…</div>
            ) : (
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.amarelo, scale: String(interpolate(mola(t, M.nada - 0.1, 10, 240), [0, 1], [1.3, 1]))}}>😐 …TEM UMA PARTE EM QUE NADA MUDA</div>
            )}
          </div>
          <div style={{position: 'absolute', left: 70, right: 70, top: 640, display: 'flex', justifyContent: 'center', gap: 22}}>
            {ETAPAS.map((c) => {
              const k = mola(t, M[c.k] - 0.08, 12, 230);
              return k > 0.01 ? (
                <div key={c.n} style={{width: 280, padding: '30px 10px', borderRadius: 30, ...caixa, opacity: k, scale: String(interpolate(k, [0, 1], [1.4, 1])), textAlign: 'center'}}>
                  <div style={{fontSize: 110}}>{c.i}</div>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{c.n}</div>
                  <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.cinza, marginTop: 6}}>⏱ minutos</div>
                </div>
              ) : null;
            })}
          </div>
        </>
      ) : (
        <>
          {/* Fita de quadros: todos iguais. */}
          <div style={{position: 'absolute', left: 60, right: 60, top: 520, padding: 22, borderRadius: 30, ...caixa, display: 'flex', gap: 14, opacity: mola(t, M.tela - 0.1, 12, 220)}}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} style={{flex: 1, height: 230, borderRadius: 16, background: 'linear-gradient(170deg,#FFB347,#FF6F9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 90, opacity: mola(t, M.tela + i * 0.12, 12, 230)}}>🥣</div>
            ))}
          </div>
          {t >= M.igual - 0.1 && t < M.travou - 0.1 && <Carimbo t={t} de={M.igual - 0.05} cor={COR.amarelo} tamanho={52} rot={-4} style={centro(820)}>🟰 TUDO IGUAL</Carimbo>}
          {t >= M.travou - 0.1 && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center', opacity: mola(t, M.travou - 0.1, 12, 220)}}>
              <div style={{width: 120, height: 120, borderRadius: 99, border: '14px solid rgba(255,255,255,.2)', borderTopColor: COR.branco, rotate: `${t * 400}deg`}} />
            </div>
          )}
          {t >= M.travou - 0.05 && <Carimbo t={t} de={M.travou} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(990)}>⏸️ TRAVOU?</Carimbo>}
          {t >= M.passa - 0.1 && (
            <div style={{position: 'absolute', left: 470, top: interpolate(t, [M.passa - 0.1, M.passa + 0.4], [1250, 900], clamp), fontSize: 120, opacity: 1 - prog(t, M.passa + 0.45, 0.2)}}>👆</div>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: acelera essa parte ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const vel = t < M.duas - 0.05 ? 1 : t < M.tres1 - 0.05 ? 2 : 3;
  const card = mola(t, M.acelera - 0.1, 12, 220);
  const encolhe = interpolate(t, [M.viram - 0.05, M.viram + 0.5], [1, 0.3], {...clamp});
  const seg = Math.round(interpolate(t, [M.viram - 0.05, M.tres2 + 0.2], [10, 3], clamp));
  const giro = t * (vel === 1 ? 40 : vel === 2 ? 160 : 420);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 110, right: 110, top: 560, padding: '30px 36px', borderRadius: 34, ...caixa, opacity: card, display: 'flex', alignItems: 'center', gap: 30}}>
        <div style={{fontSize: 120, rotate: `${giro}deg`}}>🥣</div>
        <div style={{flex: 1}}>
          <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.cinza}}>VELOCIDADE</div>
          <div style={{display: 'flex', gap: 14, marginTop: 10}}>
            {[1, 2, 3].map((v) => (
              <div key={v} style={{padding: '12px 22px', borderRadius: 18, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: v === vel ? COR.marinho : COR.cinza, background: v === vel ? (v === 1 ? COR.branco : COR.amarelo) : 'rgba(255,255,255,.08)', scale: v === vel ? '1.08' : '1'}}>{v}×</div>
            ))}
          </div>
        </div>
      </div>
      {t >= M.acelera - 0.05 && t < M.dez - 0.1 && <Carimbo t={t} de={M.acelera} cor={COR.amarelo} tamanho={52} rot={-4} style={centro(860)}>⏩ ACELERA</Carimbo>}
      {t >= M.dez - 0.1 && (
        <div style={{position: 'absolute', left: 110, right: 110, top: 860, padding: '28px 36px', borderRadius: 34, ...caixa, opacity: mola(t, M.dez - 0.1, 12, 220)}}>
          <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.cinza}}>🥣 MASSA BATENDO</div>
          <div style={{marginTop: 16, height: 56, borderRadius: 18, background: 'rgba(255,255,255,.08)'}}>
            <div style={{width: `${encolhe * 100}%`, height: '100%', borderRadius: 18, background: t >= M.viram ? COR.verde : COR.vermelho, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 18, fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.marinho}}>{seg}s</div>
          </div>
        </div>
      )}
      {t >= M.tres2 - 0.05 && <Carimbo t={t} de={M.tres2} cor={COR.verde} tamanho={48} rot={-4} style={centro(1110)}>10s ➜ 3s ✓</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: normal no momento bonito ----------

const TRECHOS_VIDEO = [
  {n: '🥣', v: '3×', w: 1},
  {n: '🔥', v: '3×', w: 1},
  {n: '🔪', v: '1×', w: 2.2},
  {n: '🍯', v: '1×', w: 2.2},
];

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const linha = mola(t, M.volta - 0.1, 12, 220);
  const bonito = t >= M.normal - 0.1;
  const momentos = [
    {de: M.faca, i: '🔪', n: 'a faca cortando'},
    {de: M.calda, i: '🍯', n: 'a calda escorrendo'},
  ];
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 70, right: 70, top: 560, padding: '26px 26px', borderRadius: 34, ...caixa, opacity: linha}}>
        <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.cinza}}>🎬 SEU VÍDEO</div>
        <div style={{display: 'flex', gap: 10, marginTop: 14}}>
          {TRECHOS_VIDEO.map((s, i) => {
            const lindo = s.v === '1×';
            const on = lindo && bonito;
            return (
              <div key={i} style={{flex: s.w, height: 130, borderRadius: 16, background: on ? COR.verde : 'rgba(255,209,94,.25)', border: `3px solid ${on ? COR.verde : COR.amarelo}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', scale: on ? String(1 + 0.06 * mola(t, M.normal - 0.05, 9, 260)) : '1'}}>
                <div style={{fontSize: 54}}>{s.n === '🔪' && t < M.faca - 0.05 ? '✨' : s.n === '🍯' && t < M.calda - 0.05 ? '✨' : s.n}</div>
                <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: on ? COR.marinho : COR.amarelo}}>{lindo && !bonito ? '3×' : s.v}</div>
              </div>
            );
          })}
        </div>
      </div>
      {bonito && t < M.faca - 0.1 && <Carimbo t={t} de={M.normal - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(820)}>▶️ 1× NO MOMENTO BONITO</Carimbo>}
      {t >= M.faca - 0.1 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 820, display: 'flex', gap: 24}}>
          {momentos.map((m) => {
            const k = mola(t, m.de - 0.1, 12, 220);
            return (
              <div key={m.n} style={{flex: 1, padding: 24, borderRadius: 28, ...caixa, border: `4px solid ${COR.verde}`, opacity: k, translate: `0px ${(1 - k) * 60}px`, textAlign: 'center'}}>
                <div style={{fontSize: 100}}>{m.i}</div>
                <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco}}>{m.n}</div>
              </div>
            );
          })}
        </div>
      )}
      {t >= M.olhar - 0.1 && <Carimbo t={t} de={M.olhar - 0.05} cor={COR.verde} tamanho={48} rot={-4} style={centro(1130)}>👀 PAROU PRA OLHAR ✓</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Ponte (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.fazer - 0.25, M.digo1 - 0.15);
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
        {linha(a, COR.amarelo, '✂️', 'EDITAR', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels do bolo de cenoura: massa acelerada e a calda em destaque. Sexta, 19h.';
const LEGENDA_POST = 'Olha essa calda escorrendo 🤤 encomendas abertas';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🍯</div>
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
  {som: 'whoosh_in', em: 0.02, volume: 0.35},
  {som: 'pop', em: M.mesmo, volume: 0.45},
  {som: 'pop', em: M.receita - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.um - 0.25, volume: 0.35},
  {som: 'ding', em: M.fim - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.outro - 0.25, volume: 0.35},
  {som: 'impacto', em: M.meio0 - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.velocidade0 - 0.05, volume: 0.45},
  // Porquê
  {som: 'pop', em: M.nada - 0.1, volume: 0.4},
  {som: 'pop', em: M.bater - 0.08, volume: 0.35},
  {som: 'pop', em: M.crescer - 0.08, volume: 0.35},
  {som: 'pop', em: M.assar - 0.08, volume: 0.35},
  {som: 'whoosh_in', em: M.tela - 0.3, volume: 0.4},
  {som: 'impacto', em: M.igual - 0.05, volume: 0.45},
  {som: 'impacto', em: M.travou, volume: 0.45},
  {som: 'whoosh_out', em: M.passa - 0.1, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'impacto', em: M.acelera, volume: 0.45},
  {som: 'pop', em: M.duas - 0.05, volume: 0.4},
  {som: 'pop', em: M.tres1 - 0.05, volume: 0.4},
  {som: 'pop', em: M.dez - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.viram - 0.2, volume: 0.4},
  {som: 'ding', em: M.tres2, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.volta - 0.1, volume: 0.4},
  {som: 'impacto', em: M.normal - 0.05, volume: 0.45},
  {som: 'pop', em: M.faca - 0.1, volume: 0.4},
  {som: 'pop', em: M.calda - 0.1, volume: 0.4},
  {som: 'ding', em: M.olhar - 0.05, volume: 0.45},
  // Ponte
  {som: 'swoosh', em: M.fazer - 0.4, volume: 0.4},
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

// Abre com os dois vídeos do mesmo bolo (fora de cena); a Luísa entra em «mudou» com punch-in.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.12, 1.2], punch: true},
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
    // gancho: carimbos e o rótulo escrevem a fala; com a Luísa em tela cheia a legenda cairia no queixo
    [0, T.meio],
    // cartões que já escrevem o que é dito
    [M.tela - 0.1, M.primeira - 0.15],
    [M.dez - 0.1, M.segunda - 0.15],
    [M.faca - 0.1, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'passa.': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
