import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 067 · Cliente reclamou no seu post e a vontade é apagar, né?
// Quem chega no post lê os comentários: reclamação sem resposta parece descaso; a resposta certa mostra cuidado.
// Dica 1: responde em público, curto e calmo ("Poxa, Ana, desculpa! Já te chamei no direct pra resolver.").
// Dica 2: resolve no privado e volta no comentário ("Resolvido! Obrigada pela paciência."): quem passa vê o problema e
// a solução. Ponte: "Acesse digosocial.com". CTA de seguir. Base: 066. Loja, cliente e conversa ilustrativos.

const T = TRECHOS;
const descaso = em('descaso');
const desculpa = em('desculpa');
const segunda = em('segunda', T.meio - 0.01);
const paciencia = em('paciência');
const solucao = em('solução');
const ponte = em('e', solucao);
const M = {
  cliente0: em('cliente'),
  reclamou: em('reclamou'),
  vontade: em('vontade'),
  apagar: em('apagar'),
  ne: em('né'),
  chega: em('chega'),
  le: em('lê'),
  comentarios1: em('comentários'),
  reclamacao: em('reclamação'),
  semResposta: em('resposta', T.meio),
  descaso,
  resposta2: em('resposta', descaso),
  gente: em('gente'),
  cuidando: em('cuidando'),
  primeira: em('primeira'),
  publico: em('público'),
  curto: em('curto'),
  calmo: em('calmo'),
  poxa: em('poxa'),
  desculpa,
  resolver: em('resolver'),
  segunda,
  privado: em('privado'),
  volta: em('volta'),
  resolvido: em('resolvido'),
  paciencia,
  quem2: em('quem', paciencia),
  problema: em('problema'),
  solucao,
  ponte,
  fazer: em('cuidar'),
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

// ---------- Peças do 067 (ilustrativas) ----------

// Comentário (ou resposta) no estilo do app, recriado.
const Comentario: React.FC<{e: number; quem: string; avatar: string; texto: React.ReactNode; resposta?: boolean; cor?: string; apagado?: number; style?: React.CSSProperties}> = ({e, quem, avatar, texto, resposta, cor = 'rgba(255,255,255,.12)', apagado = 0, style}) => {
  if (e <= 0.01) return null;
  return (
    <div style={{display: 'flex', gap: 18, alignItems: 'flex-start', marginLeft: resposta ? 90 : 0, padding: '18px 22px', borderRadius: 26, background: 'rgba(8,16,44,.94)', border: `4px solid ${cor}`, opacity: e * (1 - 0.5 * apagado), translate: `${(1 - e) * 60}px 0px`, filter: `grayscale(${apagado})`, ...style}}>
      <div style={{width: 70, height: 70, borderRadius: 99, background: resposta ? 'transparent' : '#3A2A55', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, flexShrink: 0, overflow: 'hidden'}}>
        {resposta ? <Img src={ARQ.logo} style={{width: 70, height: 70, borderRadius: 99}} /> : avatar}
      </div>
      <div style={{flex: 1}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.cinza}}>{quem}</div>
        <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: COR.branco, marginTop: 4}}>{texto}</div>
      </div>
    </div>
  );
};

const RECLAMACAO = 'O bolo chegou atrasado 😡';
const Reclamacao: React.FC<{e: number; apagado?: number; cor?: string}> = ({e, apagado, cor}) => <Comentario e={e} quem="ana.souza" avatar="👩🏽" texto={RECLAMACAO} apagado={apagado} cor={cor} />;

// ---------- Abertura: a reclamação chega (família 4, pergunta) ----------

