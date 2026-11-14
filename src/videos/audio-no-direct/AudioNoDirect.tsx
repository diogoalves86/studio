import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 062 · Para de responder cliente com áudio de dois minutos.
// O cliente perguntou o preço no ônibus, sem fone: não dá pra ouvir agora, e depois, pra achar o valor, tem que escutar
// tudo de novo; aí deixa pra depois e esquece. Dica 1: o que o cliente vai procurar depois (preço, prazo, endereço) vai
// escrito. Dica 2: gosta de áudio? Manda curto, com o resumo escrito logo embaixo. Ponte: "Acesse digosocial.com".
// CTA de seguir. Base: 061 (peças comuns) e 060 (clipe A no gancho). Conversa, loja e preço são ilustrativos.

const T = TRECHOS;
const primeira = em('primeira', T.meio - 0.01);
const segunda = em('segunda', T.meio - 0.01);
const sabado = em('sábado');
const conversar = em('conversar');
const M = {
  responder: em('responder'),
  cliente0: em('cliente'),
  audio0: em('áudio'),
  dois0: em('dois'),
  minutos: em('minutos'),
  perguntou: em('perguntou'),
  onibus: em('ônibus'),
  fone: em('fone.'),
  ouvir: em('ouvir'),
  depois: em('depois,'),
  valor: em('valor,'),
  escutar: em('escutar'),
  novo: em('novo.'),
  ai: em('aí'),
  deixa: em('deixa'),
  esquece: em('esquece.'),
  primeira,
  cliente1: em('cliente', primeira),
  procurar: em('procurar'),
  escrito: em('escrito.', primeira),
  preco: em('preço,', primeira),
  prazo: em('prazo'),
  endereco0: em('endereço.'),
  texto: em('texto,'),
  le: em('lê'),
  segundos: em('segundos'),
  quiser: em('quiser.'),
  segunda,
  gosta: em('gosta'),
  audio2: em('áudio?', segunda),
  manda: em('manda.', segunda),
  curto: em('curto'),
  resumo: em('resumo'),
  embaixo: em('embaixo.'),
  bolo: em('bolo', segunda),
  sabado,
  ponte: em('e', sabado),
  fazer: conversar,
  postar: em('postar', conversar),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova.'),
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

// ---------- Peças do 062: conversa do direct com bolha de áudio e bolha de texto (telas recriadas, exemplo ilustrativo) ----------

// Bolha de áudio do direct: play, onda sonora e duração. `toca` (0–1) é o ponto em que o áudio está.
const BolhaAudio: React.FC<{e: number; duracao: string; largura?: number; toca?: number; cor?: string; t: number}> = ({e, duracao, largura = 620, toca = 0, cor = '#7B5CFF', t}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, width: largura, padding: '22px 26px', borderRadius: 40, background: `linear-gradient(135deg, ${cor}, #B04CFF)`, opacity: e, scale: String(0.85 + 0.15 * e), transformOrigin: 'right center', boxShadow: '0 20px 50px rgba(0,0,0,.4)'}}>
    <div style={{width: 64, height: 64, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, flexShrink: 0, color: cor}}>▶</div>
    <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 5, height: 60}}>
      {Array.from({length: Math.round(largura / 22)}, (_, i) => {
        const n = Math.round(largura / 22);
        const a = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.cos(i * 0.45));
        const ja = i / n < toca;
        return <div key={i} style={{flex: 1, borderRadius: 99, height: 10 + 46 * a, background: ja ? '#fff' : 'rgba(255,255,255,.45)'}} />;
      })}
    </div>
    <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#fff', flexShrink: 0, opacity: 0.6 + 0.4 * Math.abs(Math.sin(t * 2))}}>{duracao}</div>
  </div>
);

// Bolha de mensagem (cliente à esquerda, loja à direita).
const Bolha: React.FC<{e: number; lado: 'cliente' | 'loja'; children: React.ReactNode; tamanho?: number; largura?: number}> = ({e, lado, children, tamanho = 38, largura}) => (
  <div style={{display: 'flex', justifyContent: lado === 'cliente' ? 'flex-start' : 'flex-end', opacity: e, translate: `${(1 - e) * (lado === 'cliente' ? -60 : 60)}px 0px`}}>
    <div style={{maxWidth: largura ?? 760, width: largura, padding: '22px 28px', borderRadius: 34, background: lado === 'cliente' ? 'rgba(255,255,255,.14)' : 'linear-gradient(135deg, #7B5CFF, #B04CFF)', fontFamily: INTER, fontWeight: 700, fontSize: tamanho, lineHeight: 1.3, color: COR.branco, boxShadow: '0 16px 40px rgba(0,0,0,.35)'}}>{children}</div>
  </div>
);

