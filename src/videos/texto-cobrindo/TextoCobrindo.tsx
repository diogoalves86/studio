import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, TRECHOS, PALAVRAS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 088 · Encheu a tela de texto? Seu Reels acabou de perder gente nova.
// Porquê: a Central de Ajuda do Instagram diz que ele mostra menos, pra quem não segue, o Reels coberto quase todo por texto.
// Dica 1: na tela, só a frase principal, numa faixa; o resto vai pra legenda. Dica 2: o produto aparecendo, texto num canto.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 087.

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const bolo = em('bolo', segunda);
const ponte = em('e', bolo);
const M = {
  encheu: em('encheu'),
  texto0: em('texto'),
  perder: em('perder'),
  gente: em('gente'),
  nova0: em('nova'),
  central: em('central'),
  menos: em('menos'),
  segue0: em('segue', T.meio),
  coberto: em('coberto'),
  quem: em('quem', em('coberto')),
  vendo: em('vendo'),
  recomendacao: em('recomendação'),
  cai: em('cai'),
  comum: em('comum'),
  bloco: em('bloco'),
  primeira,
  frase: em('frase'),
  faixa: em('faixa'),
  resto: em('resto'),
  segunda,
  produto: em('produto'),
  aparecendo: em('aparecendo'),
  canto: em('canto'),
  nunca: em('nunca'),
  bolo,
  ponte,
  fazer: em('escrever', ponte),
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

// ---------- Peças do 088 ----------

// Celular com um Reels de bolo; `cobertura` 0–1 enche a tela de texto; `faixa` mostra só a frase principal numa faixa.
const LINHAS = [
  'APRENDA AGORA 3 DICAS',
  'PARA O SEU BOLO NUNCA',
  'MAIS SOLAR NO FORNO:',
  '1. FORNO PRÉ-AQUECIDO',
  '2. NÃO ABRA A PORTA',
  '3. TESTE DO PALITO',
  'SALVE E COMPARTILHE',
  'ENCOMENDAS NO DIRECT',
];

const ReelsBolo: React.FC<{left?: number; top?: number; largura?: number; cobertura?: number; faixa?: {texto: string; pos: 'meio' | 'canto'; e: number}; apagado?: number}> = ({left = 290, top = 520, largura = 500, cobertura = 0, faixa, apagado = 0}) => {
  const altura = largura * 1.75;
  const n = Math.round(cobertura * LINHAS.length);
  return (
    <div style={{position: 'absolute', left, top, width: largura, height: altura, borderRadius: 44, border: '9px solid #1b2340', background: 'linear-gradient(170deg,#FFD3A5,#FF9A8B)', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.5)', filter: `grayscale(${apagado}) brightness(${1 - 0.4 * apagado})`}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: largura * 0.5}}>🎂</div>
      <div style={{position: 'absolute', left: 16, top: 16, padding: '6px 14px', borderRadius: 12, background: 'rgba(0,0,0,.45)', fontFamily: MONT, fontWeight: 900, fontSize: largura * 0.05, color: '#fff'}}>▶ REELS</div>
      {n > 0 && (
        <div style={{position: 'absolute', left: 14, right: 14, top: largura * 0.17, display: 'flex', flexDirection: 'column', gap: 6}}>
          {LINHAS.slice(0, n).map((l) => (
            <div key={l} style={{padding: '6px 10px', borderRadius: 8, background: 'rgba(255,255,255,.94)', fontFamily: MONT, fontWeight: 900, fontSize: largura * 0.052, color: '#111', textAlign: 'center', whiteSpace: 'nowrap'}}>{l}</div>
          ))}
        </div>
      )}
      {faixa && faixa.e > 0.01 && (
        <div
          style={{
            position: 'absolute', opacity: faixa.e, scale: String(interpolate(faixa.e, [0, 1], [1.4, 1])),
            ...(faixa.pos === 'meio' ? {left: 20, right: 20, top: altura * 0.42} : {left: 20, right: 20, top: altura * 0.1}),
            padding: '10px 14px', borderRadius: 12, background: COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: largura * 0.065, color: COR.marinho, textAlign: 'center',
          }}
        >
          {faixa.texto}
        </div>
      )}
    </div>
  );
};

// ---------- Abertura: a tela cheia de texto ----------

// Clipe A com boca artificial em «Seu» (1,66–1,85), «Reels acabou» (2,10–2,50) e «gente nova» (3,30–3,53):
// a Luísa só aparece no trecho natural («de perder», 2,52–3,27 s); o resto é motion em tela cheia.
const A0 = em('acabou') + 0.17;
const S0 = em('gente') - 0.02;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e = mola(t, 0.02, 12, 220);
  const cobertura = interpolate(t, [M.encheu, M.texto0 + 0.2], [0.1, 1], clamp);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{opacity: e, translate: `0px ${(1 - e) * 80}px`}}>
        <ReelsBolo cobertura={cobertura} />
      </div>
      {t >= M.texto0 - 0.1 && <Carimbo t={t} de={M.texto0 - 0.05} cor={COR.amarelo} tamanho={54} rot={-5} style={centro(330)}>📝 TEXTO DEMAIS</Carimbo>}
    </AbsoluteFill>
  );
};

