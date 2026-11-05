import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 049 · O próprio Instagram avisa: Reels com borda preta aparece menos.
// A central de ajuda do Instagram diz que mostra menos os Reels com borda, logo ou marca d'água; a borda mais comum é a
// faixa preta de quem grava deitado e posta no Reels. Quem já segue ainda vê; para gente nova, é recomendado menos.
// Dica 1: grava em pé. Dica 2: já gravou deitado? No editor, amplia com dois dedos até cobrir a tela, o que importa no
// meio. Ponte: o Digo Social é um site; "Acesse digosocial.com". CTA de seguir. Código-base: 048 capa na grade.

const T = TRECHOS;
const M = {
  instagram0: em('instagram'),
  reels0: em('reels'),
  borda0: em('borda'),
  aparece: em('aparece'),
  menos0: em('menos'),
  central: em('central'),
  mostra: em('mostra'),
  borda1: em('borda', T.meio),
  logo: em('logo'),
  marca: em('marca'),
  eA: em('e', em('dágua')),
  comum: em('comum'),
  grava0: em('grava', T.meio),
  celular: em('celular'),
  deitado: em('deitado'),
  posta: em('posta', T.meio),
  sobra: em('sobra'),
  cima: em('cima'),
  embaixo: em('embaixo'),
  quem: em('quem'),
  ve: em('vê'),
  gente: em('gente'),
  recomendado: em('recomendado'),
  primeira: em('primeira'),
  grava1: em('grava', em('primeira')),
  vertical: em('vertical'),
  comeco: em('começo'),
  inteira: em('inteira'),
  segunda: em('segunda'),
  gravado: em('gravado'),
  naoPosta: em('não', em('gravado')),
  editor: em('editor'),
  amplia: em('amplia'),
  dois: em('dois'),
  cobrir: em('cobrir'),
  meio2: em('meio', em('importa')),
  pronto: em('pronto'),
  cheia: em('cheia'),
  sem: em('sem', em('cheia')),
  ponte: em('e', em('preta', em('pronto'))),
  fazer: em('arrumar'),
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

// ---------- Peças comuns (iguais ao 048) ----------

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

// ---------- Peças do 049: o celular do Reels, o vídeo deitado e a faixa preta ----------

// Vídeo gravado deitado (16:9), ilustrativo: a confeiteira e o bolo.
const Cena169: React.FC<{w: number}> = ({w}) => (
  <div style={{position: 'relative', width: w, height: (w * 9) / 16, overflow: 'hidden', background: 'linear-gradient(135deg, #FFB347, #FF6F61)', flexShrink: 0}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: (w * 9) / 16 * 0.28, background: 'rgba(120,60,30,.35)'}} />
    <div style={{position: 'absolute', left: w * 0.12, top: w * 0.11, fontSize: w * 0.24, lineHeight: 1}}>👩🏾‍🍳</div>
    <div style={{position: 'absolute', left: w * 0.5, top: w * 0.17, fontSize: w * 0.2, lineHeight: 1}}>🎂</div>
  </div>
);

// Vídeo gravado em pé (9:16): o mesmo assunto, ocupando a tela toda.
const Cena916: React.FC<{w: number}> = ({w}) => {
  const h = (w * 16) / 9;
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: 'linear-gradient(170deg, #FFB347, #FF6F61)', flexShrink: 0}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h * 0.3, background: 'rgba(120,60,30,.35)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.2, textAlign: 'center', fontSize: w * 0.5, lineHeight: 1}}>👩🏾‍🍳</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.56, textAlign: 'center', fontSize: w * 0.36, lineHeight: 1}}>🎂</div>
    </div>
  );
};

