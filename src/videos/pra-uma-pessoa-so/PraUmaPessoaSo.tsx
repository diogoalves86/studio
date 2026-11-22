import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 085 · "Oi, pessoal!" Essa frase faz cada cliente achar que não é com ele.
// Porquê: no celular cada pessoa lê sozinha, uma de cada vez; legenda pra todo mundo soa como aviso de mural, e ela passa.
// Dica 1: troca "vocês" por "você" ("Você que ama chocolate, esse é pra você").
// Dica 2: pensa numa cliente de verdade (a Marta, que compra todo mês) e escreve só pra ela; se não mandaria assim pra ela, reescreve.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 084. Posts e conversa recriados (ilustrativos).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const reescreve = em('reescreve');
const ponte = em('e', reescreve);
const M = {
  pessoal0: em('pessoal'),
  nao0: em('não', T.a),
  ele0: em('ele', T.a),
  celular: em('celular'),
  sozinha: em('sozinha'),
  vez: em('vez'),
  legenda0: em('legenda', T.meio),
  todo: em('todo', T.meio),
  mural: em('mural'),
  passa: em('passa'),
  primeira,
  troca: em('troca'),
  voce1: em('você', em('vocês')),
  pessoal1: em('pessoal', primeira),
  escreve1: em('escreve', primeira),
  segunda,
  cliente1: em('cliente', segunda),
  marta: em('marta'),
  mes: em('mês'),
  so1: em('só', em('mês')),
  mandaria: em('mandaria'),
  marta2: em('marta', em('mandaria')),
  reescreve,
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

// ---------- Peças do 085 (post e legenda recriados; ilustrativos) ----------

// Post do Instagram com a legenda embaixo.
const Post: React.FC<{e: number; top?: number; legenda: React.ReactNode; cor?: string; borda?: string}> = ({e, top = 470, legenda, cor = 'linear-gradient(160deg, #6B3A1F, #2A140A)', borda}) => (
  <div style={{position: 'absolute', left: 150, right: 150, top, borderRadius: 34, background: '#fff', overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)', border: borda ? `6px solid ${borda}` : 'none'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 22px'}}>
      <div style={{width: 54, height: 54, borderRadius: 99, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>🧁</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: '#111'}}>doces.da.ana</div>
    </div>
    <div style={{height: 380, background: cor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 170}}>🍫</div>
    <div style={{padding: '22px 26px 28px', fontFamily: INTER, fontWeight: 600, fontSize: 32, lineHeight: 1.35, color: '#111', minHeight: 110}}>
      <b>doces.da.ana</b> {legenda}
    </div>
  </div>
);

// ---------- Abertura: "Oi, pessoal!" ----------

