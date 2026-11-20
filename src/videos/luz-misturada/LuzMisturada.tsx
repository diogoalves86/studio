import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 079 · Seu bolo é branquinho, mas no vídeo ele sai amarelado, né?
// A câmera acerta a cor por uma luz só; lâmpada amarela + janela ao mesmo tempo a confundem (um lado azulado, o outro alaranjado).
// Dica 1: de dia, apaga a lâmpada e grava só com a janela. Dica 2: à noite, lâmpada branca ("luz do dia" na caixa).
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 078. Quarto, luzes e embalagem desenhados (ilustrativos).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const procura = em('procura');
const dia2 = em('dia', procura);
const ponte = em('e', dia2);
const M = {
  mas: em('mas'),
  branquinho: em('branquinho'),
  amarelado: em('amarelado'),
  acerta: em('acerta'),
  luz0: em('luz', T.meio),
  quando: em('quando'),
  lampada: em('lâmpada'),
  janela: em('janela'),
  confunde: em('confunde'),
  azulado: em('azulado'),
  alaranjado: em('alaranjado'),
  primeira,
  dia0: em('dia', primeira),
  apaga: em('apaga'),
  janela1: em('janela', primeira),
  segunda,
  noite: em('noite'),
  troca: em('troca'),
  branca: em('branca'),
  caixa: em('caixa'),
  procura,
  luz2: em('luz', procura),
  dia2,
  ponte,
  fazer: em('acertar', ponte),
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

// ---------- Peças do 079 (quarto, janela e lâmpada desenhados em CSS; ilustrativos) ----------

type Lampada = 'amarela' | 'branca' | 'apagada';
const LUZ: Record<Lampada, string> = {amarela: '#FFB347', branca: '#F4F8FF', apagada: '#4a4f5c'};

// Bolo branco em CSS. `azul` e `laranja` (0–1) tingem a metade esquerda e a direita.
const Bolo: React.FC<{azul?: number; laranja?: number; escala?: number}> = ({azul = 0, laranja = 0, escala = 1}) => {
  // Cada andar recebe a tinta por dentro (overflow hidden): a cor nunca sai do bolo.
  const andar = (left: number, top: number, w: number, h: number, raio: string, fundo: string) => (
    <div style={{position: 'absolute', left, top, width: w, height: h, borderRadius: raio, background: fundo, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: '50%', height: '100%', background: 'rgba(70,130,255,.55)', mixBlendMode: 'multiply', opacity: azul}} />
      <div style={{position: 'absolute', right: 0, top: 0, width: '50%', height: '100%', background: 'rgba(255,140,30,.6)', mixBlendMode: 'multiply', opacity: laranja}} />
    </div>
  );
  return (
    <div style={{position: 'relative', width: 380, height: 340, scale: String(escala)}}>
      {andar(60, 20, 260, 130, '30px 30px 14px 14px', 'linear-gradient(180deg, #FFFFFF, #F3EEE6)')}
      {andar(10, 140, 360, 170, '30px 30px 18px 18px', 'linear-gradient(180deg, #FFFFFF, #EFE9E0)')}
      <div style={{position: 'absolute', left: -20, top: 302, width: 420, height: 30, borderRadius: 99, background: '#CFC3B0'}} />
      {[80, 150, 230, 300].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 12, width: 14, height: 14, borderRadius: 99, background: '#F2B8C6'}} />)}
    </div>
  );
};