// Tela do Reels no celular. `cobre` 0 → vídeo deitado com faixa preta; 1 → ampliado até cobrir a tela.
// `faixa` acende o contorno vermelho nas duas faixas; `empe` troca pelo vídeo gravado em pé.
const Celular: React.FC<{w: number; cobre?: number; faixa?: number; empe?: boolean; ui?: boolean}> = ({w, cobre = 0, faixa = 0, empe = false, ui = true}) => {
  const h = (w * 16) / 9;
  const vh = (w * 9) / 16;
  const esc = interpolate(cobre, [0, 1], [1, h / vh]);
  const barra = (h - vh) / 2;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.09, overflow: 'hidden', background: '#000', border: '6px solid #2A3352', boxShadow: '0 30px 80px rgba(0,0,0,.6)', flexShrink: 0}}>
      {empe ? (
        <Cena916 w={w} />
      ) : (
        <div style={{position: 'absolute', left: 0, top: barra, scale: String(esc)}}>
          <Cena169 w={w} />
        </div>
      )}
      {faixa > 0.01 && !empe && (
        <>
          <div style={{position: 'absolute', left: 8, right: 8, top: 8, height: barra * (1 - cobre) - 12, border: `5px dashed rgba(255,77,94,${faixa})`, borderRadius: 14}} />
          <div style={{position: 'absolute', left: 8, right: 8, bottom: 8, height: barra * (1 - cobre) - 12, border: `5px dashed rgba(255,77,94,${faixa})`, borderRadius: 14}} />
        </>
      )}
      {ui && (
        <>
          <div style={{position: 'absolute', right: w * 0.05, bottom: h * 0.16, display: 'flex', flexDirection: 'column', gap: w * 0.06, fontSize: w * 0.085}}>
            <span>🤍</span>
            <span>💬</span>
            <span>📤</span>
          </div>
          <div style={{position: 'absolute', left: w * 0.06, bottom: h * 0.05, display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: w * 0.1, height: w * 0.1, borderRadius: 99, background: 'linear-gradient(135deg, #FF8A5B, #E0487A)', border: '2px solid #fff'}} />
            <div style={{fontFamily: INTER, fontWeight: 700, fontSize: w * 0.06, color: '#fff'}}>sua.loja</div>
          </div>
        </>
      )}
    </div>
  );
};

const Fonte: React.FC<{t: number; de: number; top?: number}> = ({t, de, top = 1420}) => {
  const mola = useMola();
  const e = mola(t, de, 12, 200);
  return (
    <div style={{position: 'absolute', ...centro(top), opacity: e}}>
      <div style={{padding: '10px 20px', borderRadius: 14, background: 'rgba(8,16,44,.92)', border: '2px solid rgba(255,255,255,.25)', fontFamily: INTER, fontWeight: 700, fontSize: 24, color: COR.cinza}}>
        📌 Fonte: Central de Ajuda do Instagram
      </div>
    </div>
  );
};

// ---------- Abertura: o próprio Instagram avisa ----------

