import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, TRECHOS, PALAVRAS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 089 · Você só posta o produto, e ninguém sabe quem faz, né?
// Porquê: é isso que deixa a loja igual a todas as outras; bolo bonito tem em todo perfil, mas você só tem no seu.
// Dica 1: aparece uma vez por semana (rosto e nome). Dica 2: conta por que você começou, em três frases.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 087. Exemplos ilustrativos (Ana).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const encomendar = em('encomendar');
const ponte = em('e', encomendar);
const M = {
  produto0: em('produto'),
  quem0: em('quem'),
  ne0: em('né'),
  igual: em('igual'),
  outras: em('outras'),
  bolo0: em('bolo', T.meio),
  bonito: em('bonito'),
  voce1: em('você', em('bonito')),
  seu1: em('seu', em('bonito')),
  primeira,
  aparece: em('aparece'),
  semana: em('semana'),
  rosto: em('rosto'),
  nome: em('nome'),
  eu: em('eu', em('tipo')),
  daqui: em('daqui'),
  segunda,
  conta: em('conta'),
  tres: em('três'),
  comecei: em('comecei'),
  aniversario: em('aniversário'),
  maes: em('mães'),
  encomendar,
  ponte,
  fazer: em('aparecer', ponte),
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

// ---------- Peças do 089 ----------

const PRODUTOS = ['🎂', '🧁', '🍰', '🍪', '🥧', '🍩', '🎂', '🧁', '🍰'];

// Grade de perfil (3×3) só com produto; `rosto` troca um quadrado pela dona.
const Grade3: React.FC<{left: number; top: number; largura: number; nome: string; e?: number; rosto?: number; apagado?: number; borda?: string}> = ({left, top, largura, nome, e = 1, rosto = 0, apagado = 0, borda = 'rgba(255,255,255,.15)'}) => {
  const q = (largura - 28 - 8 - 12 - 2) / 3;
  return (
    <div style={{position: 'absolute', left, top, width: largura, padding: 14, borderRadius: 26, background: 'rgba(8,16,44,.95)', border: `4px solid ${borda}`, opacity: e * (1 - 0.6 * apagado), translate: `0px ${(1 - e) * 60}px`, filter: `grayscale(${apagado})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10}}>
        <div style={{width: 44, height: 44, borderRadius: 99, background: rosto > 0.5 ? 'linear-gradient(135deg,#FFB347,#FF6F9C)' : 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28}}>{rosto > 0.5 ? '👩🏾' : '🏪'}</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 24, color: COR.branco, whiteSpace: 'nowrap'}}>{nome}</div>
      </div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 6}}>
        {PRODUTOS.map((p, i) => (
          <div key={i} style={{width: q, height: q, borderRadius: 8, background: i === 4 && rosto > 0 ? `rgba(255,179,71,${0.3 + 0.7 * rosto})` : 'rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: q * 0.55}}>{i === 4 && rosto > 0.5 ? '👩🏾‍🍳' : p}</div>
        ))}
      </div>
    </div>
  );
};

// ---------- Abertura: só produto ----------

// O clipe costuma congelar no começo: motion até «e»; a Luísa entra em «e ninguém sabe quem faz, né?» (sem momentos artificiais).
const LUISA = em('e');

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= LUISA + 0.3) return null;
  const sai = prog(t, LUISA - 0.05, 0.25);
  const e = mola(t, 0.02, 12, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Grade3 left={190} top={520} largura={700} nome="doces.da.ana" e={e} />
      {t >= M.produto0 - 0.1 && <Carimbo t={t} de={M.produto0 - 0.05} cor={COR.amarelo} tamanho={52} rot={-5} style={centro(330)}>📦 SÓ PRODUTO</Carimbo>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.quem0 - 0.1 || t >= T.meio) return null;
  const e = mola(t, M.quem0 - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  const ne = t >= M.ne0 - 0.08;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: ne ? COR.ciano : COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>{ne ? '🤔 É O SEU CASO?' : '🤷 QUEM FAZ?'}</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🙋🏾‍♀️ APARECE 1× POR SEMANA', '📖 POR QUE COMEÇOU'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: todo perfil igual ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const voce = t >= M.voce1 - 0.1;
  const lojas = [
    {n: 'loja 1', de: T.meio + 0.05},
    {n: 'loja 2', de: M.igual - 0.1},
    {n: 'loja 3', de: M.outras - 0.1},
  ];
  return (
    <AbsoluteFill style={st}>
      {lojas.map((l, i) => {
        const e = mola(t, l.de, 12, 220);
        const minha = i === 1;
        const k = voce && minha ? mola(t, M.voce1 - 0.1, 10, 230) : 0;
        return (
          <div key={l.n} style={{position: 'absolute', inset: 0, scale: String(1 + 0.12 * k), transformOrigin: '50% 40%'}}>
            <Grade3 left={40 + i * 340} top={minha ? 560 : 600} largura={320} nome={minha && voce ? 'a sua loja' : l.n} e={e} rosto={minha ? k : 0} apagado={voce && !minha ? 1 : 0} borda={minha && voce ? COR.verde : 'rgba(255,255,255,.15)'} />
          </div>
        );
      })}
      {t >= M.igual - 0.05 && t < M.bolo0 - 0.1 && <Carimbo t={t} de={M.igual} cor={COR.amarelo} tamanho={52} rot={-4} style={centro(1040)}>🟰 TUDO IGUAL</Carimbo>}
      {t >= M.bolo0 - 0.1 && t < M.voce1 - 0.1 && <Carimbo t={t} de={M.bonito - 0.05} cor={COR.ciano} tamanho={46} rot={-4} style={centro(1040)}>🎂 BOLO BONITO: TODO MUNDO TEM</Carimbo>}
      {voce && <Carimbo t={t} de={M.seu1 - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(1080)}>👩🏾 VOCÊ: SÓ NO SEU ✓</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: aparece uma vez por semana ----------

const FALA_ANA = 'Eu sou a Ana, e sou eu que faço cada bolo daqui.';
const DIAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const semana = mola(t, M.aparece - 0.1, 12, 220);
  const marca = mola(t, M.semana - 0.05, 9, 260);
  const fala = t >= M.eu - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!fala ? (
        <>
          <div style={{position: 'absolute', left: 90, right: 90, top: 560, padding: '26px 24px', borderRadius: 30, ...caixa, opacity: semana}}>
            <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.cinza}}>📅 SUA SEMANA DE POSTS</div>
            <div style={{display: 'flex', gap: 10, marginTop: 14}}>
              {DIAS.map((d, i) => {
                const on = i === 2 && marca > 0.01;
                return (
                  <div key={i} style={{flex: 1, height: 130, borderRadius: 16, background: on ? COR.verde : 'rgba(255,255,255,.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', scale: on ? String(0.9 + 0.15 * marca) : '1'}}>
                    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 26, color: on ? COR.marinho : COR.cinza}}>{d}</div>
                    <div style={{fontSize: 52}}>{on ? '👩🏾' : PRODUTOS[i]}</div>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', justifyContent: 'center', gap: 22}}>
            {[{de: M.rosto, n: '🙂 seu rosto'}, {de: M.nome, n: '🏷️ seu nome'}].map((c) => {
              const k = mola(t, c.de - 0.08, 12, 230);
              return k > 0.01 ? <div key={c.n} style={{padding: '18px 28px', borderRadius: 24, ...caixa, border: `4px solid ${COR.verde}`, opacity: k, scale: String(interpolate(k, [0, 1], [1.4, 1])), fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{c.n}</div> : null;
            })}
          </div>
        </>
      ) : (
        <div style={{position: 'absolute', left: 80, right: 80, top: 560, display: 'flex', gap: 22, alignItems: 'flex-start', opacity: mola(t, M.eu - 0.1, 12, 220)}}>
          <div style={{width: 160, height: 160, borderRadius: 99, background: 'linear-gradient(135deg,#FFB347,#FF6F9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100, flexShrink: 0, border: '5px solid #fff'}}>👩🏾‍🍳</div>
          <div style={{flex: 1, padding: '26px 30px', borderRadius: '30px 30px 30px 6px', background: '#fff', fontFamily: MONT, fontWeight: 800, fontSize: 44, lineHeight: 1.2, color: COR.marinho, minHeight: 200}}>
            “{digitar(t, M.eu - 0.05, M.daqui + 0.2, FALA_ANA)}{t < M.daqui + 0.2 && <Cursor t={t} />}{t >= M.daqui + 0.2 && '”'}
          </div>
        </div>
      )}
      {fala && t >= M.daqui && <Carimbo t={t} de={M.daqui + 0.1} cor={COR.verde} tamanho={44} rot={-4} style={centro(900)}>✓ ROSTO + NOME</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: conta por que começou ----------

const FRASES = [
  {i: '🎂', n: 'bolo pro aniversário da filha', k: 'aniversario' as const},
  {i: '👩', n: 'as mães da escola', k: 'maes' as const},
  {i: '📦', n: 'começaram a encomendar', k: 'encomendar' as const},
];

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const card = mola(t, M.conta - 0.1, 12, 220);
  const tres = t >= M.tres - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 560, padding: '26px 30px', borderRadius: 30, ...caixa, border: `4px solid ${COR.ciano}`, opacity: card}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.ciano}}>📖 POR QUE VOCÊ COMEÇOU?</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18}}>
          {FRASES.map((f, i) => {
            const vazio = tres && t < M[f.k] - 0.1;
            const k = mola(t, M[f.k] - 0.1, 12, 220);
            if (!tres) return null;
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px', borderRadius: 18, background: vazio ? 'rgba(255,255,255,.06)' : 'rgba(46,229,157,.14)', border: `3px solid ${vazio ? 'rgba(255,255,255,.15)' : COR.verde}`}}>
                <div style={{width: 48, height: 48, borderRadius: 99, background: vazio ? 'rgba(255,255,255,.12)' : COR.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.marinho}}>{i + 1}</div>
                {vazio ? <div style={{flex: 1, height: 22, borderRadius: 11, background: 'rgba(255,255,255,.12)'}} /> : <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 34, color: COR.branco, opacity: k}}>{f.i} {f.n}</div>}
              </div>
            );
          })}
        </div>
      </div>
      {tres && t < M.comecei - 0.1 && <Carimbo t={t} de={M.tres - 0.05} cor={COR.amarelo} tamanho={46} rot={-4} style={centro(1040)}>3 FRASES BASTAM</Carimbo>}
      {t >= M.encomendar && <Carimbo t={t} de={M.encomendar + 0.1} cor={COR.verde} tamanho={44} rot={-4} style={centro(1040)}>📖 3 FRASES ✓</Carimbo>}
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
        {linha(a, COR.amarelo, '🙋🏾‍♀️', 'APARECER', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post “quem faz”: você com o avental, contando por que começou. Sexta, 19h.';
const LEGENDA_POST = 'Prazer, eu sou a Ana 👩🏾‍🍳 e cada bolo daqui passa pela minha mão';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>👩🏾‍🍳</div>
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
  {som: 'pop', em: 0.1, volume: 0.4},
  {som: 'impacto', em: M.produto0 - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: LUISA - 0.3, volume: 0.45},
  {som: 'pop', em: M.quem0 - 0.05, volume: 0.45},
  // Porquê
  {som: 'pop', em: T.meio + 0.05, volume: 0.4},
  {som: 'pop', em: M.igual - 0.1, volume: 0.4},
  {som: 'impacto', em: M.igual, volume: 0.45},
  {som: 'pop', em: M.outras - 0.1, volume: 0.4},
  {som: 'pop', em: M.bonito - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.voce1 - 0.3, volume: 0.4},
  {som: 'ding', em: M.seu1 - 0.05, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.aparece - 0.1, volume: 0.4},
  {som: 'impacto', em: M.semana - 0.05, volume: 0.45},
  {som: 'pop', em: M.rosto - 0.08, volume: 0.4},
  {som: 'pop', em: M.nome - 0.08, volume: 0.4},
  {som: 'whoosh_in', em: M.eu - 0.3, volume: 0.4},
  {som: 'tecla', em: M.eu, volume: 0.35},
  {som: 'ding', em: M.daqui + 0.1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.conta - 0.1, volume: 0.4},
  {som: 'impacto', em: M.tres - 0.05, volume: 0.45},
  {som: 'pop', em: M.aniversario - 0.1, volume: 0.4},
  {som: 'pop', em: M.maes - 0.1, volume: 0.4},
  {som: 'pop', em: M.encomendar - 0.1, volume: 0.4},
  {som: 'ding', em: M.encomendar + 0.1, volume: 0.45},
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

// Abre com a grade só de produto (fora de cena); a Luísa entra em «e ninguém…» e ganha punch-in em «né?».
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: LUISA, modo: 'cheia', escala: [1.06, 1.12], punch: true},
  {de: M.ne0 - 0.08, modo: 'cheia', escala: [1.2, 1.24], punch: true},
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
    // gancho: carimbo e rótulos escrevem a fala; com a Luísa em tela cheia a legenda cairia no queixo
    [0, T.meio],
    // cartões que já escrevem o que é dito / ocupam a área da legenda
    [M.igual - 0.1, M.primeira - 0.15],
    [M.eu - 0.1, M.segunda - 0.15],
    [M.aniversario - 0.1, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