// «gente nova»: motion em tela cheia (boca acelerada no clipe) até o porquê.
const MenosGente: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < S0 - 0.12 || t >= T.meio + 0.3) return null;
  const e = mola(t, S0 - 0.1, 12, 230);
  const sai = prog(t, T.meio - 0.05, 0.25);
  const cai = interpolate(t, [M.nova0, M.nova0 + 0.4], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #1A2236 0%, #070A12 75%)', opacity: Math.min(1, e * 2) * (1 - sai)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 26}}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{fontSize: 150, opacity: i < 1 ? 1 : 1 - 0.8 * cai, translate: `0px ${i < 1 ? 0 : 60 * cai}px`, filter: `grayscale(${i < 1 ? 0 : cai})`}}>{i < 1 ? '🙂' : '👤'}</div>
        ))}
      </div>
      <Carimbo t={t} de={M.gente - 0.05} cor={COR.vermelho} tamanho={56} rot={-5} style={centro(400)}>📉 MENOS GENTE NOVA</Carimbo>
    </AbsoluteFill>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['✍️ SÓ A FRASE PRINCIPAL', '🎂 PRODUTO APARECENDO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// Selo de fonte (autoridade): entra com «Central».
const SeloFonte: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.central - 0.1 || t >= M.quem - 0.1) return null;
  const e = mola(t, M.central - 0.05, 12, 220) * (1 - prog(t, M.quem - 0.3, 0.2));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 300, display: 'flex', justifyContent: 'center', opacity: e, translate: `0px ${(1 - e) * -40}px`, zIndex: 6}}>
      <div style={{padding: '14px 22px', borderRadius: 18, background: 'rgba(255,255,255,.96)', fontFamily: INTER, fontWeight: 700, fontSize: 28, color: COR.marinho, boxShadow: '0 10px 30px rgba(0,0,0,.35)', textAlign: 'center'}}>
        📰 <b>Fonte:</b> Central de Ajuda do Instagram · “Reels que aparecem menos”
      </div>
    </div>
  );
};