// Quarto: janela à esquerda (dia ou noite), lâmpada à direita, bolo no centro.
const Quarto: React.FC<{e: number; noite?: boolean; janelaLuz?: number; lampada?: Lampada; lampadaLuz?: number; azul?: number; laranja?: number; top?: number}> = ({e, noite = false, janelaLuz = 1, lampada = 'amarela', lampadaLuz = 1, azul = 0, laranja = 0, top = 520}) => {
  const cor = LUZ[lampada];
  const acesa = lampada !== 'apagada';
  return (
    <div style={{position: 'absolute', left: 90, top, width: 900, height: 760, borderRadius: 44, background: '#191B24', border: '8px solid #1b2340', overflow: 'hidden', opacity: e, scale: String(0.88 + 0.12 * e), boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
      {/* luz da janela (azulada) e luz da lâmpada */}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 12% 30%, rgba(110,170,255,.55), transparent 60%)', opacity: janelaLuz * (noite ? 0 : 1)}} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 86% 16%, ${cor}99, transparent 58%)`, opacity: acesa ? lampadaLuz : 0}} />
      {/* janela */}
      <div style={{position: 'absolute', left: 40, top: 60, width: 210, height: 300, borderRadius: 16, border: '10px solid #E8E2D6', background: noite ? 'linear-gradient(180deg, #0B1230, #1C2550)' : 'linear-gradient(180deg, #8EC9FF, #D8EEFF)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 95, top: 0, width: 10, height: 300, background: '#E8E2D6'}} />
        <div style={{position: 'absolute', left: 0, top: 140, width: 210, height: 10, background: '#E8E2D6'}} />
        <div style={{position: 'absolute', left: 130, top: 26, fontSize: 52}}>{noite ? '🌙' : '☀️'}</div>
      </div>
      {/* lâmpada pendurada */}
      <div style={{position: 'absolute', right: 120, top: 0, width: 6, height: 90, background: '#666'}} />
      <div style={{position: 'absolute', right: 78, top: 86, width: 90, height: 90, borderRadius: 99, background: cor, boxShadow: acesa ? `0 0 ${60 * lampadaLuz}px ${30 * lampadaLuz}px ${cor}AA` : 'none'}} />
      {/* bolo */}
      <div style={{position: 'absolute', left: 260, top: 350}}>
        <Bolo azul={azul} laranja={laranja} />
      </div>
    </div>
  );
};

// ---------- Abertura: ao vivo é branquinho (família 4, pergunta que cutuca) ----------

const A0 = M.mas;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={0.05} cor={COR.branco} tamanho={40} style={{position: 'relative'}}>👀 AO VIVO</Etiqueta>
      </div>
      <div style={{position: 'absolute', left: 350, top: 640, opacity: mola(t, 0.03, 12, 220)}}>
        <Bolo escala={1.2} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1130, display: 'flex', justifyContent: 'center'}}>
        <Etiqueta t={t} de={M.branquinho - 0.05} cor={COR.ciano} tamanho={44} style={{position: 'relative'}}>⚪ BRANQUINHO</Etiqueta>
      </div>
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio + 0.2) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  if (e <= 0.01) return null;
  const amarelo = t >= M.amarelado - 0.1;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: amarelo ? '#FFB347' : '#FFFFFF', fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#111', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        {amarelo ? '📱 NO VÍDEO: AMARELADO 🟠' : '📱 NO VÍDEO…'}
      </div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['☀️ DE DIA: SÓ A JANELA', '🌙 À NOITE: LUZ BRANCA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: uma luz só; lâmpada amarela + janela confundem; azulado × alaranjado ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const quarto = t >= M.quando - 0.15;
  const lamp = mola(t, M.lampada - 0.1, 12, 220);
  const jan = mola(t, M.janela - 0.1, 12, 220);
  const azul = interpolate(t, [M.azulado - 0.1, M.azulado + 0.3], [0, 1], clamp);
  const laranja = interpolate(t, [M.alaranjado - 0.1, M.alaranjado + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={st}>
      {!quarto ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', fontSize: 220, opacity: mola(t, T.meio + 0.05, 12, 220)}}>📱</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', justifyContent: 'center'}}>
            <Etiqueta t={t} de={M.acerta - 0.05} cor={COR.ciano} tamanho={38} style={{position: 'relative'}}>🎯 ACERTA A COR</Etiqueta>
          </div>
          {t >= M.luz0 - 0.1 && <Carimbo t={t} de={M.luz0 - 0.05} cor={COR.amarelo} tamanho={56} rot={-5} style={centro(950)}>💡 1 LUZ SÓ</Carimbo>}
        </>
      ) : (
        <>
          <Quarto e={mola(t, M.quando - 0.1, 12, 220)} janelaLuz={jan} lampadaLuz={lamp} azul={azul} laranja={laranja} top={480} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', gap: 16}}>
            <Etiqueta t={t} de={M.lampada - 0.05} cor={COR.amarelo} tamanho={30} style={{position: 'relative'}}>💡 LÂMPADA AMARELA</Etiqueta>
            {t >= M.janela - 0.1 && <Etiqueta t={t} de={M.janela - 0.05} cor={COR.ciano} tamanho={30} style={{position: 'relative'}}>🪟 JANELA</Etiqueta>}
          </div>
          {t >= M.confunde - 0.1 && t < M.azulado - 0.1 && <Carimbo t={t} de={M.confunde - 0.05} cor={COR.vermelho} tamanho={52} rot={-5} style={centro(1290)}>🤯 SE CONFUNDE</Carimbo>}
          {t >= M.azulado - 0.1 && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1290, display: 'flex', justifyContent: 'center', gap: 16}}>
              <Etiqueta t={t} de={M.azulado - 0.05} cor="#4C8DFF" tamanho={32} style={{position: 'relative'}}>🔵 AZULADO</Etiqueta>
              {t >= M.alaranjado - 0.1 && <Etiqueta t={t} de={M.alaranjado - 0.05} cor="#FF9A3C" tamanho={32} style={{position: 'relative'}}>🟠 ALARANJADO</Etiqueta>}
            </div>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: de dia, apaga a lâmpada e grava só com a janela ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const apagada = t >= M.apaga + 0.1;
  const limpa = interpolate(t, [M.janela1 - 0.1, M.janela1 + 0.4], [1, 0], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Quarto e={mola(t, M.primeira + 0.05, 12, 220)} lampada={apagada ? 'apagada' : 'amarela'} azul={apagada ? 0.35 * limpa : 1} laranja={apagada ? 0 : 1} top={560} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center', gap: 16}}>
        <Etiqueta t={t} de={M.dia0 - 0.05} cor={COR.amarelo} tamanho={32} style={{position: 'relative'}}>☀️ DE DIA</Etiqueta>
        {t >= M.apaga - 0.1 && <Etiqueta t={t} de={M.apaga - 0.05} cor={COR.cinza} tamanho={32} style={{position: 'relative'}}>💡 APAGA A LÂMPADA</Etiqueta>}
      </div>
      {t >= M.janela1 - 0.05 && <Carimbo t={t} de={M.janela1} cor={COR.verde} tamanho={50} rot={-4} style={centro(1460)}>✅ COR DE VERDADE</Carimbo>}
      <Toque t={t} de={M.apaga - 0.35} toque={M.apaga + 0.05} x={850} y={700} />
    </AbsoluteFill>
  );
};