const A0 = em('essa'); // a Luísa entra em «Essa frase…» (ajustado depois da sincronia)

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e = mola(t, 0.02, 12, 220);
  const povo = mola(t, M.pessoal0 - 0.05, 10, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Post e={e} top={520} legenda={<>{digitar(t, 0.02, M.pessoal0 + 0.3, 'Oi, pessoal! 👋 Chegou bolo novo pra vocês…')}<Cursor t={t} /></>} />
      {povo > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 6, fontSize: 64, opacity: povo, scale: String(0.7 + 0.3 * povo)}}>
          {'👥👥👥👥👥'.split('👥').slice(1).map((_, i) => <span key={i} style={{opacity: 0.5 + 0.1 * i}}>👥</span>)}
        </div>
      )}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.2, 0.15));
  const virou = t >= M.nao0 - 0.05;
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: virou ? COR.vermelho : COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: virou ? COR.branco : COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {virou ? '🤷 “NÃO É COMIGO”' : '📢 “OI, PESSOAL!”'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['👉 “VOCÊ”, NÃO “VOCÊS”', '👩 ESCREVE PRA 1 CLIENTE'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: cada um lê sozinho; legenda pra todo mundo = aviso de mural ----------

const Celularzinho: React.FC<{e: number; x: number; aceso: boolean}> = ({e, x, aceso}) => (
  <div style={{position: 'absolute', left: x, top: 560, width: 230, height: 420, borderRadius: 34, border: '7px solid #1b2340', background: aceso ? 'linear-gradient(170deg,#2F7BFF,#1FB5E8)' : '#101a3a', opacity: e, translate: `0px ${(1 - e) * 60}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: aceso ? '0 0 50px rgba(62,198,255,.5)' : 'none'}}>
    <div style={{fontSize: 90}}>👤</div>
    <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 24, color: '#fff', opacity: aceso ? 1 : 0.5}}>lendo sozinho</div>
  </div>
);

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const mural = t >= M.legenda0 - 0.1;
  const passa = interpolate(t, [M.passa - 0.05, M.passa + 0.4], [0, 1], {...clamp});
  const vez = Math.floor(interpolate(t, [M.sozinha, M.vez + 0.3], [0, 3], {...clamp}));
  return (
    <AbsoluteFill style={st}>
      {!mural ? (
        <>
          {[0, 1, 2].map((k) => <Celularzinho key={k} e={mola(t, T.meio + 0.05 + k * 0.12, 12, 220)} x={95 + k * 305} aceso={k === Math.min(vez, 2) && t >= M.sozinha - 0.1} />)}
          {t >= M.vez - 0.1 && <Etiqueta t={t} de={M.vez - 0.05} cor={COR.ciano} tamanho={40} style={centro(1080)}>👤 UMA PESSOA DE CADA VEZ</Etiqueta>}
        </>
      ) : (
        <div style={{translate: `0px ${-1400 * passa}px`}}>
          <div style={{position: 'absolute', left: 140, right: 140, top: 520, padding: '40px 36px', background: '#FFF6C9', borderRadius: 10, rotate: '-2deg', boxShadow: '0 30px 80px rgba(0,0,0,.5)', opacity: mola(t, M.legenda0 - 0.1, 12, 220)}}>
            <div style={{position: 'absolute', top: -30, left: '50%', marginLeft: -24, fontSize: 56}}>📌</div>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: '#7A5B00', letterSpacing: 4, textAlign: 'center'}}>AVISO</div>
            <div style={{marginTop: 18, fontFamily: INTER, fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: '#3A2A00', textAlign: 'center'}}>Pessoal, chegou bolo novo pra vocês!</div>
          </div>
        </div>
      )}
      {mural && t >= M.todo - 0.1 && t < M.passa - 0.05 && <Carimbo t={t} de={M.mural - 0.05} cor={COR.amarelo} tamanho={52} rot={-4} style={centro(1130)}>📌 AVISO DE MURAL</Carimbo>}
      {t >= M.passa - 0.05 && <Carimbo t={t} de={M.passa} cor={COR.vermelho} tamanho={62} rot={-6} style={centro(820)}>👋 PASSOU</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: "vocês" → "você" ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const troca = mola(t, M.troca - 0.1, 12, 220);
  const risco = interpolate(t, [M.voce1 - 0.1, M.voce1 + 0.2], [0, 1], {...clamp});
  const exemplo = t >= M.pessoal1 - 0.15;
  const ruim = mola(t, M.pessoal1 - 0.1, 12, 220);
  const bom = mola(t, M.escreve1 - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!exemplo && troca > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 680, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, opacity: troca}}>
          <div style={{position: 'relative', fontFamily: MONT, fontWeight: 900, fontSize: 110, color: COR.cinza}}>
            vocês
            <div style={{position: 'absolute', left: -10, top: '52%', height: 14, width: `${risco * 110}%`, background: COR.vermelho, borderRadius: 7}} />
          </div>
          <div style={{fontSize: 80, opacity: risco}}>👉</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 120, color: COR.verde, opacity: risco, scale: String(0.6 + 0.4 * risco), textShadow: '0 0 40px rgba(46,229,157,.5)'}}>você</div>
        </div>
      )}
      {exemplo && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 560, display: 'flex', flexDirection: 'column', gap: 34}}>
          <div style={{padding: 30, borderRadius: 30, ...caixa, border: `4px solid ${COR.vermelho}`, opacity: ruim * (bom > 0.5 ? 0.55 : 1), translate: `${(1 - ruim) * -120}px 0px`}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.vermelho, letterSpacing: 2}}>✕ PRA TODO MUNDO</div>
            <div style={{marginTop: 10, fontFamily: INTER, fontWeight: 700, fontSize: 40, color: COR.branco}}>“Pessoal, chegou bolo novo.”</div>
          </div>
          {bom > 0.01 && (
            <div style={{padding: 30, borderRadius: 30, ...caixa, border: `4px solid ${COR.verde}`, opacity: bom, translate: `${(1 - bom) * 120}px 0px`, boxShadow: '0 0 40px rgba(46,229,157,.3)'}}>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 28, color: COR.verde, letterSpacing: 2}}>✓ PRA UMA PESSOA</div>
              <div style={{marginTop: 10, fontFamily: INTER, fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: COR.branco}}>“{digitar(t, M.escreve1, M.segunda - 0.4, 'Você que ama chocolate, esse é pra você.')}”</div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: escreve pra uma cliente de verdade (a Marta) ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const marta = mola(t, M.cliente1 - 0.1, 12, 220);
  const mes = t >= M.mes - 0.1;
  const teste = t >= M.mandaria - 0.15;
  const re = t >= M.reescreve - 0.1;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{position: 'absolute', left: 120, right: 120, top: 560, padding: 34, borderRadius: 34, ...caixa, border: `4px solid ${COR.ciano}`, opacity: marta, translate: `0px ${(1 - marta) * 60}px`, display: 'flex', alignItems: 'center', gap: 28}}>
        <div style={{width: 150, height: 150, borderRadius: 99, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 90, flexShrink: 0}}>👩🏽</div>
        <div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: COR.branco, opacity: t >= M.marta - 0.1 ? 1 : 0.25}}>{t >= M.marta - 0.1 ? 'Marta' : '???'}</div>
          {mes && <div style={{marginTop: 6, fontFamily: INTER, fontWeight: 700, fontSize: 32, color: COR.cinza}}>🎂 compra todo mês</div>}
        </div>
      </div>
      {t >= M.so1 - 0.1 && !teste && <Carimbo t={t} de={M.so1 - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(860)}>✍️ ESCREVE SÓ PRA ELA</Carimbo>}
      {teste && (
        <div style={{position: 'absolute', left: 150, right: 150, top: 840, padding: '22px 26px', borderRadius: 26, background: '#fff', opacity: mola(t, M.mandaria - 0.1, 12, 220)}}>
          <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 24, color: '#666'}}>💬 pra Marta</div>
          <div style={{position: 'relative', marginTop: 8, fontFamily: INTER, fontWeight: 700, fontSize: 36, color: '#111'}}>
            {re ? digitar(t, M.reescreve, M.reescreve + 0.6, 'Marta, saiu o de chocolate! 🍫') : 'Prezados clientes…'}
            {!re && <div style={{position: 'absolute', left: 0, top: '50%', height: 6, width: `${interpolate(t, [M.marta2, M.marta2 + 0.3], [0, 70], {...clamp})}%`, background: COR.vermelho}} />}
          </div>
        </div>
      )}
      {teste && !re && t >= M.marta2 && <Carimbo t={t} de={M.marta2} cor={COR.vermelho} tamanho={44} rot={4} style={centro(1130)}>🤔 VOCÊ MANDARIA ASSIM?</Carimbo>}
      {re && <Carimbo t={t} de={M.reescreve} cor={COR.verde} tamanho={54} rot={-5} style={centro(1130)}>🔁 REESCREVE</Carimbo>}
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
        {linha(a, COR.amarelo, '✍️', 'ESCREVER LEGENDA', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post do bolo de chocolate, com legenda pra quem ama chocolate. Sábado, 10h.';
const LEGENDA_POST = 'Você que ama chocolate: esse é pra você 🍫';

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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 sábado, 10h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ sábado, 10h' : 'Aprovar'}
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
  {som: 'tecla', em: 0.05, volume: 0.4},
  {som: 'pop', em: M.pessoal0 - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: M.nao0 - 0.05, volume: 0.45},
  // Porquê
  {som: 'pop', em: T.meio + 0.05, volume: 0.4},
  {som: 'ding', em: M.sozinha, volume: 0.35},
  {som: 'pop', em: M.vez - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.legenda0 - 0.3, volume: 0.4},
  {som: 'impacto', em: M.mural - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: M.passa - 0.1, volume: 0.5},
  {som: 'impacto', em: M.passa, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.troca - 0.1, volume: 0.4},
  {som: 'risco', em: M.voce1 - 0.1, volume: 0.5},
  {som: 'ding', em: M.voce1 + 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.pessoal1 - 0.3, volume: 0.4},
  {som: 'pop', em: M.escreve1 - 0.1, volume: 0.4},
  {som: 'tecla', em: M.escreve1, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.cliente1 - 0.1, volume: 0.4},
  {som: 'ding', em: M.marta - 0.05, volume: 0.4},
  {som: 'pop', em: M.so1 - 0.05, volume: 0.4},
  {som: 'risco', em: M.marta2, volume: 0.45},
  {som: 'tecla', em: M.reescreve, volume: 0.45},
  {som: 'ding', em: M.reescreve + 0.3, volume: 0.45},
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

// Abre com o post "Oi, pessoal!" (fora de cena); a Luísa entra em «Essa frase» com punch-in.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
  {de: M.nao0 - 0.05, modo: 'cheia', escala: [1.2, 1.24], punch: true},
  // silêncio depois de «ele.» sai congelado no clipe (4,19–4,31 s) → motion um pouco antes do meio
  {de: T.meio - 0.14, modo: 'fora'},
  {de: T.b, modo: 'fora'},
  {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
  {de: B2, modo: 'fora'},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: ESTADOS,
  semLegenda: [
    // abertura: a legenda do post já escreve a fala; gancho com a Luísa: o rótulo do topo resume e a legenda cairia no queixo
    [0, T.meio],
    // porquê/dicas: os cartões e carimbos ocupam a área da legenda; o que é dito está escrito
    [M.legenda0 - 0.1, M.primeira - 0.15],
    [M.primeira + 0.6, M.fazer - 0.25],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'passa.': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
