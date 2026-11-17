import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 070 · Mesmo vídeo, mesma pessoa. Só mudou um botão antes de gravar.
// No primeiro, mensagem no meio da fala (vibrou, apitou, notificação na tela); uma ligação pode cortar a gravação.
// Dica 1: antes de gravar, liga o Não perturbe. Dica 2: confere bateria e espaço (memória cheia para a gravação).
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 068. Telas recriadas (ilustrativas).

const T = TRECHOS;
const cheia = em('cheia');
const sozinha = em('sozinha');
const ponte = em('e', sozinha);
const M = {
  mesmo0: em('mesmo'),
  mesma: em('mesma'),
  so: em('só'),
  um: em('um'),
  antes0: em('antes'),
  botao: em('botão'),
  primeiro: em('primeiro', T.meio - 0.01),
  mensagem: em('mensagem'),
  vibrou: em('vibrou'),
  apitou: em('apitou'),
  notificacao: em('notificação'),
  tela: em('tela'),
  ligacao: em('ligação'),
  cortar: em('cortar'),
  primeira: em('primeira'),
  antes1: em('antes', em('primeira')),
  perturbe: em('perturbe'),
  desce: em('desce'),
  toca: em('toca'),
  pronto: em('pronto'),
  interrompe: em('interrompe'),
  segunda: em('segunda', T.meio - 0.01),
  bateria: em('bateria'),
  espaco: em('espaço'),
  memoria: em('memória'),
  cheia,
  para: em('para', cheia),
  sozinha,
  ponte,
  fazer: em('preparar', ponte),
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

// ---------- Peças do 070 (telas recriadas, ilustrativas) ----------

// Celular gravando: `tremor` (0–1) faz vibrar; `children` vai por cima da tela.
const Gravando: React.FC<{t: number; e: number; left: number; width: number; top: number; height?: number; tremor?: number; children?: React.ReactNode}> = ({t, e, left, width, top, height = 620, tremor = 0, children}) => (
  <div style={{position: 'absolute', left, width, top, height, borderRadius: 44, border: '8px solid #1C2440', background: 'linear-gradient(170deg, #2C4A7A, #101C38)', overflow: 'hidden', opacity: e, scale: String(0.8 + 0.2 * e), translate: `${tremor * Math.sin(t * 70) * 10}px 0px`, rotate: `${tremor * Math.sin(t * 55) * 2}deg`, boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
    <div style={{position: 'absolute', left: 22, top: 22, display: 'flex', alignItems: 'center', gap: 10, padding: '6px 14px', borderRadius: 14, background: 'rgba(0,0,0,.55)', fontFamily: MONT, fontWeight: 900, fontSize: 26, color: '#fff'}}>
      <div style={{width: 18, height: 18, borderRadius: 99, background: COR.vermelho, opacity: Math.round(t * 2) % 2 ? 1 : 0.3}} /> REC
    </div>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 190, translate: `0px ${Math.sin(t * 5) * 6}px`}}>👩🏾‍🍳</div>
    {children}
  </div>
);

// Notificação que desce no topo da tela do celular.
const Banner: React.FC<{e: number; icone: string; texto: string; cor?: string}> = ({e, icone, texto, cor = '#fff'}) => {
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 16, right: 16, top: 80, display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px', borderRadius: 22, background: cor, opacity: e, translate: `0px ${(1 - e) * -140}px`, boxShadow: '0 12px 30px rgba(0,0,0,.4)', zIndex: 3}}>
      <div style={{fontSize: 40}}>{icone}</div>
      <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.marinho, lineHeight: 1.2}}>{texto}</div>
    </div>
  );
};

// ---------- Abertura: dois celulares, mesmo vídeo (família 7, contraste) ----------

// A0 = quando a Luísa entra em tela cheia. O sincronia.md marca 2,76–4,31 s como artificial («um botão», «botão antes»,
// «gravar»): a partir de «um» o gancho termina em motion (Pulo).
const A0 = M.mesma;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const ban = mola(t, 0.3, 11, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Etiqueta t={t} de={0.02} cor={COR.ciano} tamanho={38} style={centro(290)}>🔁 MESMO VÍDEO</Etiqueta>
      <Gravando t={t} e={mola(t, 0.03, 12, 220)} left={70} width={440} top={430} height={600} tremor={prog(t, 0.35, 0.1) * (1 - prog(t, 0.9, 0.15))}>
        <Banner e={ban} icone="💬" texto="Cliente: tem bolo hoje?" />
      </Gravando>
      <Gravando t={t} e={mola(t, 0.08, 12, 220)} left={570} width={440} top={430} height={600} />
    </AbsoluteFill>
  );
};

const Pulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.um - 0.12 || t >= T.meio + 0.25) return null;
  const o = prog(t, M.um - 0.12, 0.1) * (1 - prog(t, T.meio, 0.22));
  const b = mola(t, M.botao - 0.1, 10, 240);
  const aperta = interpolate(t, [M.botao + 0.1, M.botao + 0.18, M.botao + 0.3], [1, 0.86, 1], clamp);
  return (
    <AbsoluteFill style={{opacity: o, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden', zIndex: 3}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', opacity: b, scale: String((0.5 + 0.5 * b) * aperta)}}>
        <div style={{width: 340, height: 340, borderRadius: 99, background: t >= M.botao + 0.2 ? 'radial-gradient(circle at 40% 35%, #9B85FF, #5B3FE0)' : 'radial-gradient(circle at 40% 35%, #3A4466, #1C2440)', border: '10px solid rgba(255,255,255,.85)', boxShadow: t >= M.botao + 0.2 ? '0 0 90px rgba(123,97,255,.8)' : '0 20px 60px rgba(0,0,0,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 60, color: '#fff'}}>UM<br />BOTÃO</div>
      </div>
      <Toque t={t} de={M.botao - 0.25} toque={M.botao + 0.1} x={560} y={760} />
      <Etiqueta t={t} de={M.antes0 - 0.1} cor={COR.ciano} tamanho={40} style={centro(1020)}>⏱️ ANTES DE GRAVAR</Etiqueta>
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
        {t >= M.botao - 0.1 ? '🔘 SÓ MUDOU UM BOTÃO' : '🔁 MESMO VÍDEO, MESMA PESSOA'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🌙 NÃO PERTURBE', '🔋 BATERIA E ESPAÇO'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: a mensagem no meio da fala; a ligação corta ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fB = t >= M.ligacao - 0.15;
  return (
    <AbsoluteFill style={st}>
      {!fB && (
        <>
          <Etiqueta t={t} de={M.primeiro - 0.1} cor={COR.vermelho} tamanho={34} style={centro(290)}>1️⃣ NO PRIMEIRO</Etiqueta>
          <Gravando t={t} e={mola(t, T.meio + 0.05, 12, 220)} left={250} width={580} top={400} tremor={prog(t, M.vibrou - 0.05, 0.1) * (1 - prog(t, M.apitou + 0.2, 0.2))}>
            <Banner e={mola(t, M.mensagem - 0.1, 11, 220)} icone="💬" texto="Cliente: oi! tem bolo de pote hoje?" />
          </Gravando>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1060, display: 'flex', justifyContent: 'center', gap: 14}}>
            <Etiqueta t={t} de={M.vibrou - 0.1} cor={COR.vermelho} tamanho={32} style={{position: 'relative'}}>📳 vibrou</Etiqueta>
            <Etiqueta t={t} de={M.apitou - 0.1} cor={COR.vermelho} tamanho={32} style={{position: 'relative'}}>🔔 PLIM!</Etiqueta>
            <Etiqueta t={t} de={M.tela - 0.1} cor={COR.vermelho} tamanho={32} style={{position: 'relative'}}>📲 na tela</Etiqueta>
          </div>
        </>
      )}
      {fB && (
        <>
          <div style={{position: 'absolute', left: 250, right: 250, top: 400, height: 620, borderRadius: 44, border: '8px solid #1C2440', background: 'linear-gradient(170deg, #1E2A2A, #0B1414)', overflow: 'hidden', opacity: mola(t, M.ligacao - 0.1, 12, 220), boxShadow: '0 30px 80px rgba(0,0,0,.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 90, gap: 14}}>
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 28, color: COR.cinza}}>ligação recebida…</div>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: '#fff'}}>Tia Cida</div>
            <div style={{fontSize: 120, marginTop: 30, rotate: `${Math.sin(t * 30) * 12}deg`}}>📞</div>
            <div style={{display: 'flex', gap: 80, marginTop: 50}}>
              <div style={{width: 100, height: 100, borderRadius: 99, background: COR.vermelho}} />
              <div style={{width: 100, height: 100, borderRadius: 99, background: COR.verde}} />
            </div>
          </div>
          <Carimbo t={t} de={M.cortar - 0.05} cor={COR.vermelho} tamanho={52} rot={-6} style={centro(1080)}>⏹ GRAVAÇÃO CORTADA</Carimbo>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: Não perturbe antes de gravar ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const painel = mola(t, M.desce - 0.1, 12, 220);
  const ligado = t >= M.toca + 0.15;
  const pop = mola(t, M.toca + 0.15, 9, 260);
  const tile = (ic: string, nome: string, on: boolean, destaque: boolean) => (
    <div key={nome} style={{height: 170, borderRadius: 30, background: on ? '#7B61FF' : 'rgba(255,255,255,.12)', border: destaque ? `4px solid ${on ? '#fff' : COR.amarelo}` : '4px solid transparent', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 26px', gap: 10, scale: String(destaque && on ? 0.92 + 0.08 * pop : 1)}}>
      <div style={{fontSize: 56}}>{ic}</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#fff'}}>{nome}</div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.antes1 - 0.1} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>⏱️ antes de gravar</Etiqueta>
      </div>
      <div style={{position: 'absolute', left: 110, right: 110, top: 560, padding: 26, borderRadius: 40, background: 'rgba(20,24,40,.96)', border: '3px solid rgba(255,255,255,.12)', opacity: painel, translate: `0px ${(1 - painel) * -160}px`, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
        {tile('📶', 'Wi-Fi', true, false)}
        {tile('🔦', 'Lanterna', false, false)}
        {tile('🌙', ligado ? 'Não perturbe ✓' : 'Não perturbe', ligado, t >= M.perturbe - 0.1)}
        {tile('✈️', 'Avião', false, false)}
      </div>
      <Toque t={t} de={M.desce + 0.2} toque={M.toca + 0.1} x={260} y={840} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1060, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.interrompe - 0.1} cor={COR.verde} tamanho={36} style={{position: 'relative'}}>🔕 nada te interrompe</Etiqueta>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: bateria e espaço ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const barra = (e: number, ic: string, nome: string, valor: number, cor: string, texto: string, top: number) => (
    <div style={{position: 'absolute', left: 110, right: 110, top, padding: 28, borderRadius: 30, ...caixa, border: `4px solid ${cor}`, opacity: e, translate: `${(1 - e) * -120}px 0px`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{fontSize: 56}}>{ic}</div>
        <div style={{flex: 1, fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#fff'}}>{nome}</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: cor}}>{texto}</div>
      </div>
      <div style={{marginTop: 18, height: 34, borderRadius: 99, background: 'rgba(255,255,255,.12)', overflow: 'hidden'}}>
        <div style={{width: `${valor * 100}%`, height: '100%', borderRadius: 99, background: cor}} />
      </div>
    </div>
  );
  const bat = mola(t, M.bateria - 0.1, 12, 220);
  const esp = mola(t, M.espaco - 0.1, 12, 220);
  const enche = suave(prog(t, M.memoria - 0.1, 0.5));
  const corEsp = enche > 0.5 ? COR.vermelho : COR.amarelo;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {barra(bat, '🔋', 'Bateria', 0.85 * bat, COR.verde, `${Math.round(85 * bat)}%`, 580)}
      {barra(esp, '💾', 'Espaço', 0.6 + 0.39 * enche, corEsp, enche > 0.5 ? 'CHEIA' : 'livre?', 820)}
      <Carimbo t={t} de={M.para - 0.05} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1080)}>⏹ PAROU DE GRAVAR</Carimbo>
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
        {linha(a, COR.amarelo, '📱', 'PREPARAR O CELULAR', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels dos bastidores da cozinha. Sábado, 10h.';
const LEGENDA_POST = 'Um dia de produção aqui na cozinha 🎂';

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
      <Pulo t={t} />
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
  {som: 'whoosh_in', em: 0.03, volume: 0.35},
  {som: 'ding', em: 0.3, volume: 0.35},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.45},
  {som: 'whoosh_in', em: M.um - 0.3, volume: 0.4},
  {som: 'toque', em: M.botao + 0.1, volume: 0.6},
  {som: 'pop', em: M.antes0 - 0.1, volume: 0.4},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'ding', em: M.mensagem - 0.05, volume: 0.45},
  {som: 'risco', em: M.vibrou - 0.1, volume: 0.4},
  {som: 'ding', em: M.apitou - 0.05, volume: 0.5},
  {som: 'pop', em: M.tela - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.ligacao - 0.2, volume: 0.4},
  {som: 'impacto', em: M.cortar - 0.05, volume: 0.55},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.antes1 - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.desce - 0.15, volume: 0.45},
  {som: 'toque', em: M.toca + 0.1, volume: 0.6},
  {som: 'ding', em: M.toca + 0.2, volume: 0.45},
  {som: 'pop', em: M.interrompe - 0.1, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.bateria - 0.1, volume: 0.4},
  {som: 'pop', em: M.espaco - 0.1, volume: 0.4},
  {som: 'risco', em: M.memoria, volume: 0.4},
  {som: 'impacto', em: M.para - 0.05, volume: 0.55},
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
    // Abre com os dois celulares gravando (fora de cena); a Luísa entra com punch-in (A0, ver sincronia.md).
    // No CTA, o clipe aprovado do 015 (momentos artificiais fora da janela em tela cheia).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.12, 1.18], punch: true},
    {de: M.um - 0.05, modo: 'fora'},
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
  corEspecial: {'mensagem': COR.vermelho, 'cortar': COR.vermelho, 'perturbe.': COR.verde, 'interrompe.': COR.verde, 'cheia,': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