// ---------- Dica 2: à noite, lâmpada branca ("luz do dia" na caixa) ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const caixaFase = t >= M.caixa - 0.15;
  const branca = t >= M.branca - 0.1;
  const neutro = interpolate(t, [M.branca - 0.1, M.branca + 0.35], [1, 0], clamp);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!caixaFase ? (
        <>
          <Quarto e={mola(t, M.segunda + 0.05, 12, 220)} noite lampada={branca ? 'branca' : 'amarela'} laranja={neutro} top={560} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center', gap: 16}}>
            <Etiqueta t={t} de={M.noite - 0.05} cor={COR.ciano} tamanho={32} style={{position: 'relative'}}>🌙 À NOITE</Etiqueta>
            {t >= M.troca - 0.1 && <Etiqueta t={t} de={M.troca - 0.05} cor={branca ? COR.verde : COR.amarelo} tamanho={32} style={{position: 'relative'}}>{branca ? '⚪ LÂMPADA BRANCA' : '🟠 → ⚪ TROCA'}</Etiqueta>}
          </div>
        </>
      ) : (
        <div style={{position: 'absolute', left: 230, top: 600, width: 620, height: 640, borderRadius: 30, background: 'linear-gradient(160deg, #FFFFFF, #E8EEF8)', border: '6px solid #C9D3E6', boxShadow: '0 40px 100px rgba(0,0,0,.6)', opacity: mola(t, M.caixa - 0.1, 12, 220), scale: String(0.85 + 0.15 * mola(t, M.caixa - 0.1, 12, 220)), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          <div style={{fontSize: 150}}>💡</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: '#1b2340'}}>LÂMPADA LED</div>
          <div style={{position: 'relative', padding: '10px 26px'}}>
            <div style={{position: 'absolute', left: 0, top: 6, bottom: 6, width: `${100 * interpolate(t, [M.luz2 - 0.1, M.luz2 + 0.35], [0, 1], clamp)}%`, background: 'rgba(62,198,255,.55)', borderRadius: 8}} />
            <div style={{position: 'relative', fontFamily: MONT, fontWeight: 900, fontSize: 64, color: '#0A1430'}}>LUZ DO DIA</div>
          </div>
          <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 24, color: '#778'}}>embalagem ilustrativa</div>
        </div>
      )}
      {caixaFase && t >= M.procura - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center'}}>
          <Etiqueta t={t} de={M.procura - 0.05} cor={COR.ciano} tamanho={34} style={{position: 'relative'}}>🔎 PROCURA NA CAIXA</Etiqueta>
        </div>
      )}
      {caixaFase && t >= M.dia2 - 0.05 && <Carimbo t={t} de={M.dia2} cor={COR.verde} tamanho={50} rot={-4} style={centro(1420)}>✅ ESSA</Carimbo>}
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
        {linha(a, COR.amarelo, '🎨', 'ACERTAR A LUZ', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Reels do bolo de ninho gravado na luz da janela. Domingo, 10h.';
const LEGENDA_POST = 'Bolo de ninho branquinho de verdade 🤍';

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
                <div style={{display: 'inline-block', marginTop: 12, padding: '8px 16px', borderRadius: 14, background: 'rgba(62,198,255,.16)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: COR.ciano, opacity: agenda, scale: String(interpolate(agenda, [0, 1], [1.5, 1]))}}>📅 domingo, 10h</div>
              )}
            </div>
          </div>
          <div style={{marginTop: 20, padding: '20px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: aprovado ? COR.marinho : COR.branco, background: aprovado ? COR.verde : COR.azul, opacity: mola(t, M.agenda, 12, 210)}}>
            {aprovado ? 'Agendado ✓ domingo, 10h' : 'Aprovar'}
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
  {som: 'whoosh_in', em: 0.03, volume: 0.35},
  {som: 'pop', em: 0.05, volume: 0.45},
  {som: 'pop', em: M.branquinho - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: A0, volume: 0.4},
  {som: 'impacto', em: M.amarelado - 0.1, volume: 0.35},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.acerta - 0.05, volume: 0.4},
  {som: 'impacto', em: M.luz0 - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.quando - 0.2, volume: 0.4},
  {som: 'pop', em: M.lampada - 0.05, volume: 0.4},
  {som: 'pop', em: M.janela - 0.05, volume: 0.4},
  {som: 'impacto', em: M.confunde - 0.05, volume: 0.45},
  {som: 'pop', em: M.azulado - 0.05, volume: 0.4},
  {som: 'pop', em: M.alaranjado - 0.05, volume: 0.4},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.dia0 - 0.05, volume: 0.4},
  {som: 'toque', em: M.apaga + 0.05, volume: 0.6},
  {som: 'ding', em: M.janela1, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.noite - 0.05, volume: 0.4},
  {som: 'pop', em: M.troca - 0.05, volume: 0.4},
  {som: 'ding', em: M.branca - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.caixa - 0.2, volume: 0.4},
  {som: 'risco', em: M.luz2 - 0.1, volume: 0.45},
  {som: 'impacto', em: M.dia2, volume: 0.45},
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

// Abre com o bolo ao vivo (fora de cena); a Luísa entra em «mas» com punch-in.
const ESTADOS: Config['estados'] = [
  {de: T.a, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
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
    // abertura: as etiquetas "AO VIVO / BRANQUINHO" já escrevem a fala
    [0, A0 - 0.05],
    // no gancho, o rótulo do topo resume a frase e a legenda cairia na boca
    [A0 - 0.05, T.meio],
    // o quarto e as etiquetas ocupam a área da legenda
    [M.quando - 0.15, M.primeira - 0.15],
    // dicas: o quarto, a caixa e as etiquetas ocupam a área da legenda; o que é dito está escrito
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'azulado,': '#4C8DFF', 'alaranjado.': '#FF9A3C', 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