// A0/A1 saem do sincronia.md (ver CONFIG.estados): fora de cena até "Reels"; a Luísa fala "Reels com borda preta";
// volta o motion em "aparece menos".
const A0 = M.reels0 - 0.02;
const A1 = M.aparece - 0.05;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.1) return null;
  const parte2 = t >= A1 - 0.05;
  if (t >= A0 + 0.25 && !parte2) return null;
  const sai = parte2 ? 1 - prog(t, A1 - 0.05, 0.2) : prog(t, A0 - 0.05, 0.25);
  const W = 420;
  const cel = mola(t, 0, 12, 200);
  const menos = mola(t, M.menos0 - 0.05, 9, 260);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      {!parte2 && (
        <div style={{position: 'absolute', left: (1080 - W) / 2, top: 400, opacity: cel, scale: String(0.8 + 0.2 * cel)}}>
          <Celular w={W} faixa={prog(t, M.instagram0, 0.3)} />
        </div>
      )}
      {parte2 && (
        <>
          <div style={{position: 'absolute', left: (1080 - 340) / 2, top: 420, filter: `saturate(${1 - 0.6 * menos})`, opacity: 1 - 0.35 * menos}}>
            <Celular w={340} faixa={1} />
          </div>
          <div style={{position: 'absolute', ...centro(1130), opacity: mola(t, A1 + 0.05, 9, 260), scale: String(interpolate(mola(t, A1 + 0.05, 9, 260), [0, 1], [2, 1]))}}>
            <div style={{padding: '16px 34px', borderRadius: 26, background: COR.vermelho, fontFamily: MONT, fontWeight: 900, fontSize: 68, color: COR.branco, boxShadow: '0 0 60px rgba(255,77,94,.6)', whiteSpace: 'nowrap'}}>
              📉 APARECE {menos > 0.01 && <span style={{opacity: menos}}>MENOS</span>}
            </div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho (família 5, revelação): lupa e "o próprio Instagram avisa", sem alerta vermelho.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  const borda = t >= M.borda0 - 0.05;
  return (
    <div style={{position: 'absolute', ...centro(250), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco, whiteSpace: 'nowrap'}}>
        🔎 O INSTAGRAM AVISA{borda && <span style={{color: COR.amarelo}}>: BORDA ⬛</span>}
      </div>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📱 GRAVA EM PÉ', '🤏 AMPLIA ATÉ COBRIR'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): a central de ajuda do Instagram ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.eA - 0.15);
  if (!st) return null;
  const card = mola(t, M.central - 0.1, 12, 200);
  const titulo = mola(t, M.mostra - 0.1, 12, 200);
  const itens: [string, number, string][] = [
    ['⬛ com borda', M.borda1, COR.amarelo],
    ['🏷️ com logo', M.logo, COR.ciano],
    ['💧 com marca d’água', M.marca, COR.ciano],
  ];
  return (
    <AbsoluteFill style={st}>
      {card > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 470, padding: '30px 34px', borderRadius: 30, background: '#FFFFFF', opacity: card, translate: `0px ${(1 - card) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
          <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: '#5B6478', letterSpacing: 1}}>❓ CENTRAL DE AJUDA · INSTAGRAM</div>
          <div style={{height: 3, background: '#E3E6EE', margin: '18px 0 22px'}} />
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 42, lineHeight: 1.15, color: '#121735', opacity: titulo}}>
            O Instagram mostra <span style={{background: 'rgba(255,77,94,.25)', padding: '0 6px', borderRadius: 8}}>menos</span> os Reels:
          </div>
          <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14}}>
            {itens.map(([txt, de, cor]) => {
              const e = mola(t, de - 0.05, 11, 230);
              return (
                <div key={txt} style={{opacity: e, translate: `${(1 - e) * 60}px 0px`, fontFamily: INTER, fontWeight: 800, fontSize: 40, color: '#121735'}}>
                  <span style={{background: `linear-gradient(transparent 55%, ${cor}aa 55%)`, padding: '0 6px'}}>{txt}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <Fonte t={t} de={M.central} top={1190} />
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): a borda mais comum é a faixa preta do vídeo gravado deitado ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.eA - 0.15, M.quem - 0.15);
  if (!st) return null;
  const deitado = mola(t, M.celular - 0.1, 12, 200);
  const posta = prog(t, M.posta - 0.1, 0.4, suave);
  const faixa = prog(t, M.sobra - 0.05, 0.3);
  const W = 380;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.comum - 0.1} top={440} tamanho={50}>A BORDA <span style={{color: COR.amarelo}}>MAIS COMUM</span> 👇</Titulo>
      {posta < 0.99 && deitado > 0.01 && (
        <div style={{position: 'absolute', left: (1080 - 700) / 2, top: 640, opacity: deitado * (1 - posta), scale: String((0.8 + 0.2 * deitado) * (1 - 0.3 * posta))}}>
          <div style={{padding: 16, borderRadius: 40, background: '#2A3352', boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
            <div style={{borderRadius: 26, overflow: 'hidden', position: 'relative'}}>
              <Cena169 w={668} />
              <div style={{position: 'absolute', left: 22, top: 18, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: '#fff', opacity: Math.round(t * 2.5) % 2 ? 1 : 0.35}}>🔴 REC</div>
            </div>
          </div>
          <Etiqueta t={t} de={M.deitado - 0.05} cor={COR.amarelo} tamanho={34} style={{left: 200, top: 420, rotate: '-3deg'}}>📱↔️ CELULAR DEITADO</Etiqueta>
        </div>
      )}
      {posta > 0.01 && (
        <div style={{position: 'absolute', left: (1080 - W) / 2, top: 560, opacity: posta, scale: String(0.85 + 0.15 * posta)}}>
          <Celular w={W} faixa={faixa} />
        </div>
      )}
      <Etiqueta t={t} de={M.cima - 0.05} cor={COR.vermelho} tamanho={30} style={{left: 40, top: 640, rotate: '-4deg'}}>⬛ FAIXA PRETA</Etiqueta>
      <Etiqueta t={t} de={M.embaixo - 0.05} cor={COR.vermelho} tamanho={30} style={{left: 690, top: 1110, rotate: '4deg'}}>⬛ FAIXA PRETA</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (3): quem já segue ainda vê; para gente nova, recomendado menos ----------

const Porque3: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.quem - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const a = mola(t, M.quem - 0.1, 12, 200);
  const b = mola(t, M.gente - 0.1, 12, 200);
  const ve = t >= M.ve - 0.05;
  const cai = prog(t, M.recomendado - 0.1, 0.6, saida);
  const col = (e: number, cor: string, icone: string, nome: string, extra: React.ReactNode) => (
    <div style={{flex: 1, padding: '30px 22px', borderRadius: 30, ...caixa, border: `4px solid ${cor}`, opacity: e, translate: `0px ${(1 - e) * 80}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
      <div style={{fontSize: 96}}>{icone}</div>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.branco, textAlign: 'center', lineHeight: 1.1}}>{nome}</div>
      {extra}
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 70, right: 70, top: 470, display: 'flex', gap: 26}}>
        {col(a, ve ? COR.verde : 'rgba(255,255,255,.25)', '👥', 'QUEM JÁ TE SEGUE', (
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.verde, opacity: ve ? 1 : 0}}>✓ AINDA VÊ</div>
        ))}
        {col(b, cai > 0 ? COR.vermelho : 'rgba(255,255,255,.25)', '🆕', 'GENTE NOVA', (
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 10, height: 120}}>
            {[1, 0.75, 0.45, 0.2].map((v, i) => (
              <div key={i} style={{width: 34, borderRadius: 8, height: 120 * interpolate(cai, [0, 1], [1, v]), background: cai > 0 ? COR.vermelho : COR.ciano}} />
            ))}
          </div>
        ))}
      </div>
      <Carimbo t={t} de={M.recomendado - 0.05} cor={COR.vermelho} tamanho={50} rot={-5} style={centro(1110)}>📉 RECOMENDADO MENOS</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 1: grava em pé (o celular gira e o vídeo enche a tela) ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const cel = mola(t, M.grava1 - 0.1, 12, 200);
  const gira = prog(t, M.vertical - 0.15, 0.5, suave);
  const W = 340;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Titulo t={t} de={M.grava1 - 0.1} top={540} tamanho={56}>📱 GRAVA <span style={{color: COR.verde}}>EM PÉ</span></Titulo>
      {cel > 0.01 && (
        <div style={{position: 'absolute', left: (1080 - W) / 2, top: 650, opacity: cel, rotate: `${interpolate(gira, [0, 1], [-90, 0])}deg`, scale: String(interpolate(gira, [0, 1], [0.8, 1]))}}>
          {gira < 0.5 ? (
            <div style={{width: W, height: (W * 16) / 9, borderRadius: W * 0.09, background: '#000', border: '6px solid #2A3352', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
              <div style={{rotate: '90deg'}}><Cena169 w={(W * 16) / 9 - 12} /></div>
            </div>
          ) : (
            <Celular w={W} empe />
          )}
        </div>
      )}
      <Etiqueta t={t} de={M.vertical - 0.05} cor={COR.verde} tamanho={30} style={{left: 60, top: 760, rotate: '-4deg'}}>↕️ NA VERTICAL</Etiqueta>
      <Etiqueta t={t} de={M.comeco - 0.05} cor={COR.ciano} tamanho={30} style={{left: 620, top: 880, rotate: '4deg'}}>▶️ DESDE O COMEÇO</Etiqueta>
      <Carimbo t={t} de={M.inteira - 0.1} cor={COR.verde} tamanho={50} rot={-4} style={centro(1150)}>✓ TELA INTEIRA</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Dica 2: já gravou deitado? amplia com dois dedos até cobrir a tela ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const W = 340;
  const H = (W * 16) / 9;
  const cel = mola(t, M.gravado - 0.1, 12, 200);
  const editor = t >= M.editor - 0.1;
  const cobre = prog(t, M.amplia, Math.max(0.4, M.cobrir - M.amplia + 0.3), suave);
  const dedos = interpolate(cobre, [0, 1], [40, 150]);
  const saiNao = prog(t, M.editor - 0.15, 0.25);
  const meio = mola(t, M.meio2 - 0.1, 11, 220);
  const x0 = (1080 - W) / 2;
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Titulo t={t} de={M.gravado - 0.1} top={540} tamanho={50}>JÁ GRAVOU <span style={{color: COR.amarelo}}>DEITADO?</span></Titulo>
      {cel > 0.01 && (
        <div style={{position: 'absolute', left: x0, top: 640, opacity: cel, scale: String(0.85 + 0.15 * cel)}}>
          <Celular w={W} cobre={cobre} faixa={editor ? 1 - cobre : 1} ui={false} />
          {meio > 0.01 && (
            <div style={{position: 'absolute', left: W * 0.2, right: W * 0.2, top: H * 0.3, height: H * 0.4, border: `5px dashed ${COR.amarelo}`, borderRadius: 16, opacity: meio}} />
          )}
        </div>
      )}
      {editor && cobre < 1 && (
        <>
          <div style={{position: 'absolute', left: 540 - dedos - 30, top: 960 + dedos * 0.6 - 30, width: 60, height: 60, borderRadius: 99, background: 'rgba(255,255,255,.75)', border: `4px solid ${COR.ciano}`, opacity: mola(t, M.amplia - 0.15, 12, 200)}} />
          <div style={{position: 'absolute', left: 540 + dedos - 30, top: 960 - dedos * 0.6 - 30, width: 60, height: 60, borderRadius: 99, background: 'rgba(255,255,255,.75)', border: `4px solid ${COR.ciano}`, opacity: mola(t, M.amplia - 0.15, 12, 200)}} />
        </>
      )}
      <div style={{opacity: 1 - saiNao}}>
        <Carimbo t={t} de={M.naoPosta - 0.05} cor={COR.vermelho} tamanho={46} rot={-5} style={centro(1000)}>🚫 NÃO POSTA COM FAIXA</Carimbo>
      </div>
      <Etiqueta t={t} de={M.editor - 0.05} cor={COR.ciano} tamanho={28} style={{left: 40, top: 680, rotate: '-4deg'}}>✂️ EDITOR DO REELS</Etiqueta>
      <Etiqueta t={t} de={M.dois - 0.05} cor={COR.ciano} tamanho={30} style={{left: 720, top: 760, rotate: '4deg'}}>🤏 DOIS DEDOS</Etiqueta>
      <Etiqueta t={t} de={M.meio2 - 0.05} cor={COR.amarelo} tamanho={30} style={{left: 690, top: 1110, rotate: '3deg'}}>🎯 NO MEIO</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Fecho: tela cheia, sem faixa preta ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const e = mola(t, M.pronto - 0.1, 12, 200);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: (1080 - 360) / 2, top: 450, opacity: e, scale: String(0.85 + 0.15 * e)}}>
        <Celular w={360} empe />
      </div>
      <Carimbo t={t} de={M.cheia - 0.05} cor={COR.verde} tamanho={54} rot={-5} style={centro(1000)}>✓ TELA CHEIA</Carimbo>
      <Etiqueta t={t} de={M.sem - 0.05} cor={COR.verde} tamanho={32} style={{left: 0, right: 0, top: 1140, display: 'flex', justifyContent: 'center'}}>⬛ SEM FAIXA PRETA ✓</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- Ponte: arrumar o vídeo já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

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
        {linha(a, COR.amarelo, '🎬', 'ARRUMAR O VÍDEO', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o Reels do bolo de pote na quinta, 19h.';
const LEGENDA_POST = 'Bolo de pote saindo do forno agora 🧁 (encomendas abertas!)';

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
  // Abertura: o celular com a faixa preta, a Luísa e o "aparece menos"
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'risco', em: M.instagram0, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'pop', em: M.borda0 - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: A1 - 0.27, volume: 0.45},
  {som: 'impacto', em: A1 + 0.05, volume: 0.6},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'pop', em: M.central - 0.1, volume: 0.4},
  {som: 'risco', em: M.borda1 - 0.05, volume: 0.45},
  {som: 'risco', em: M.logo - 0.05, volume: 0.4},
  {som: 'risco', em: M.marca - 0.05, volume: 0.4},
  {som: 'swoosh', em: M.eA - 0.3, volume: 0.35},
  {som: 'pop', em: M.comum - 0.1, volume: 0.4},
  {som: 'pop', em: M.deitado - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.posta - 0.1, volume: 0.4},
  {som: 'risco', em: M.cima - 0.05, volume: 0.45},
  {som: 'risco', em: M.embaixo - 0.05, volume: 0.45},
  {som: 'swoosh', em: M.quem - 0.3, volume: 0.35},
  {som: 'ding', em: M.ve - 0.05, volume: 0.4},
  {som: 'pop', em: M.gente - 0.1, volume: 0.4},
  {som: 'impacto', em: M.recomendado - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'whoosh_in', em: M.vertical - 0.15, volume: 0.45},
  {som: 'pop', em: M.comeco - 0.05, volume: 0.4},
  {som: 'ding', em: M.inteira - 0.1, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.gravado - 0.1, volume: 0.4},
  {som: 'impacto', em: M.naoPosta - 0.05, volume: 0.45},
  {som: 'pop', em: M.editor - 0.05, volume: 0.4},
  {som: 'whoosh_in', em: M.amplia - 0.1, volume: 0.45},
  {som: 'pop', em: M.dois - 0.05, volume: 0.4},
  {som: 'ding', em: M.meio2 - 0.05, volume: 0.45},
  // Fecho
  {som: 'swoosh', em: M.pronto - 0.15, volume: 0.4},
  {som: 'impacto', em: M.cheia - 0.05, volume: 0.5},
  {som: 'pop', em: M.sem - 0.05, volume: 0.4},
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
    // Abre com o celular e a faixa preta (fora de cena); a Luísa fala "Reels com borda preta" em tela cheia, com
    // punch-in; volta o motion em "aparece menos".
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.12, 1.18], punch: true},
    {de: A1, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    [A1, T.meio],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'borda': COR.vermelho, 'preta': COR.vermelho, 'menos.': COR.vermelho, 'borda,': COR.amarelo, 'deitado,': COR.amarelo, 'preta.': COR.vermelho, 'menos': COR.vermelho, 'pé.': COR.verde, 'vertical': COR.verde, 'inteira.': COR.verde, 'amplia': COR.ciano, 'cobrir': COR.ciano, 'meio.': COR.amarelo, 'cheia,': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