// ---------- O porquê ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const parte = t < M.quem - 0.1 ? 0 : t < M.comum - 0.1 ? 1 : 2;
  return (
    <AbsoluteFill style={st}>
      {parte === 0 && (
        <>
          <div style={{scale: '0.8', transformOrigin: '50% 30%'}}>
            <ReelsBolo top={560} cobertura={t >= M.coberto - 0.1 ? 1 : 0.6} />
          </div>
          {t >= M.menos - 0.1 && <Carimbo t={t} de={M.menos - 0.05} cor={COR.vermelho} tamanho={46} rot={-4} style={centro(1250)}>📉 MOSTRA MENOS</Carimbo>}
          {t >= M.segue0 - 0.1 && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1370, display: 'flex', justifyContent: 'center', opacity: mola(t, M.segue0 - 0.1, 12, 220)}}>
              <div style={{padding: '10px 20px', borderRadius: 16, ...caixa, fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.branco}}>👤 pra quem não te segue</div>
            </div>
          )}
        </>
      )}
      {parte === 1 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 560, display: 'flex', flexDirection: 'column', gap: 34}}>
          {[
            {de: M.quem, i: '👥', n: 'QUEM JÁ TE SEGUE', r: '✓ continua vendo', cor: COR.verde, rde: M.vendo},
            {de: M.recomendacao, i: '👤', n: 'GENTE NOVA', r: '📉 a recomendação cai', cor: COR.vermelho, rde: M.cai},
          ].map((l) => {
            const a = mola(t, l.de - 0.1, 12, 220);
            const b = mola(t, l.rde - 0.1, 12, 220);
            return a > 0.01 ? (
              <div key={l.n} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '28px 30px', borderRadius: 30, ...caixa, border: `4px solid ${l.cor}`, opacity: a, translate: `${(1 - a) * 100}px 0px`}}>
                <div style={{fontSize: 90}}>{l.i}</div>
                <div>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{l.n}</div>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 38, color: l.cor, opacity: b}}>{l.r}</div>
                </div>
              </div>
            ) : null;
          })}
        </div>
      )}
      {parte === 2 && (
        <>
          <div style={{scale: '0.8', transformOrigin: '50% 30%'}}>
            <ReelsBolo top={560} cobertura={interpolate(t, [M.bloco - 0.2, M.bloco + 0.4], [0, 1], clamp)} />
          </div>
          <Carimbo t={t} de={M.comum - 0.05} cor={COR.amarelo} tamanho={46} rot={-4} style={centro(1250)}>😬 MUITO COMUM</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: só a frase principal, numa faixa ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const limpa = t >= M.frase - 0.1;
  const faixa = mola(t, M.faixa - 0.1, 11, 220);
  const legenda = mola(t, M.resto - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <ReelsBolo left={70} top={560} largura={420} cobertura={limpa ? 0 : 1} faixa={{texto: '3 dicas pro bolo não solar', pos: 'canto', e: Math.max(faixa, limpa ? 0.6 : 0)}} />
      {t >= M.frase - 0.1 && t < M.resto - 0.1 && <Carimbo t={t} de={M.frase - 0.05} cor={COR.verde} tamanho={40} rot={-4} style={{left: 540, top: 700}}>✍️ SÓ A PRINCIPAL</Carimbo>}
      {t >= M.faixa - 0.1 && t < M.resto - 0.1 && <Carimbo t={t} de={M.faixa - 0.05} cor={COR.amarelo} tamanho={40} rot={3} style={{left: 560, top: 830}}>🟨 NUMA FAIXA</Carimbo>}
      {legenda > 0.01 && (
        <div style={{position: 'absolute', left: 530, right: 60, top: 640, padding: 24, borderRadius: 26, ...caixa, border: `4px solid ${COR.ciano}`, opacity: legenda, translate: `${(1 - legenda) * 80}px 0px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano}}>💬 LEGENDA DO POST</div>
          {['1. Forno pré-aquecido', '2. Não abra a porta', '3. Teste do palito'].map((l, i) => (
            <div key={l} style={{marginTop: 10, fontFamily: INTER, fontWeight: 600, fontSize: 26, color: COR.branco, opacity: mola(t, M.resto + 0.15 * i, 12, 220)}}>{l}</div>
          ))}
        </div>
      )}
      {legenda > 0.01 && <div style={{position: 'absolute', left: 470, top: 960, fontSize: 70, opacity: legenda, rotate: '-20deg'}}>➜</div>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: o produto aparecendo ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const card = mola(t, M.produto - 0.1, 12, 220);
  const canto = t >= M.canto - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{opacity: card}}>
        <ReelsBolo left={70} top={560} largura={420} faixa={{texto: 'bolo de pote 🍓', pos: 'meio', e: 1}} apagado={canto ? 0.6 : 0} />
        {canto && (
          <div style={{position: 'absolute', left: 70, top: 560, width: 420, height: 735, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 220, color: COR.vermelho, fontFamily: MONT, fontWeight: 900, opacity: mola(t, M.nunca - 0.05, 9, 260)}}>✕</div>
        )}
        {canto && <ReelsBolo left={590} top={560} largura={420} faixa={{texto: 'bolo de pote 🍓', pos: 'canto', e: mola(t, M.canto - 0.1, 11, 220)}} />}
      </div>
      {t >= M.produto - 0.1 && t < M.canto - 0.1 && <Carimbo t={t} de={M.aparecendo - 0.05} cor={COR.amarelo} tamanho={40} rot={-4} style={{left: 560, top: 820}}>🎂 TÁ ESCONDIDO?</Carimbo>}
      {canto && <Carimbo t={t} de={M.canto - 0.05} cor={COR.verde} tamanho={38} rot={4} style={{left: 640, top: 1330}}>✓ NUM CANTO</Carimbo>}
      {t >= M.nunca - 0.1 && <Carimbo t={t} de={M.nunca - 0.05} cor={COR.vermelho} tamanho={38} rot={-4} style={{left: 90, top: 1330}}>✕ EM CIMA DO BOLO</Carimbo>}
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
        {linha(a, COR.amarelo, '✍️', 'ESCREVER', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels do bolo de pote com uma frase só na tela. O resto vai na legenda. Sexta, 19h.';
const LEGENDA_POST = '3 dicas pro seu bolo não solar 🎂 salva pra lembrar';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🎂</div>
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
      <MenosGente t={t} />
      <Porque t={t} />
      <SeloFonte t={t} />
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
  {som: 'tecla', em: M.encheu, volume: 0.4},
  {som: 'tecla', em: M.encheu + 0.4, volume: 0.4},
  {som: 'impacto', em: M.texto0 - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'whoosh_in', em: S0 - 0.25, volume: 0.4},
  {som: 'impacto', em: M.gente - 0.05, volume: 0.5},
  // Porquê
  {som: 'pop', em: M.central - 0.05, volume: 0.45},
  {som: 'impacto', em: M.menos - 0.05, volume: 0.45},
  {som: 'pop', em: M.segue0 - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.quem - 0.3, volume: 0.4},
  {som: 'ding', em: M.vendo - 0.1, volume: 0.4},
  {som: 'pop', em: M.recomendacao - 0.1, volume: 0.4},
  {som: 'impacto', em: M.cai - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.comum - 0.3, volume: 0.4},
  {som: 'impacto', em: M.comum - 0.05, volume: 0.45},
  {som: 'tecla', em: M.bloco - 0.2, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'whoosh_out', em: M.frase - 0.2, volume: 0.4},
  {som: 'pop', em: M.faixa - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.resto - 0.2, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.produto - 0.1, volume: 0.4},
  {som: 'pop', em: M.aparecendo - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.canto - 0.2, volume: 0.4},
  {som: 'ding', em: M.canto, volume: 0.45},
  {som: 'impacto', em: M.nunca - 0.05, volume: 0.45},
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

// Abre com o Reels enchendo de texto (fora de cena); a Luísa só em «de perder»; «gente nova» vira motion.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.12, 1.2], punch: true},
  {de: S0, modo: 'fora'},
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
    // gancho: carimbo e rótulo escrevem a fala; com a Luísa em tela cheia a legenda cairia no queixo
    [0, T.meio],
    // cartões que já escrevem o que é dito / ocupam a área da legenda
    [M.menos - 0.1, M.quem - 0.1],
    [M.quem - 0.1, M.comum - 0.1],
    [M.frase - 0.1, M.segunda - 0.15],
    [M.produto - 0.1, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'cai.': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