// A0 = quando a Luísa entra em tela cheia (definido pelo sincronia.md).
// Momento artificial em «E» (1,84–2,20 s) e boca fechada em «vontade é» (conferido quadro a quadro):
// a Luísa só entra em "apagar".
const A0 = M.apagar;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const post = mola(t, 0.05, 12, 220);
  const com = mola(t, M.reclamou - 0.1, 11, 240);
  const treme = com > 0.5 ? Math.sin(t * 60) * 8 * (1 - prog(t, M.reclamou + 0.1, 0.4)) : 0;
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Etiqueta t={t} de={0.02} cor={'#FFD84D'} tamanho={40} style={centro(300)}>🔔 NOVO COMENTÁRIO</Etiqueta>
      <div style={{position: 'absolute', left: 290, right: 290, top: 420, height: 440, borderRadius: 30, overflow: 'hidden', border: '5px solid #fff', background: 'linear-gradient(160deg, #6B3A2A, #2A140C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 200, opacity: post, scale: String(0.8 + 0.2 * post)}}>🎂</div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 900, translate: `${treme}px 0px`}}>
        <Reclamacao e={com} cor={COR.vermelho} />
      </div>
      {t >= M.vontade - 0.1 && (
        <div style={{position: 'absolute', left: 560, top: 1080, padding: '18px 30px', borderRadius: 24, background: '#fff', boxShadow: '0 20px 50px rgba(0,0,0,.5)', fontFamily: INTER, fontWeight: 800, fontSize: 40, color: COR.vermelho, opacity: mola(t, M.vontade - 0.1, 12, 230), scale: String(0.7 + 0.3 * mola(t, M.vontade - 0.1, 12, 230))}}>🗑️ Apagar</div>
      )}
      <Toque t={t} de={M.vontade - 0.3} toque={M.vontade + 0.25} x={700} y={1130} />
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
        🗑️ APAGAR A RECLAMAÇÃO?
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🌍 RESPONDE EM PÚBLICO', '🔒 RESOLVE E VOLTA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: quem chega lê os comentários ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const olhos = mola(t, M.chega - 0.1, 12, 220);
  const certa = mola(t, M.resposta2 - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', gap: 16, opacity: olhos, scale: String(0.7 + 0.3 * olhos)}}>
        {['👩🏻', '👨🏾', '👵🏽', '🧑🏼', '👩🏿'].map((p, i) => <div key={i} style={{fontSize: 84, translate: `0px ${Math.sin(t * 3 + i) * 6}px`}}>{p}</div>)}
      </div>
      <Etiqueta t={t} de={M.le - 0.1} cor={COR.ciano} tamanho={36} style={centro(570)}>👀 quem chega lê os comentários</Etiqueta>
      <div style={{position: 'absolute', left: 70, right: 70, top: 680, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Reclamacao e={mola(t, M.comentarios1 - 0.1, 12, 220)} cor={COR.vermelho} />
        {t < M.resposta2 - 0.1 && (
          <div style={{marginLeft: 90, fontFamily: INTER, fontWeight: 700, fontSize: 30, color: COR.cinza, opacity: mola(t, M.semResposta - 0.1, 12, 220)}}>💬 0 respostas</div>
        )}
        <Comentario e={certa} resposta quem="sua.loja" avatar="" cor={COR.verde} texto="Poxa, Ana, desculpa! Já te chamei no direct 💛" />
      </div>
      {t < M.resposta2 - 0.1 && <Carimbo t={t} de={descaso - 0.05} cor={COR.vermelho} tamanho={54} rot={-6} style={centro(1000)}>😶 PARECE DESCASO</Carimbo>}
      <Etiqueta t={t} de={M.gente - 0.1} cor={COR.verde} tamanho={38} style={centro(1080)}>🤝 tem gente cuidando</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: responde em público, curto e calmo ----------

const RESPOSTA1 = 'Poxa, Ana, desculpa! Já te chamei no direct pra resolver 💛';

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const itens: [number, string][] = [[M.publico, '🌍 em público'], [M.curto, '✂️ curto'], [M.calmo, '😌 calmo']];
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 16}}>
        {itens.map(([de, txt]) => <Etiqueta key={txt} t={t} de={de - 0.1} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>{txt}</Etiqueta>)}
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 690, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Reclamacao e={mola(t, M.primeira, 12, 220)} />
        <Comentario e={mola(t, M.poxa - 0.15, 12, 220)} resposta quem="sua.loja" avatar="" cor={COR.verde} texto={<>{digitar(t, M.poxa - 0.05, M.resolver + 0.3, RESPOSTA1)}{t < M.resolver + 0.3 && t >= M.poxa - 0.05 && <Cursor t={t} />}</>} style={{minHeight: 150}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: resolve no privado e volta no comentário ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const dm = mola(t, M.privado - 0.1, 12, 220);
  const volta = t >= M.volta - 0.15;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!volta && dm > 0.01 && (
        <div style={{position: 'absolute', left: 110, right: 110, top: 580, padding: 28, ...caixa, border: `4px solid ${COR.ciano}`, opacity: dm, scale: String(0.85 + 0.15 * dm)}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.ciano, letterSpacing: 2}}>🔒 NO DIRECT</div>
          <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{alignSelf: 'flex-start', padding: '16px 24px', borderRadius: '26px 26px 26px 8px', background: '#2A3550', fontFamily: INTER, fontWeight: 600, fontSize: 32, color: COR.branco}}>Chegou atrasado… 😕</div>
            <div style={{alignSelf: 'flex-end', padding: '16px 24px', borderRadius: '26px 26px 8px 26px', background: COR.azul, fontFamily: INTER, fontWeight: 600, fontSize: 32, color: COR.branco, opacity: mola(t, M.privado + 0.3, 12, 220)}}>A entrega fica por nossa conta 💛</div>
            <div style={{alignSelf: 'flex-start', padding: '16px 24px', borderRadius: '26px 26px 26px 8px', background: '#2A3550', fontFamily: INTER, fontWeight: 600, fontSize: 32, color: COR.branco, opacity: mola(t, M.privado + 0.7, 12, 220)}}>Ah, obrigada! 🥰</div>
          </div>
        </div>
      )}
      {volta && (
        <>
          <div style={{position: 'absolute', left: 70, right: 70, top: 600, display: 'flex', flexDirection: 'column', gap: 18}}>
            <Reclamacao e={1} />
            <Comentario e={1} resposta quem="sua.loja" avatar="" texto="Poxa, Ana, desculpa! Já te chamei no direct 💛" />
            <Comentario e={mola(t, M.volta - 0.1, 12, 220)} resposta quem="sua.loja" avatar="" cor={COR.verde} texto={<>{digitar(t, M.resolvido - 0.05, M.paciencia + 0.3, 'Resolvido! Obrigada pela paciência 💛')}{t >= M.resolvido - 0.05 && t < M.paciencia + 0.3 && <Cursor t={t} />}</>} style={{minHeight: 120}} />
          </div>
          <Etiqueta t={t} de={M.problema - 0.1} cor={COR.vermelho} tamanho={30} style={{left: 620, top: 540}}>⚠️ o problema</Etiqueta>
          <Carimbo t={t} de={M.solucao - 0.05} cor={COR.verde} tamanho={46} rot={-5} style={centro(1150)}>✅ E A SOLUÇÃO</Carimbo>
        </>
      )}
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
        {linha(a, COR.amarelo, '💬', 'COMENTÁRIOS', 'cuidar já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Mostre como você embala cada bolo. Sexta, 19h.';
const LEGENDA_POST = 'Cada bolo sai daqui com carinho 💛';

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
  {som: 'pop', em: 0.02, volume: 0.45},
  {som: 'whoosh_in', em: 0.05, volume: 0.35},
  {som: 'impacto', em: M.reclamou - 0.1, volume: 0.5},
  {som: 'pop', em: M.vontade - 0.1, volume: 0.45},
  {som: 'toque', em: M.vontade + 0.25, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.chega - 0.1, volume: 0.4},
  {som: 'pop', em: M.le - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.comentarios1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.semResposta - 0.1, volume: 0.35},
  {som: 'impacto', em: M.descaso - 0.05, volume: 0.55},
  {som: 'whoosh_in', em: M.resposta2 - 0.1, volume: 0.4},
  {som: 'ding', em: M.gente - 0.1, volume: 0.45},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.publico - 0.1, volume: 0.4},
  {som: 'pop', em: M.curto - 0.1, volume: 0.4},
  {som: 'pop', em: M.calmo - 0.1, volume: 0.4},
  {som: 'tecla', em: M.poxa, volume: 0.35},
  {som: 'ding', em: M.resolver + 0.2, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'whoosh_in', em: M.privado - 0.1, volume: 0.4},
  {som: 'pop', em: M.privado + 0.3, volume: 0.4},
  {som: 'pop', em: M.privado + 0.7, volume: 0.4},
  {som: 'whoosh_out', em: M.volta - 0.15, volume: 0.4},
  {som: 'tecla', em: M.resolvido, volume: 0.35},
  {som: 'pop', em: M.problema - 0.1, volume: 0.4},
  {som: 'impacto', em: M.solucao - 0.05, volume: 0.55},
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
    // Abre com a reclamação chegando (fora de cena); a Luísa entra com punch-in (A0, ver sincronia.md).
    // No CTA, o clipe aprovado do 015 (momentos artificiais fora da janela em tela cheia).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.14, 1.2], punch: true},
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
  corEspecial: {'descaso.': COR.vermelho, 'cuidando.': COR.verde, 'calmo.': COR.verde, 'Resolvido!': COR.verde, 'solução.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