// Topo da conversa: avatar e nome do cliente.
const Topo: React.FC<{e: number; top: number}> = ({e, top}) => (
  <div style={{position: 'absolute', left: 90, right: 90, top, display: 'flex', alignItems: 'center', gap: 18, opacity: e, paddingBottom: 18, borderBottom: '2px solid rgba(255,255,255,.12)'}}>
    <div style={{width: 72, height: 72, borderRadius: 99, background: 'linear-gradient(135deg, #FFB347, #FF6F61)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38}}>🙂</div>
    <div>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.branco}}>carla.m</div>
      <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 24, color: COR.cinza}}>cliente · direct</div>
    </div>
  </div>
);

// ---------- Abertura: a pergunta do preço e o áudio de 2:07 (família 3, ordem direta) ----------

const A0 = M.audio0;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const topo = mola(t, 0, 14, 220);
  const pergunta = mola(t, 0.05, 12, 220);
  const audio = mola(t, 0.35, 11, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Topo e={topo} top={430} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 600, display: 'flex', flexDirection: 'column', gap: 30}}>
        <Bolha e={pergunta} lado="cliente">Quanto fica o bolo? 🎂</Bolha>
        <div style={{display: 'flex', justifyContent: 'flex-end'}}><BolhaAudio e={audio} duracao="2:07" t={t} /></div>
      </div>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala: o áudio de dois minutos.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2) return null;
  const e = mola(t, Math.max(A0, M.audio0 - 0.05), 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  const pisca = t >= M.dois0 - 0.05;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'linear-gradient(135deg, #7B5CFF, #B04CFF)', border: `4px solid ${pisca ? COR.vermelho : 'transparent'}`, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        ▶ 〰️〰️〰️ <span style={{color: pisca ? '#FFD84D' : COR.branco}}>2:07</span>
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['✍️ VAI ESCRITO', '🎙️ CURTO + RESUMO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: no ônibus, sem fone; pra achar o valor, ouvir tudo de novo; deixa pra depois e esquece ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.depois - 0.15;
  const fC = t >= M.ai - 0.15;
  const onibus = mola(t, M.onibus - 0.1, 12, 220);
  const notif = mola(t, M.perguntou + 0.2, 12, 220);
  const busca = t >= M.escutar - 0.1 ? interpolate(t, [M.escutar - 0.1, M.ai - 0.2], [0, 0.95], clamp) : interpolate(t, [M.depois, M.valor + 0.3], [0, 0.35], clamp);
  const relogio = mola(t, M.ai - 0.1, 12, 220);
  const apaga = suave(prog(t, M.esquece - 0.05, 0.6));
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', fontSize: 190, opacity: onibus, scale: String(0.6 + 0.4 * onibus), translate: `${Math.sin(t * 7) * 6}px ${Math.abs(Math.sin(t * 9)) * -6}px`}}>🚌</div>
          <div style={{position: 'absolute', left: 120, right: 120, top: 700, padding: '24px 28px', ...caixa, display: 'flex', alignItems: 'center', gap: 20, opacity: notif, translate: `0px ${(1 - notif) * -60}px`}}>
            <div style={{fontSize: 56}}>🎤</div>
            <div>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.branco}}>docesdaana</div>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 28, color: COR.cinza}}>enviou um áudio · 2:07</div>
            </div>
          </div>
          <Etiqueta t={t} de={M.fone - 0.1} cor={COR.vermelho} tamanho={40} style={{left: 140, top: 930}}>🎧 sem fone ✕</Etiqueta>
          <Carimbo t={t} de={M.ouvir - 0.1} cor={COR.vermelho} tamanho={44} rot={-5} style={centro(1110)}>🔇 NÃO DÁ PRA OUVIR AGORA</Carimbo>
        </>
      )}
      {fB && !fC && (
        <>
          <Titulo t={t} de={M.depois - 0.1} top={480} tamanho={46} cor={COR.cinza}>⏰ DEPOIS…</Titulo>
          <div style={{position: 'absolute', left: 0, right: 0, top: 620, display: 'flex', justifyContent: 'center'}}>
            <BolhaAudio e={mola(t, M.depois - 0.1, 12, 220)} duracao="2:07" t={t} toca={busca} largura={760} />
          </div>
          <Etiqueta t={t} de={M.valor - 0.1} cor={COR.amarelo} tamanho={42} style={centro(800)}>🔍 cadê o preço?</Etiqueta>
          <Carimbo t={t} de={M.novo - 0.15} cor={COR.vermelho} tamanho={46} rot={-4} style={centro(1000)}>🔁 OUVIR TUDO DE NOVO</Carimbo>
        </>
      )}
      {fC && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', fontSize: 170, opacity: relogio * (1 - 0.7 * apaga), scale: String(0.6 + 0.4 * relogio), rotate: `${Math.sin(t * 3) * 6}deg`}}>⏳</div>
          <Titulo t={t} de={M.deixa - 0.1} top={720} tamanho={64}>DEIXA PRA DEPOIS…</Titulo>
          <div style={{position: 'absolute', left: 140, right: 140, top: 880, opacity: mola(t, M.deixa, 12, 220) * (1 - apaga), filter: `blur(${8 * apaga}px)`}}>
            <Bolha e={1} lado="cliente" tamanho={34}>Quanto fica o bolo? 🎂</Bolha>
          </div>
          <Carimbo t={t} de={M.esquece - 0.05} cor={COR.vermelho} tamanho={60} rot={-7} style={centro(1060)}>💤 ESQUECEU</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: o que o cliente vai procurar depois vai escrito ----------

const Chip: React.FC<{e: number; icone: string; texto: string; valor: string}> = ({e, icone, texto, valor}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 26px', borderRadius: 24, background: 'rgba(8,16,44,.95)', border: `4px solid ${COR.verde}`, opacity: e, translate: `${(1 - e) * 100}px 0px`}}>
    <div style={{fontSize: 48}}>{icone}</div>
    <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.verde, width: 250}}>{texto}</div>
    <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 34, color: COR.branco}}>{valor}</div>
  </div>
);

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const fB = t >= M.texto - 0.15;
  const msg = mola(t, M.texto - 0.1, 12, 220);
  const lido = interpolate(t, [M.le, M.segundos + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!fB && (
        <>
          {t < M.procurar - 0.1 && <Etiqueta t={t} de={M.cliente1 - 0.1} cor={COR.amarelo} tamanho={40} style={centro(640)}>🙋 o cliente…</Etiqueta>}
          <Titulo t={t} de={M.procurar - 0.1} top={560} tamanho={52} cor={COR.cinza}>🔍 O QUE ELE VAI PROCURAR</Titulo>
          <Titulo t={t} de={M.escrito - 0.1} top={680} tamanho={76} cor={COR.ciano}>✍️ VAI ESCRITO</Titulo>
          <div style={{position: 'absolute', left: 110, right: 110, top: 840, display: 'flex', flexDirection: 'column', gap: 20}}>
            <Chip e={mola(t, M.preco - 0.1, 12, 220)} icone="💰" texto="PREÇO" valor="R$ 120" />
            <Chip e={mola(t, M.prazo - 0.1, 12, 220)} icone="📅" texto="PRAZO" valor="sábado" />
            <Chip e={mola(t, M.endereco0 - 0.1, 12, 220)} icone="📍" texto="ENDEREÇO" valor="Rua das Flores, 45" />
          </div>
        </>
      )}
      {fB && (
        <>
          <Topo e={msg} top={540} />
          <div style={{position: 'absolute', left: 90, right: 90, top: 690, display: 'flex', flexDirection: 'column', gap: 26}}>
            <Bolha e={msg} lado="cliente" tamanho={34}>Quanto fica o bolo? 🎂</Bolha>
            <Bolha e={mola(t, M.texto, 12, 220)} lado="loja" tamanho={36} largura={680}>
              💰 R$ 120<br />📅 entrega no sábado<br />📍 Rua das Flores, 45
            </Bolha>
          </div>
          {lido > 0 && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1125, display: 'flex', justifyContent: 'center'}}>
              <Pilula cor={COR.verde} tamanho={40}>⚡ {Math.min(2, lido * 2).toFixed(1).replace('.', ',')} s pra ler</Pilula>
            </div>
          )}
          <Carimbo t={t} de={M.quiser - 0.1} cor={COR.verde} tamanho={44} rot={-5} style={{left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center'}}>🔍 ACHA QUANDO QUISER</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: áudio curto + resumo escrito embaixo ----------

const RESUMO = 'Bolo de 2 andares · R$ 120 · entrega no sábado ✓';

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const longo = mola(t, M.audio2 - 0.1, 12, 220);
  const encolhe = suave(prog(t, M.curto - 0.1, 0.45));
  const resumo = mola(t, M.resumo - 0.1, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Etiqueta t={t} de={M.manda - 0.1} cor={COR.verde} tamanho={40} style={centro(560)}>🎙️ MANDA ✓</Etiqueta>
      <div style={{position: 'absolute', left: 90, right: 90, top: 690, display: 'flex', flexDirection: 'column', gap: 26}}>
        <div style={{display: 'flex', justifyContent: 'flex-end'}}>
          <BolhaAudio e={longo} duracao={encolhe > 0.5 ? '0:15' : '2:07'} t={t} largura={Math.round(780 - 360 * encolhe)} />
        </div>
        {resumo > 0.01 && (
          <Bolha e={resumo} lado="loja" tamanho={36} largura={760}>
            📝 {digitar(t, M.bolo - 0.05, M.sabado + 0.35, RESUMO)}
            {t < M.sabado + 0.35 && <Cursor t={t} />}
          </Bolha>
        )}
      </div>
      <Etiqueta t={t} de={M.curto - 0.05} cor={COR.ciano} tamanho={34} style={{left: 90, top: 700}}>✂️ curto</Etiqueta>
      <Etiqueta t={t} de={M.embaixo - 0.1} cor={COR.ciano} tamanho={34} style={{left: 90, top: 1130}}>⬆️ resumo escrito embaixo</Etiqueta>
      <Carimbo t={t} de={M.sabado + 0.3} cor={COR.verde} tamanho={46} rot={-5} style={centro(1250)}>✓ ÁUDIO + RESUMO</Carimbo>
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
        {linha(a, COR.amarelo, '💬', 'CONVERSAR', 'com cliente já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Fixe no perfil um post com preço, prazo e entrega.';
const LEGENDA_POST = 'Tudo o que você precisa saber antes de pedir 📌';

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
  {som: 'pop', em: 0.05, volume: 0.45},
  {som: 'pop', em: 0.35, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.audio0 - 0.05, volume: 0.45},
  {som: 'impacto', em: M.dois0 - 0.05, volume: 0.5},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.onibus - 0.1, volume: 0.45},
  {som: 'ding', em: M.perguntou + 0.2, volume: 0.35},
  {som: 'risco', em: M.fone - 0.1, volume: 0.45},
  {som: 'impacto', em: M.ouvir - 0.1, volume: 0.5},
  {som: 'whoosh_in', em: M.depois - 0.4, volume: 0.4},
  {som: 'pop', em: M.valor - 0.1, volume: 0.45},
  {som: 'impacto', em: M.novo - 0.15, volume: 0.45},
  {som: 'whoosh_in', em: M.ai - 0.4, volume: 0.4},
  {som: 'tique', em: M.deixa, volume: 0.4},
  {som: 'tique', em: M.deixa + 0.3, volume: 0.4},
  {som: 'impacto', em: M.esquece - 0.05, volume: 0.55},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.cliente1 - 0.1, volume: 0.4},
  {som: 'pop', em: M.procurar - 0.1, volume: 0.4},
  {som: 'pop', em: M.escrito - 0.1, volume: 0.5},
  {som: 'pop', em: M.preco - 0.1, volume: 0.4},
  {som: 'pop', em: M.prazo - 0.1, volume: 0.4},
  {som: 'pop', em: M.endereco0 - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.texto - 0.4, volume: 0.4},
  {som: 'pop', em: M.texto, volume: 0.45},
  {som: 'ding', em: M.segundos + 0.3, volume: 0.4},
  {som: 'impacto', em: M.quiser - 0.1, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.audio2 - 0.1, volume: 0.45},
  {som: 'ding', em: M.manda - 0.1, volume: 0.4},
  {som: 'risco', em: M.curto - 0.1, volume: 0.5},
  {som: 'pop', em: M.resumo - 0.1, volume: 0.45},
  {som: 'tecla', em: M.bolo, volume: 0.35},
  {som: 'tecla', em: M.bolo + 0.6, volume: 0.35},
  {som: 'tecla', em: M.bolo + 1.2, volume: 0.35},
  {som: 'pop', em: M.embaixo - 0.1, volume: 0.4},
  {som: 'impacto', em: M.sabado + 0.3, volume: 0.5},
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
    // Abre na conversa com o áudio de 2:07 (fora de cena, cobre o momento artificial em «cliente com»); a Luísa entra
    // em "áudio" e leva punch-in em "dois minutos". No CTA, o clipe aprovado do 015.
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.02, 1.05]},
    {de: M.dois0 - 0.05, modo: 'cheia', escala: [1.14, 1.2], punch: true},
    {de: T.meio, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'áudio': '#B04CFF', 'minutos.': COR.vermelho, 'esquece.': COR.vermelho, 'escrito.': COR.verde, 'curto': COR.ciano, 'resumo': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
