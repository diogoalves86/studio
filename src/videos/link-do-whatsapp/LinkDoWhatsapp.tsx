import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 084 · Seu cliente toca no link do seu WhatsApp e não manda nada. E a culpa não é dele.
// Porquê: o link abre uma conversa em branco; a pessoa não sabe o que escrever, fica sem graça de mandar só "oi" e fecha.
// Dica 1: link com mensagem pronta (o próprio WhatsApp ensina: no fim do link entra o texto).
// Dica 2: deixa a frase pela metade ("quero encomendar pro dia…"): ela só completa a data e manda.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 083. Telas recriadas (ilustrativas).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const data = em('data', segunda);
const manda = em('manda', data);
const ponte = em('e', manda);
const M = {
  cliente0: em('cliente'),
  toca0: em('toca'),
  nada0: em('nada'),
  culpa0: em('culpa'),
  nao1: em('não', em('culpa')),
  dele0: em('dele'),
  branco0: em('branco'),
  escrever0: em('escrever'),
  graca0: em('graça'),
  oi0: em('oi', T.meio),
  fecha0: em('fecha'),
  primeira,
  cria: em('cria'),
  ensina: em('ensina'),
  fim1: em('fim', em('ensina')),
  texto0: em('texto', em('ensina')),
  ai: em('aí'),
  escrita: em('escrita'),
  oi1: em('oi', em('escrita')),
  pedido: em('pedido'),
  segunda,
  frase: em('frase'),
  metade: em('metade'),
  quero: em('quero', em('tipo')),
  assim: em('assim'),
  data,
  manda,
  ponte,
  fazer: em('atender', ponte),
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

// ---------- Peças do 084 (WhatsApp recriado; ilustrativo) ----------

// Celular com uma conversa do WhatsApp aberta. `campo` = texto no campo de mensagem; `balao` = mensagem enviada.
const Zap: React.FC<{e: number; top?: number; campo?: string; cursor?: boolean; balao?: string; t: number; brilho?: boolean}> = ({e, top = 470, campo = '', cursor, balao, t, brilho}) => (
  <div style={{position: 'absolute', left: 250, top, width: 580, height: 780, borderRadius: 50, transformOrigin: '50% 0%', scale: '1.2', border: '10px solid #1b2340', background: '#0B141A', overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 90}px`, boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
    <div style={{height: 110, background: '#1F2C34', display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px'}}>
      <div style={{width: 64, height: 64, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36}}>🧁</div>
      <div>
        <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#E9EDEF'}}>Doces da Ana</div>
        <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 22, color: '#8696A0'}}>online</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 110, bottom: 110, backgroundImage: 'radial-gradient(rgba(255,255,255,.04) 2px, transparent 2px)', backgroundSize: '26px 26px'}}>
      {balao && (
        <div style={{position: 'absolute', right: 22, bottom: 30, maxWidth: 420, padding: '16px 20px', borderRadius: 18, background: '#005C4B', fontFamily: INTER, fontWeight: 600, fontSize: 28, lineHeight: 1.3, color: '#E9EDEF'}}>
          {balao} <span style={{fontSize: 22, color: '#53BDEB'}}>✓✓</span>
        </div>
      )}
    </div>
    <div style={{position: 'absolute', left: 16, right: 16, bottom: 18, display: 'flex', gap: 12, alignItems: 'flex-end'}}>
      <div style={{flex: 1, minHeight: 76, padding: '18px 24px', borderRadius: 38, background: '#2A3942', fontFamily: INTER, fontWeight: 600, fontSize: 27, lineHeight: 1.3, color: campo ? '#E9EDEF' : '#8696A0'}}>
        {campo || 'Mensagem'}
        {cursor && <Cursor t={t} />}
      </div>
      <div style={{width: 76, height: 76, borderRadius: 99, background: '#00A884', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, boxShadow: brilho ? '0 0 40px #2EE59D' : 'none', scale: brilho ? String(1.05 + 0.05 * Math.sin(t * 10)) : '1'}}>{campo ? '➤' : '🎤'}</div>
    </div>
  </div>
);

// ---------- Abertura: toca no link e não manda nada ----------

const A0 = em('a', T.a); // a Luísa entra em «a culpa» (o «E» sai acelerado no clipe: 3,66–3,89 s)
const A1 = em('é', em('culpa')) - 0.03; // «não é dele» acelerado (1,6–2,4×): motion em tela cheia

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const perfil = mola(t, 0.03, 12, 220) * (1 - prog(t, M.toca0 + 0.25, 0.2));
  const zap = mola(t, M.toca0 + 0.3, 12, 220);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      {perfil > 0.01 && (
        <div style={{position: 'absolute', left: 170, right: 170, top: 560, padding: 36, borderRadius: 40, background: '#fff', opacity: perfil, scale: String(0.9 + 0.1 * perfil)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{width: 120, height: 120, borderRadius: 99, background: 'linear-gradient(135deg,#FFB347,#FF5E9C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64}}>🧁</div>
            <div>
              <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 36, color: '#111'}}>doces.da.ana</div>
              <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 26, color: '#555'}}>Bolos e doces sob encomenda</div>
            </div>
          </div>
          <div style={{marginTop: 26, padding: '18px 22px', borderRadius: 18, background: t >= M.toca0 ? '#DCF8C6' : '#F0F2F5', fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#0B7A55'}}>🔗 Pedidos no WhatsApp</div>
        </div>
      )}
      <Toque t={t} de={M.cliente0 - 0.1} toque={M.toca0} x={540} y={900} />
      {zap > 0.01 && <Zap e={zap} t={t} cursor top={440} />}
      {t >= M.nada0 - 0.1 && <Carimbo t={t} de={M.nada0 - 0.05} cor={COR.vermelho} tamanho={56} rot={-6} style={centro(330)}>😶 NÃO MANDOU NADA</Carimbo>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= A1 + 0.1) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, A1 - 0.05, 0.12));
  const risco = interpolate(t, [M.nao1 - 0.05, M.nao1 + 0.25], [0, 1], {...clamp});
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{position: 'relative', padding: '14px 28px', borderRadius: 24, background: COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        🙅 CULPA DO CLIENTE?
        <div style={{position: 'absolute', left: 20, top: '50%', height: 8, width: `${risco * 92}%`, background: COR.vermelho, borderRadius: 4}} />
      </div>
    </div>
  );
};

// «não é dele»: boca acelerada no clipe → motion em tela cheia com a conversa vazia.
const NaoEDele: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A1 - 0.12 || t >= T.meio + 0.3) return null;
  const e = mola(t, A1 - 0.1, 12, 230);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', opacity: Math.min(1, e * 2) * (1 - prog(t, T.meio - 0.1, 0.25))}}>
      <div style={{scale: String(0.92 + 0.08 * e)}}><Zap e={1} t={t} cursor top={440} /></div>
      <Carimbo t={t} de={M.dele0 - 0.1} cor={COR.amarelo} tamanho={48} rot={-5} style={centro(320)}>🙅 NÃO É CULPA DELE</Carimbo>
    </AbsoluteFill>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🔗 MENSAGEM PRONTA', '✍️ FRASE PELA METADE'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: conversa em branco ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const e = mola(t, T.meio + 0.05, 12, 220);
  // "oi" digitado e apagado
  const oi = t >= M.oi0 - 0.1 && t < M.oi0 + 0.55 ? (t < M.oi0 + 0.3 ? 'oi' : 'o') : '';
  const fecha = interpolate(t, [M.fecha0 - 0.05, M.fecha0 + 0.4], [0, 1], {...clamp});
  return (
    <AbsoluteFill style={st}>
      <div style={{translate: `0px ${fecha * 1300}px`, rotate: `${fecha * 8}deg`}}>
        <Zap e={e} t={t} campo={oi} cursor={fecha < 0.1} top={400} />
      </div>
      {t >= M.branco0 - 0.1 && t < M.escrever0 - 0.1 && <Etiqueta t={t} de={M.branco0 - 0.05} cor={COR.cinza} tamanho={40} style={centro(300)}>⬜ CONVERSA EM BRANCO</Etiqueta>}
      {t >= M.escrever0 - 0.1 && t < M.graca0 - 0.1 && <Carimbo t={t} de={M.escrever0 - 0.05} cor={COR.amarelo} tamanho={52} rot={-4} style={centro(1385)}>❓ ESCREVO O QUÊ?</Carimbo>}
      {t >= M.graca0 - 0.1 && t < M.fecha0 - 0.05 && <Carimbo t={t} de={M.graca0 - 0.05} cor={COR.amarelo} tamanho={48} rot={4} style={centro(1385)}>😳 SÓ “OI”? SEM GRAÇA…</Carimbo>}
      {t >= M.fecha0 - 0.05 && <Carimbo t={t} de={M.fecha0} cor={COR.vermelho} tamanho={64} rot={-6} style={centro(800)}>🚪 FECHOU</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: link com mensagem pronta ----------

const MSG = 'Oi! Vim do Instagram e quero fazer um pedido.';

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const link = mola(t, M.cria - 0.1, 12, 220);
  const texto = t >= M.texto0 - 0.1;
  const abre = t >= M.escrita - 0.25;
  const zap = mola(t, M.escrita - 0.2, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!abre && link > 0.01 && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 620, padding: 34, borderRadius: 34, ...caixa, opacity: link, translate: `0px ${(1 - link) * 60}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.ciano, letterSpacing: 2}}>🔗 SEU LINK</div>
          <div style={{marginTop: 18, fontFamily: 'Menlo, monospace', fontWeight: 700, fontSize: 40, lineHeight: 1.35, color: COR.branco, wordBreak: 'break-all'}}>
            wa.me/55119XXXXXXXX
            {texto && <span style={{color: COR.verde, background: 'rgba(46,229,157,.14)', borderRadius: 8}}>{digitar(t, M.texto0 - 0.05, M.ai - 0.1, '?text=Oi!%20Vim%20do%20Instagram…')}</span>}
          </div>
          {t >= M.fim1 - 0.1 && <div style={{marginTop: 18, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: COR.verde}}>👆 no fim do link, entra o texto</div>}
        </div>
      )}
      {!abre && t >= M.ensina - 0.15 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center', opacity: mola(t, M.ensina - 0.1, 12, 220)}}>
          <div style={{padding: '12px 22px', borderRadius: 16, background: 'rgba(8,16,44,.95)', border: '3px solid rgba(255,255,255,.3)', fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.branco}}>📰 Fonte: Central de Ajuda do WhatsApp · “Conversa com um clique”</div>
        </div>
      )}
      {abre && <Zap e={zap} t={t} top={420} campo={digitar(t, M.oi1 - 0.05, M.pedido + 0.3, MSG)} cursor brilho={t >= M.pedido + 0.3} />}
      {abre && t < M.oi1 - 0.1 && <Carimbo t={t} de={M.escrita - 0.1} cor={COR.verde} tamanho={48} rot={-4} style={centro(300)}>✍️ JÁ ABRE ESCRITA</Carimbo>}
      {t >= M.pedido + 0.3 && <Carimbo t={t} de={M.pedido + 0.3} cor={COR.verde} tamanho={50} rot={-4} style={centro(300)}>✓ É SÓ TOCAR EM ENVIAR</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: a frase pela metade ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const zap = mola(t, M.frase - 0.1, 12, 220);
  const base = digitar(t, M.quero - 0.05, M.assim - 0.1, 'Quero encomendar pro dia ');
  const completa = t >= M.data - 0.1;
  const dia = completa ? digitar(t, M.data - 0.1, M.data + 0.4, 'sábado, 28 🎂') : '';
  const enviado = t >= M.manda - 0.05;
  const branco = Math.round(t * 3) % 2 ? '____' : '___';
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Zap e={zap} t={t} top={540} campo={enviado ? '' : base ? base + (completa ? dia : branco) : ''} cursor={!enviado} balao={enviado ? 'Quero encomendar pro dia sábado, 28 🎂' : undefined} />
      {t >= M.metade - 0.1 && t < M.data - 0.1 && <Carimbo t={t} de={M.metade - 0.05} cor={COR.amarelo} tamanho={46} rot={-4} style={centro(1500)}>✍️ FALTA SÓ A DATA</Carimbo>}
      {t >= M.data - 0.1 && t < M.manda - 0.05 && <Carimbo t={t} de={M.data - 0.05} cor={COR.ciano} tamanho={46} rot={4} style={centro(1500)}>📅 ELA COMPLETA</Carimbo>}
      {enviado && <Carimbo t={t} de={M.manda} cor={COR.verde} tamanho={56} rot={-5} style={centro(1500)}>✓ MANDOU!</Carimbo>}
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
        {linha(a, COR.amarelo, '💬', 'ATENDER CLIENTE', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post do link: “toca e já manda o seu pedido”. Sexta, 19h.';
const LEGENDA_POST = 'Encomenda em 1 toque: o link já manda a mensagem pronta 👉';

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
      <NaoEDele t={t} />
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
  {som: 'toque', em: M.toca0, volume: 0.6},
  {som: 'whoosh_in', em: M.toca0 + 0.05, volume: 0.4},
  {som: 'impacto', em: M.nada0 - 0.05, volume: 0.5},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'risco', em: M.nao1 - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: A1 - 0.25, volume: 0.4},
  {som: 'impacto', em: M.dele0 - 0.1, volume: 0.5},
  // Porquê
  {som: 'pop', em: T.meio + 0.05, volume: 0.4},
  {som: 'pop', em: M.branco0 - 0.05, volume: 0.4},
  {som: 'impacto', em: M.escrever0 - 0.05, volume: 0.4},
  {som: 'tecla', em: M.oi0 - 0.1, volume: 0.45},
  {som: 'pop', em: M.graca0 - 0.05, volume: 0.4},
  {som: 'whoosh_out', em: M.fecha0 - 0.1, volume: 0.5},
  {som: 'impacto', em: M.fecha0, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.cria - 0.1, volume: 0.4},
  {som: 'pop', em: M.ensina - 0.1, volume: 0.4},
  {som: 'tecla', em: M.texto0, volume: 0.4},
  {som: 'whoosh_in', em: M.escrita - 0.3, volume: 0.4},
  {som: 'tecla', em: M.oi1, volume: 0.4},
  {som: 'ding', em: M.pedido + 0.3, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'whoosh_in', em: M.frase - 0.3, volume: 0.4},
  {som: 'tecla', em: M.quero, volume: 0.4},
  {som: 'pop', em: M.metade - 0.05, volume: 0.4},
  {som: 'tecla', em: M.data - 0.1, volume: 0.45},
  {som: 'swoosh', em: M.manda - 0.1, volume: 0.4},
  {som: 'ding', em: M.manda, volume: 0.5},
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

// Abre com o perfil e a conversa vazia (fora de cena); a Luísa entra em «E a culpa» com punch-in.
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.08, 1.14], punch: true},
  {de: M.culpa0 - 0.02, modo: 'cheia', escala: [1.2, 1.24], punch: true},
  {de: A1, modo: 'fora'},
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
    // abertura: o carimbo escreve a fala; gancho com a Luísa: o rótulo do topo resume e a legenda cairia no queixo
    [M.nada0 - 0.1, T.meio],
    // porquê/dicas: o celular e os carimbos ocupam a área da legenda; o que é dito está escrito
    [M.escrever0 - 0.1, M.primeira - 0.15],
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'nada.': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
