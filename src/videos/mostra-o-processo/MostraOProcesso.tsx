import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 050 · Esse erro faz o cliente achar que o seu produto é caro.
// Quem só posta o produto pronto esconde o trabalho que tem nele, e o preço parece alto; vendo o processo, o cliente
// entende o valor. Dica 1: grava o processo em três pedaços curtos (começo, meio, pronto), um Reels de 15 s. Dica 2: mostra
// o detalhe que só você faz e fala o porquê. Ponte: o Digo Social é um site; "Acesse digosocial.com". CTA de seguir.
// Código-base: 049 borda preta. Loja, preço e exemplo ilustrativos.

const T = TRECHOS;
const M = {
  cliente: em('cliente'),
  caro0: em('caro'),
  produto: em('produto'),
  pronto0: em('pronto', T.meio),
  posta: em('posta'),
  bonito: em('bonito'),
  final: em('final'),
  trabalho0: em('trabalho'),
  preco0: em('preço'),
  alto: em('alto'),
  quando: em('quando'),
  processo0: em('processo', em('quando')),
  entende: em('entende'),
  valor: em('valor'),
  primeira: em('primeira'),
  grava: em('grava'),
  comeco: em('começo'),
  meio1: em('meio', em('começo')),
  pronto1: em('pronto', em('começo')),
  reels1: em('reels', T.meio),
  segunda: em('segunda'),
  detalhe: em('detalhe'),
  porque: em('porquê'),
  tipo: em('tipo'),
  eu: em('eu'),
  vezes: em('vezes'),
  fofinho: em('fofinho'),
  pronto2: em('pronto', em('fofinho')),
  preco2: em('preço', em('fofinho')),
  sentido: em('sentido'),
  ponte: em('e', em('sentido')),
  fazer: em('gravar', em('sentido')),
  postar: em('postar'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova'),
  acesse: em('acesse'),
  endereco: em('digosocial.com'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 049) ----------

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
  const entra = mola(t, T.meio + 0.15, 14, 180);
  const sai = prog(t, T.b - 0.35, 0.25);
  if (t < T.meio || entra * (1 - sai) <= 0.001) return null;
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

// ---------- Peças do 050: o post do produto pronto, a etiqueta de preço e as etapas do processo ----------

const ETAPAS: [string, string][] = [['🥚', 'COMEÇO'], ['🥣', 'MEIO'], ['🔥', 'FORNO'], ['🎂', 'PRONTO']];

// Post do bolo pronto (ilustrativo), com a etiqueta de preço.
const Post: React.FC<{w: number; e?: number; children?: React.ReactNode}> = ({w, e = 1, children}) => (
  <div style={{position: 'relative', width: w, borderRadius: 28, overflow: 'hidden', background: '#FFFFFF', opacity: e, scale: String(0.85 + 0.15 * e), boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px'}}>
      <div style={{width: 54, height: 54, borderRadius: 99, background: 'linear-gradient(135deg, #FF8A5B, #E0487A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28}}>🍫</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: '#121735'}}>sua.loja</div>
    </div>
    <div style={{position: 'relative', height: w * 0.9, background: 'radial-gradient(circle at 50% 55%, #FFE3C2 0%, #F6B98A 70%, #E0906A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.4}}>
      🎂
      {children}
    </div>
  </div>
);

const Preco: React.FC<{t: number; de: number; cor?: string; treme?: boolean; style?: React.CSSProperties}> = ({t, de, cor = COR.amarelo, treme = false, style}) => {
  const mola = useMola();
  const e = mola(t, de, 10, 230);
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', opacity: e, scale: String(interpolate(e, [0, 1], [1.8, 1])), rotate: `${-6 + (treme ? Math.sin(t * 40) * 3 : 0)}deg`, zIndex: 4, ...style}}>
      <div style={{padding: '12px 26px', borderRadius: 18, background: cor, fontFamily: MONT, fontWeight: 900, fontSize: 56, color: COR.marinho, boxShadow: `0 0 40px ${cor}88`}}>🏷️ R$ 120</div>
    </div>
  );
};

// Linha do tempo das etapas: `ver` = quantas etapas aparecem (as outras ficam como "?").
const Etapas: React.FC<{t: number; ver: number; top: number; de: number}> = ({t, ver, top, de}) => {
  const mola = useMola();
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      {ETAPAS.map(([emo, nome], i) => {
        const e = mola(t, de + i * 0.08, 12, 220);
        const visivel = i >= ETAPAS.length - ver;
        return (
          <React.Fragment key={nome}>
            {i > 0 && <div style={{flex: 1, height: 6, margin: '0 8px', borderRadius: 9, background: visivel ? COR.verde : 'rgba(255,255,255,.18)', opacity: e}} />}
            <div style={{width: 170, height: 190, borderRadius: 26, ...caixa, border: `4px solid ${visivel ? COR.verde : 'rgba(255,255,255,.2)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: e, scale: String(0.7 + 0.3 * e)}}>
              <div style={{fontSize: 80, filter: visivel ? 'none' : 'blur(14px) grayscale(1)', opacity: visivel ? 1 : 0.5}}>{emo}</div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 24, color: visivel ? COR.branco : COR.cinza}}>{visivel ? nome : '???'}</div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- Abertura: esse erro faz o cliente achar que é caro ----------

const A0 = M.cliente - 0.08;
// o sincronia.md marca 1,96–2,19 s («produto é») como artificial: o motion volta antes de "produto".
const A1 = M.produto - 0.12;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.1) return null;
  const parte2 = t >= A1 - 0.05;
  if (t >= A0 + 0.25 && !parte2) return null;
  const sai = parte2 ? 1 - prog(t, A1 - 0.05, 0.2) : prog(t, A0 - 0.05, 0.25);
  const post = mola(t, 0, 12, 200);
  const coment = mola(t, M.caro0 - 0.05, 10, 230);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 190, top: 420}}>
        <Post w={700} e={post} />
      </div>
      <Preco t={t} de={0.15} style={{left: 600, top: 520}} treme={parte2} cor={parte2 ? COR.vermelho : COR.amarelo} />
      {parte2 && coment > 0.01 && (
        <div style={{position: 'absolute', left: 130, top: 1130, opacity: coment, scale: String(interpolate(coment, [0, 1], [1.6, 1])), rotate: '-3deg'}}>
          <div style={{padding: '18px 28px', borderRadius: 28, background: '#FFFFFF', fontFamily: INTER, fontWeight: 800, fontSize: 46, color: '#121735', boxShadow: '0 20px 60px rgba(0,0,0,.5)'}}>
            💬 Nossa, que <span style={{color: COR.vermelho}}>caro</span> 😬
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho (família 1, erro com perda), em amarelo: sem alerta vermelho nas bordas.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  return (
    <div style={{position: 'absolute', ...centro(250), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: COR.branco, whiteSpace: 'nowrap'}}>
        💸 O ERRO QUE <span style={{color: COR.amarelo}}>ENCARECE</span>
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🎬 3 PEDAÇOS', '🔍 DETALHE + PORQUÊ'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): só o produto pronto; quem vê só o final não sabe o trabalho ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.final - 0.15);
  if (!st) return null;
  const grade = ['🎂', '🧁', '🍰', '🍩', '🎂', '🧁'];
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.pronto0 - 0.1} top={440} tamanho={52}>SÓ O <span style={{color: COR.amarelo}}>PRODUTO PRONTO</span></Titulo>
      <div style={{position: 'absolute', left: 120, right: 120, top: 560, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center'}}>
        {grade.map((emo, i) => {
          const e = mola(t, M.posta - 0.1 + i * 0.07, 12, 220);
          return <div key={i} style={{width: 265, height: 265, borderRadius: 22, background: 'radial-gradient(circle at 50% 55%, #FFE3C2 0%, #F6B98A 70%, #E0906A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130, opacity: e, scale: String(0.7 + 0.3 * e)}}>{emo}</div>;
        })}
      </div>
      <Etiqueta t={t} de={M.bonito - 0.05} cor={COR.amarelo} tamanho={34} style={{left: 0, right: 0, top: 1140, display: 'flex', justifyContent: 'center'}}>✨ BONITO, NA FOTO</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): o trabalho escondido e o preço que parece alto ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.final - 0.15, M.quando - 0.15);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.final - 0.1} top={440} tamanho={50}>QUEM VÊ <span style={{color: COR.amarelo}}>SÓ O FINAL</span></Titulo>
      <Etapas t={t} ver={1} top={600} de={M.final - 0.05} />
      <Etiqueta t={t} de={M.trabalho0 - 0.05} cor={COR.cinza} tamanho={32} style={{left: 110, top: 830, rotate: '-3deg'}}>🙈 NÃO VÊ O TRABALHO</Etiqueta>
      <Preco t={t} de={M.preco0 - 0.1} style={{left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center'}} treme={t >= M.alto - 0.05} cor={t >= M.alto - 0.05 ? COR.vermelho : COR.amarelo} />
      <Carimbo t={t} de={M.alto - 0.05} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1130)}>😬 PARECE CARO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- O porquê (3): vendo o processo, entende o valor ----------

const Porque3: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.quando - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const ver = Math.round(interpolate(t, [M.processo0 - 0.1, M.processo0 + 0.6], [1, 4], clamp));
  const vale = t >= M.valor - 0.05;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.quando - 0.1} top={440} tamanho={50}>QUEM VÊ <span style={{color: COR.verde}}>O PROCESSO</span></Titulo>
      <Etapas t={t} ver={ver} top={600} de={M.quando - 0.05} />
      <Preco t={t} de={M.entende - 0.1} style={{left: 0, right: 0, top: 900, display: 'flex', justifyContent: 'center'}} cor={vale ? COR.verde : COR.amarelo} />
      <Carimbo t={t} de={M.valor - 0.05} cor={COR.verde} tamanho={50} rot={-5} style={centro(1100)}>💡 ENTENDE O VALOR</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: grava o processo em três pedaços curtos ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const pedacos: [string, string, number][] = [['🥣', 'COMEÇO', M.comeco], ['🔥', 'MEIO', M.meio1], ['🎂', 'PRONTO', M.pronto1]];
  const timer = mola(t, M.reels1 - 0.1, 10, 230);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Titulo t={t} de={M.grava - 0.1} top={540} tamanho={50}>🎬 GRAVA O PROCESSO <span style={{color: COR.amarelo}}>EM 3 PEDAÇOS</span></Titulo>
      <div style={{position: 'absolute', left: 80, right: 80, top: 720, display: 'flex', gap: 22, justifyContent: 'center'}}>
        {pedacos.map(([emo, nome, de], i) => {
          const e = mola(t, de - 0.08, 11, 230);
          return (
            <div key={nome} style={{width: 270, height: 400, borderRadius: 26, overflow: 'hidden', position: 'relative', background: 'linear-gradient(170deg, #FFB347, #FF6F61)', opacity: e, scale: String(interpolate(e, [0, 1], [1.4, 1])), rotate: `${(i - 1) * 3}deg`, border: '5px solid #fff'}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 130}}>{emo}</div>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 24, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 32, color: '#fff', textShadow: '0 3px 10px rgba(0,0,0,.4)'}}>{i + 1}. {nome}</div>
            </div>
          );
        })}
      </div>
      {timer > 0.01 && (
        <div style={{position: 'absolute', ...centro(1170), opacity: timer, scale: String(interpolate(timer, [0, 1], [1.8, 1]))}}>
          <Pilula cor={COR.ciano} tamanho={46} fundo="linear-gradient(135deg, #2F7BFF, #1FB5E8)">⏱️ REELS DE 15 s</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: o detalhe que só você faz, e o porquê ----------

const FALA = 'Eu peneiro a farinha duas vezes';
const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto2 - 0.15);
  if (!st) return null;
  const card = mola(t, M.tipo - 0.1, 12, 200);
  const fofo = mola(t, M.fofinho - 0.1, 10, 230);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Titulo t={t} de={M.detalhe - 0.1} top={540} tamanho={52}>🔍 O DETALHE <span style={{color: COR.amarelo}}>SÓ SEU</span></Titulo>
      <Etiqueta t={t} de={M.porque - 0.1} cor={COR.ciano} tamanho={34} style={{left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}>🗣️ + FALA O PORQUÊ</Etiqueta>
      {card > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 760, padding: 30, ...caixa, border: `4px solid ${COR.amarelo}`, opacity: card, translate: `0px ${(1 - card) * 80}px`, display: 'flex', gap: 26, alignItems: 'center'}}>
          <div style={{fontSize: 120}}>🌾</div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.amarelo, letterSpacing: 2}}>NO SEU REELS</div>
            <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 42, lineHeight: 1.2, color: COR.branco, marginTop: 8}}>
              “{digitar(t, M.eu - 0.05, M.vezes + 0.1, FALA)}{t < M.vezes + 0.1 && <Cursor t={t} />}{t >= M.vezes + 0.1 && '…'}”
            </div>
          </div>
        </div>
      )}
      {fofo > 0.01 && (
        <div style={{position: 'absolute', ...centro(1110), opacity: fofo, scale: String(interpolate(fofo, [0, 1], [1.7, 1])), rotate: '-3deg'}}>
          <div style={{padding: '16px 30px', borderRadius: 24, background: 'rgba(5,40,20,.95)', border: `4px solid ${COR.verde}`, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco}}>→ BOLO FOFINHO ☁️</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fecho: o preço passa a fazer sentido ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, M.pronto2 - 0.15, M.ponte - 0.15);
  if (!st) return null;
  return (
    <AbsoluteFill style={st}>
      <Etapas t={t} ver={4} top={520} de={M.pronto2 - 0.1} />
      <Preco t={t} de={M.preco2 - 0.1} style={{left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'center'}} cor={COR.verde} />
      <Carimbo t={t} de={M.sentido - 0.1} cor={COR.verde} tamanho={54} rot={-5} style={centro(1000)}>✓ FAZ SENTIDO</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: gravar o processo já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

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
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '🎥', 'GRAVAR O PROCESSO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o processo do bolo de pote na quinta, 19h.';
const LEGENDA_POST = 'Do forno pro pote: o passo a passo do nosso bolo 🧁';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'radial-gradient(circle at 50% 60%, #F6D7B0 0%, #E9B98A 60%, #C98F5E 100%)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🧁</div>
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
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Porque3 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Fecho t={t} />
      <Ponte1 t={t} />
      <Ponte2 t={t} />
      <Endereco t={t} />
      <CardVoz t={t} />
      <Marcador t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura: o post com o preço, a Luísa e o comentário "que caro"
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'pop', em: 0.15, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'whoosh_in', em: A1 - 0.27, volume: 0.45},
  {som: 'impacto', em: M.caro0 - 0.05, volume: 0.6},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.pronto0 - 0.1, volume: 0.4},
  {som: 'pop', em: M.posta - 0.1, volume: 0.35},
  {som: 'ding', em: M.bonito - 0.05, volume: 0.35},
  {som: 'swoosh', em: M.final - 0.3, volume: 0.35},
  {som: 'pop', em: M.trabalho0 - 0.05, volume: 0.4},
  {som: 'pop', em: M.preco0 - 0.1, volume: 0.4},
  {som: 'impacto', em: M.alto - 0.05, volume: 0.5},
  {som: 'swoosh', em: M.quando - 0.3, volume: 0.35},
  {som: 'tique', em: M.processo0, volume: 0.4},
  {som: 'tique', em: M.processo0 + 0.2, volume: 0.4},
  {som: 'tique', em: M.processo0 + 0.4, volume: 0.4},
  {som: 'ding', em: M.valor - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.comeco - 0.08, volume: 0.45},
  {som: 'pop', em: M.meio1 - 0.08, volume: 0.45},
  {som: 'pop', em: M.pronto1 - 0.08, volume: 0.45},
  {som: 'ding', em: M.reels1 - 0.1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.porque - 0.1, volume: 0.4},
  {som: 'tecla', em: M.eu, volume: 0.4},
  {som: 'ding', em: M.fofinho - 0.1, volume: 0.45},
  // Fecho
  {som: 'swoosh', em: M.pronto2 - 0.15, volume: 0.4},
  {som: 'pop', em: M.preco2 - 0.1, volume: 0.4},
  {som: 'impacto', em: M.sentido - 0.1, volume: 0.5},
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
    // Abre com o post e o preço (fora de cena); a Luísa fala "cliente achar que o seu produto" em tela cheia, com
    // punch-in; volta o motion em "é caro" com o comentário.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.12, 1.18], punch: true},
    {de: A1, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'caro.': COR.vermelho, 'pronto,': COR.amarelo, 'final': COR.amarelo, 'alto.': COR.vermelho, 'processo,': COR.verde, 'valor.': COR.verde, 'curtos.': COR.amarelo, 'detalhe': COR.amarelo, 'porquê.': COR.ciano, 'fofinho.': COR.verde, 'sentido.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
