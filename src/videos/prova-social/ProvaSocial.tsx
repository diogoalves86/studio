import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from './tema';

// 046 · Para de falar bem do seu próprio produto.
// Quando você elogia, parece propaganda; quando é um cliente de verdade, quem está vendo acredita (prova social).
// Abertura (post de autoelogio com megafone) → o porquê (propaganda × cliente de verdade) → dica 1: guarda os elogios,
// pede licença e posta com o problema do cliente → dica 2: pede a foto na entrega → o cliente vende por você →
// ponte: o Digo Social é um site; acessa o Digo → CTA de seguir.
// Código-base: 045 câmera de trás.

const T = TRECHOS;
const vende = em('vende');
const M = {
  para: em('para'),
  falar: em('falar'),
  bem: em('bem'),
  seu0: em('seu'),
  proprio: em('próprio'),
  produto: em('produto'),
  quando: em('quando', T.meio - 0.01),
  elogia: em('elogia'),
  parece: em('parece'),
  propaganda: em('propaganda'),
  mas: em('mas', T.meio),
  cliente1: em('cliente', T.meio),
  verdade: em('verdade'),
  vendo: em('vendo'),
  acredita: em('acredita'),
  primeira: em('primeira', T.meio),
  guarda: em('guarda'),
  elogios: em('elogios'),
  direct: em('direct'),
  comentario: em('comentário'),
  avaliacao: em('avaliação'),
  tira: em('tira'),
  print: em('print'),
  pede1: em('pede'),
  licenca: em('licença'),
  posta: em('posta'),
  problema: em('problema'),
  segunda: em('segunda'),
  pede2: em('pede', em('segunda')),
  hora: em('hora'),
  certa: em('certa'),
  entrega: em('entrega'),
  feliz: em('feliz'),
  pergunta: em('pergunta'),
  posso: em('posso'),
  usando: em('usando'),
  pronto: em('pronto'),
  cliente3: em('cliente', em('pronto')),
  vende,
  ponte: em('e', vende),
  juntar: em('juntar'),
  postar: em('postar', em('juntar')),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve2: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova', em('agenda')),
  acessa: em('acessa', em('agenda')),
  link: em('link'),
  segue: em('segue', T.b),
  digo: em('digo', T.b),
  toda: em('toda', T.b),
};

// ---------- Peças comuns (iguais ao 044) ----------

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

// ---------- Peças do 046: o post da loja, o balão de mensagem e o megafone ----------

// Post de loja recriado (bolo de pote, ilustrativo). `fala` = a legenda do post; `autor` = quem escreveu.
const PostLoja: React.FC<{t: number; largura?: number; legenda: React.ReactNode; autor?: string; style?: React.CSSProperties; cor?: string}> = ({largura = 560, legenda, autor = 'doce.da.ana', style, cor = 'rgba(255,255,255,.18)'}) => (
  <div style={{position: 'absolute', width: largura, borderRadius: 34, overflow: 'hidden', background: '#FFFFFF', border: `5px solid ${cor}`, boxShadow: '0 30px 80px rgba(0,0,0,.55)', ...style}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px'}}>
      <div style={{width: 52, height: 52, borderRadius: 99, background: 'linear-gradient(135deg, #FF8A5B, #E0487A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28}}>🍫</div>
      <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 26, color: '#111'}}>{autor}</div>
    </div>
    <div style={{height: largura * 0.62, background: 'radial-gradient(circle at 50% 60%, #F6D7B0 0%, #E9B98A 60%, #C98F5E 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
      {['🧁', '🍫', '🧁'].map((e, i) => <div key={i} style={{fontSize: largura * (i === 1 ? 0.2 : 0.15)}}>{e}</div>)}
    </div>
    <div style={{padding: '18px 22px 22px', fontFamily: INTER, fontWeight: 700, fontSize: 28, lineHeight: 1.3, color: '#111'}}>{legenda}</div>
  </div>
);

// Balão de mensagem (direct). `lado` esquerdo = cliente; direito = você.
const Balao: React.FC<{e: number; quem: string; texto: React.ReactNode; lado?: 'esq' | 'dir'; cor?: string; style?: React.CSSProperties; borrado?: number}> = ({e, quem, texto, lado = 'esq', cor = '#262B3D', style, borrado = 0}) => {
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: lado === 'esq' ? 'flex-start' : 'flex-end', opacity: e, translate: `${(1 - e) * (lado === 'esq' ? -80 : 80)}px 0px`, ...style}}>
      <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 24, color: COR.cinza, marginBottom: 8, filter: `blur(${9 * borrado}px)`}}>{quem}</div>
      <div style={{maxWidth: 700, padding: '22px 28px', borderRadius: 30, borderTopLeftRadius: lado === 'esq' ? 8 : 30, borderTopRightRadius: lado === 'dir' ? 8 : 30, background: cor, fontFamily: INTER, fontWeight: 700, fontSize: 36, lineHeight: 1.3, color: COR.branco, boxShadow: '0 20px 50px rgba(0,0,0,.4)'}}>{texto}</div>
    </div>
  );
};

const Megafone: React.FC<{t: number; tamanho?: number; style?: React.CSSProperties; som?: number}> = ({t, tamanho = 150, style, som = 1}) => (
  <div style={{position: 'absolute', fontSize: tamanho, rotate: `${-12 + 4 * Math.sin(t * 10) * som}deg`, ...style}}>📣</div>
);

// ---------- Abertura: o post em que a loja se elogia ----------

// A abertura cobre a Luísa até "do" (começo congelado e boca acelerada do clipe até 0,93 s, sincronia.md); ela fala "seu próprio produto" em tela cheia.
const A0 = M.seu0;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.25) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const afasta = prog(t, A0 - 0.3, 0.3, suave);
  const baloes: [number, string, number, number, number][] = [
    [0.15, 'o melhor! 😍', 610, 520, 6],
    [0.3, 'perfeito! ✨', 640, 690, -4],
    [M.falar - 0.05, 'top demais! 🔥', 600, 860, 5],
  ];
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, scale: String(1 + 0.25 * afasta), filter: `blur(${14 * afasta}px)`}}>
        <PostLoja t={t} largura={500} autor="sua.loja" legenda={<>O MELHOR BOLO DA CIDADE! 😍🔥</>} style={{left: 70, top: 430, opacity: mola(t, 0, 12, 200), rotate: '-3deg'}} />
        {baloes.map(([de, txt, x, y, r]) => {
          const e = mola(t, de, 10, 240);
          return <div key={txt} style={{position: 'absolute', left: x, top: y, opacity: e, scale: String(interpolate(e, [0, 1], [0.4, 1])), rotate: `${r}deg`, padding: '16px 24px', borderRadius: 28, background: COR.branco, fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 16px 40px rgba(0,0,0,.45)'}}>{txt}</div>;
        })}
        <Megafone t={t} tamanho={170} style={{left: 800, top: 1020, opacity: mola(t, 0.05, 12, 200)}} />
      </div>
    </AbsoluteFill>
  );
};

// Rótulo no topo durante o gancho (sem alerta vermelho): quem está elogiando é você.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.2) return null;
  const e = mola(t, M.para, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.3));
  const brilho = 0.5 + 0.5 * Math.abs(Math.sin(t * 4));
  return (
    <div style={{position: 'absolute', ...centro(250), opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: 'rgba(8,16,44,.9)', border: `4px solid ${COR.amarelo}`, boxShadow: `0 0 ${30 + 30 * brilho}px rgba(255,210,94,.45)`, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco, whiteSpace: 'nowrap'}}>
        📣 VOCÊ FALANDO DE <span style={{color: COR.amarelo}}>VOCÊ</span>
      </div>
    </div>
  );
};

const Resposta: React.FC<{t: number}> = ({t}) => {
  if (t < A0 || t >= T.meio + 0.1) return null;
  const e = 1 - prog(t, T.meio - 0.15, 0.25);
  return (
    <div style={{opacity: e}}>
      <Carimbo t={t} de={M.produto - 0.05} cor={COR.amarelo} tamanho={50} rot={-5} style={centro(1340)}>🙊 PARA DE SE ELOGIAR</Carimbo>
    </div>
  );
};

// Marcador de retenção: as duas dicas acendem no rodapé.
const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.pronto + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.pronto + 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['📁 GUARDA OS ELOGIOS', '⏰ HORA CERTA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê (1): quando você elogia, parece propaganda ----------

const Porque1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.meio, M.mas - 0.15);
  if (!st) return null;
  const pisca = t >= M.propaganda - 0.05 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 9)) : 0;
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.quando - 0.05} top={430} tamanho={52}>QUANDO <span style={{color: COR.amarelo}}>VOCÊ</span> ELOGIA…</Titulo>
      <PostLoja t={t} largura={440} autor="sua.loja" legenda={<>O MELHOR BOLO DA CIDADE! 😍🔥</>} style={{left: 320, top: 560}} cor={pisca > 0 ? COR.vermelho : 'rgba(255,255,255,.18)'} />
      <Megafone t={t} tamanho={130} style={{left: 160, top: 640}} />
      {pisca > 0 && <div style={{position: 'absolute', left: 300, top: 540, width: 480, height: 640, borderRadius: 40, boxShadow: `0 0 ${40 + 50 * pisca}px ${COR.vermelho}`, pointerEvents: 'none'}} />}
      <Carimbo t={t} de={M.propaganda - 0.05} cor={COR.vermelho} tamanho={54} rot={-7} style={centro(1130)}>📢 PROPAGANDA</Carimbo>
      <Etiqueta t={t} de={M.propaganda + 0.3} cor={COR.cinza} tamanho={34} style={{left: 780, top: 760, rotate: '5deg'}}>🙄 até parece…</Etiqueta>
    </AbsoluteFill>
  );
};

// ---------- O porquê (2): quando é um cliente de verdade, quem está vendo acredita ----------

const Porque2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.mas - 0.15, M.primeira - 0.15);
  if (!st) return null;
  const msg = mola(t, M.cliente1 - 0.1, 12, 200);
  const acredita = mola(t, M.acredita - 0.05, 10, 230);
  return (
    <AbsoluteFill style={st}>
      <Titulo t={t} de={M.mas - 0.05} top={430} tamanho={52}>QUANDO É UM <span style={{color: COR.verde}}>CLIENTE</span>…</Titulo>
      <Balao e={msg} quem="💬 Mariana · cliente" texto={<>Amei! Foi o melhor bolo que já comi 😍</>} style={{left: 90, top: 600}} />
      <Etiqueta t={t} de={M.verdade - 0.1} cor={COR.verde} tamanho={34} style={{left: 520, top: 870, rotate: '4deg'}}>✅ CLIENTE DE VERDADE</Etiqueta>
      {/* quem está vendo: três rostinhos que balançam a cabeça */}
      <div style={{position: 'absolute', ...centro(990), gap: 26, opacity: mola(t, M.vendo - 0.15, 12, 200)}}>
        {['🙂', '😮', '🤩'].map((r, i) => <div key={i} style={{fontSize: 96, translate: `0px ${t >= M.acredita - 0.05 ? 10 * Math.sin(t * 12 + i) : 0}px`}}>{r}</div>)}
      </div>
      {acredita > 0.01 && (
        <div style={{position: 'absolute', ...centro(1150), opacity: acredita, scale: String(interpolate(acredita, [0, 1], [1.7, 1])), rotate: `${-3 + (1 - acredita) * 8}deg`}}>
          <Pilula cor={COR.verde} tamanho={52} fundo="linear-gradient(135deg, #18B37A, #2EE59D)">🤝 AÍ ELES ACREDITAM</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: guarda os elogios; tira print, pede licença e posta com o problema do cliente ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  // parte 1: as três fontes caem na pasta (até "tira")
  const p1 = 1 - prog(t, M.tira - 0.15, 0.25);
  const fontes: [number, string, string][] = [
    [M.direct, '💬 DIRECT', COR.azul],
    [M.comentario, '🗨️ COMENTÁRIO', COR.ciano],
    [M.avaliacao, '⭐ AVALIAÇÃO', COR.amarelo],
  ];
  // parte 2: o print com o nome borrado e o pedido de licença (até "posta")
  const p2 = prog(t, M.tira - 0.15, 0.25) * (1 - prog(t, M.posta - 0.15, 0.25));
  const flash = Math.max(0, 1 - Math.abs(t - M.print) / 0.12);
  const borra = prog(t, M.licenca - 0.05, 0.3);
  // parte 3: o post montado com o antes e o depois
  const p3 = prog(t, M.posta - 0.15, 0.25);
  const antes = mola(t, M.problema - 0.1, 11, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {p1 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p1}}>
          <Titulo t={t} de={M.guarda - 0.1} top={560} tamanho={54}>📁 GUARDA OS <span style={{color: COR.amarelo}}>ELOGIOS</span></Titulo>
          {fontes.map(([de, txt, cor], i) => {
            const e = mola(t, de - 0.1, 10, 240);
            return (
              <div key={txt} style={{position: 'absolute', left: 90, top: 720 + i * 140, opacity: e, translate: `${(1 - e) * -120}px 0px`}}>
                <div style={{padding: '16px 24px', borderRadius: 20, background: 'rgba(8,16,44,.95)', border: `4px solid ${cor}`, fontFamily: MONT, fontWeight: 900, fontSize: 38, color: COR.branco, whiteSpace: 'nowrap'}}>{txt} <span style={{color: COR.verde}}>→</span></div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 640, top: 760, fontSize: 260, scale: String(1 + 0.1 * Math.max(0, ...fontes.map(([de]) => 1 - Math.abs(t - de) / 0.15)))}}>📁</div>
        </div>
      )}
      {p2 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <div style={{position: 'absolute', left: 140, right: 140, top: 580, height: 420, borderRadius: 40, background: '#0B0F1C', border: `4px solid ${COR.ciano}`}} />
          <Balao e={1} quem="Mariana Souza" borrado={borra} texto={<>Amei! Foi o melhor bolo que já comi 😍</>} style={{left: 180, top: 640}} />
          <Etiqueta t={t} de={M.print - 0.05} cor={COR.ciano} tamanho={32} style={{left: 640, top: 540, rotate: '4deg'}}>📸 PRINT</Etiqueta>
          <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.8 * flash}} />
          <Balao e={mola(t, M.pede1 - 0.05, 12, 200)} lado="dir" cor={COR.azul} quem="você" texto={<>Posso postar o seu elogio? 🙏</>} style={{right: 110, top: 880}} />
          <Carimbo t={t} de={M.licenca - 0.05} cor={COR.verde} tamanho={46} rot={-4} style={centro(1160)}>🔒 PEDE LICENÇA</Carimbo>
        </div>
      )}
      {p3 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p3}}>
          <PostLoja t={t} largura={420} autor="sua.loja" legenda={<>“Melhor bolo que já comi” 😍</>} style={{left: 330, top: 560}} cor={COR.verde} />
          <Etiqueta t={t} de={M.problema - 0.1} cor={COR.vermelho} tamanho={30} style={{left: 70, top: 1080, rotate: '-4deg', opacity: antes}}>ANTES: bolo seco ✕</Etiqueta>
          <Etiqueta t={t} de={M.problema + 0.35} cor={COR.verde} tamanho={30} style={{left: 600, top: 1080, rotate: '4deg'}}>DEPOIS: amou ✓</Etiqueta>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: pede na hora certa, na entrega ----------

const PERGUNTA = 'Posso postar uma foto sua usando? 📸';

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.pronto - 0.15);
  if (!st) return null;
  const caixaE = mola(t, M.entrega - 0.1, 12, 200);
  const anda = prog(t, M.entrega - 0.1, 0.5, saida);
  const feliz = mola(t, M.feliz - 0.05, 10, 240);
  const p2 = prog(t, M.pergunta - 0.15, 0.25);
  const sim = mola(t, M.usando + 0.25, 11, 230);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <Titulo t={t} de={M.hora - 0.1} top={570} tamanho={54}>⏰ NA HORA <span style={{color: COR.amarelo}}>CERTA</span></Titulo>
      <div style={{opacity: 1 - 0.75 * p2}}>
        {caixaE > 0.01 && <div style={{position: 'absolute', left: interpolate(anda, [0, 1], [-200, 250]), top: 760, fontSize: 200, opacity: caixaE}}>📦</div>}
        {caixaE > 0.01 && <Etiqueta t={t} de={M.entrega - 0.05} cor={COR.ciano} tamanho={32} style={{left: 200, top: 1000, rotate: '-4deg'}}>🚚 NA ENTREGA</Etiqueta>}
        {feliz > 0.01 && <div style={{position: 'absolute', left: 620, top: 740, fontSize: 210, opacity: feliz, scale: String(interpolate(feliz, [0, 1], [0.4, 1]) + 0.04 * Math.sin(t * 10))}}>😄</div>}
        <Etiqueta t={t} de={M.feliz - 0.05} cor={COR.verde} tamanho={32} style={{left: 640, top: 1000, rotate: '4deg'}}>💚 CLIENTE FELIZ</Etiqueta>
      </div>
      {p2 > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Balao e={1} lado="dir" cor={COR.azul} quem="você" texto={<>{digitar(t, M.posso - 0.05, M.usando + 0.2, PERGUNTA)}{t < M.usando + 0.2 && <Cursor t={t} />}</>} style={{right: 90, top: 760}} />
          <Balao e={sim} quem="cliente" texto={<>Claro! Pode postar 😍</>} style={{left: 90, top: 1000}} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fecho: o seu cliente vende por você ----------

const Fecho: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.pronto - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const ok = mola(t, M.pronto - 0.05, 10, 230);
  // o megafone sai da sua mão e vai para o cliente
  const vai = prog(t, M.cliente3 - 0.2, 0.5, suave);
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', ...centro(430), opacity: ok, scale: String(interpolate(ok, [0, 1], [1.6, 1]))}}>
        <Pilula cor={COR.verde} tamanho={54}>PRONTO ✓</Pilula>
      </div>
      <div style={{position: 'absolute', left: 120, top: 640, textAlign: 'center'}}>
        <div style={{fontSize: 150}}>🧑‍🍳</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.cinza}}>VOCÊ</div>
      </div>
      <div style={{position: 'absolute', left: 760, top: 640, textAlign: 'center'}}>
        <div style={{fontSize: 150}}>😄</div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.verde}}>CLIENTE</div>
      </div>
      <Megafone t={t} tamanho={120} som={vai} style={{left: interpolate(vai, [0, 1], [290, 630]), top: interpolate(vai, [0, 1], [700, 640]) - 120 * Math.sin(Math.PI * vai), rotate: `${interpolate(vai, [0, 1], [-12, 12])}deg`, scale: vai > 0.5 ? '-1 1' : '1 1'}} />
      <Carimbo t={t} de={M.vende - 0.05} cor={COR.verde} tamanho={44} rot={-4} style={centro(1080)}>🗣️ O CLIENTE VENDE POR VOCÊ ✓</Carimbo>
    </AbsoluteFill>
  );
};

// ---------- Ponte: gravar já dá trabalho, postar não precisa dar (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.ponte - 0.15, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.juntar - 0.1, 11, 220);
  const b = mola(t, M.postar - 0.1, 11, 220);
  const linha = (e: number, cor: string, icone: string, verbo: string, resto: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 36px', borderRadius: 32, ...caixa, border: `4px solid ${cor}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
      <div style={{fontSize: 90}}>{icone}</div>
      <div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: cor, lineHeight: 1}}>{verbo}</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 36, color: COR.branco, marginTop: 8}}>{resto}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={st}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, display: 'flex', flexDirection: 'column', gap: 40}}>
        {linha(a, COR.amarelo, '📥', 'JUNTAR ELOGIO?', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste o elogio da Mariana no Reels de quinta, 19h.';
const LEGENDA_POST = '"Melhor bolo que já comi" 😍 Obrigada, Mariana! Encomendas no direct 🍫';

const RostoPost: React.FC = () => (
  <svg width={116} height={128} viewBox="0 0 200 220">
    <circle cx={100} cy={82} r={86} fill="#1C1210" />
    <path d="M 10 220 Q 20 170 100 166 Q 180 170 190 220 Z" fill={COR.azul} />
    <rect x={84} y={150} width={32} height={30} fill="#6B3F26" />
    <ellipse cx={100} cy={112} rx={58} ry={66} fill="#7A4A2E" />
    <path d="M 78 150 Q 100 166 122 150" stroke="#3A1E12" strokeWidth={5} fill="#3A1E12" strokeLinecap="round" />
  </svg>
);

const Ponte2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.digo1 - 0.15, T.b - 0.1);
  if (!st) return null;
  const logo = mola(t, M.digo1 - 0.1, 11, 190);
  const sug = mola(t, M.sugere - 0.1, 12, 200);
  const pronto = mola(t, M.escreve2 - 0.1, 12, 200);
  const agenda = mola(t, M.agenda - 0.1, 10, 230);
  const aprovado = t >= M.aprova + 0.12;
  const site = mola(t, M.site - 0.1, 10, 230);
  const acessa = mola(t, M.acessa - 0.12, 10, 230);
  const bio = mola(t, M.link - 0.15, 10, 230);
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
          {digitar(t, M.sugere, M.escreve2 - 0.15, SUGESTAO)}
          {t < M.escreve2 - 0.15 && <Cursor t={t} />}
        </div>
      </div>
      {pronto > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 790, padding: 30, ...caixa, border: `4px solid ${COR.verde}`, opacity: pronto * (1 - 0.5 * acessa), translate: `0px ${(1 - pronto) * 80}px`}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.verde, letterSpacing: 2}}>POST PRONTO</div>
          <div style={{marginTop: 14, display: 'flex', gap: 20, alignItems: 'center'}}>
            <div style={{position: 'relative', width: 120, height: 190, borderRadius: 16, overflow: 'hidden', background: 'linear-gradient(180deg, #CDBB9F, #A8977E)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
              <RostoPost />
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,.6)'}}>▶</div>
            </div>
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
      <Toque t={t} de={M.agenda + 0.1} toque={M.aprova} x={540} y={1125} />
      {acessa > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1190, display: 'flex', justifyContent: 'center', opacity: acessa, scale: String(interpolate(acessa, [0, 1], [1.7, 1])), rotate: `${-3 + (1 - acessa) * 8}deg`, zIndex: 6}}>
          <Pilula cor={COR.verde} tamanho={56} fundo="linear-gradient(135deg, #18B37A, #2EE59D)">👉 ACESSA O DIGO</Pilula>
        </div>
      )}
      {bio > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', opacity: bio, scale: String(interpolate(bio, [0, 1], [1.7, 1])), rotate: `${3 - (1 - bio) * 8}deg`, zIndex: 6}}>
          <Pilula cor={COR.ciano} tamanho={56} fundo="linear-gradient(135deg, #2F7BFF, #1FB5E8 60%, #2EE59D)">🔗 LINK NA BIO</Pilula>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Fechamento: seguir (mesmo CTA e mesmo clipe do 015) ----------

const B1 = M.segue + 0.2;
const B2 = M.toda - 0.2;

const CartaoResumo: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const st = bloco(t, T.b, B1 - 0.02, 0);
  if (!st) return null;
  return (
    <AbsoluteFill style={{...st, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: 820, padding: '34px 40px', borderRadius: 36, ...caixa, marginTop: -260}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: COR.ciano, marginBottom: 18}}>🗣️ DEIXA O CLIENTE FALAR</div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, lineHeight: 1.45, color: COR.branco}}>📁 Guarda os elogios (com licença)<br />⏰ Pede a foto na entrega</div>
      </div>
    </AbsoluteFill>
  );
};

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
      <Resposta t={t} />
      <Porque1 t={t} />
      <Porque2 t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Fecho t={t} />
      <Ponte1 t={t} />
      <Ponte2 t={t} />
      <CardVoz t={t} />
      <Marcador t={t} />
      <CartaoResumo t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura: o post e os balões de autoelogio
  {som: 'pop', em: 0.02, volume: 0.4},
  {som: 'pop', em: 0.15, volume: 0.4},
  {som: 'pop', em: 0.3, volume: 0.4},
  {som: 'pop', em: M.falar - 0.05, volume: 0.4},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: M.produto - 0.05, volume: 0.6},
  // Porquê
  {som: 'pop', em: M.quando - 0.05, volume: 0.4},
  {som: 'risco', em: M.propaganda - 0.05, volume: 0.45},
  {som: 'impacto', em: M.propaganda - 0.05, volume: 0.45},
  {som: 'swoosh', em: M.mas - 0.3, volume: 0.4},
  {som: 'tecla', em: M.cliente1 - 0.1, volume: 0.45},
  {som: 'pop', em: M.verdade - 0.1, volume: 0.4},
  {som: 'pop', em: M.vendo - 0.15, volume: 0.35},
  {som: 'ding', em: M.acredita - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.guarda - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.direct - 0.1, volume: 0.35},
  {som: 'whoosh_in', em: M.comentario - 0.1, volume: 0.35},
  {som: 'whoosh_in', em: M.avaliacao - 0.1, volume: 0.35},
  {som: 'swoosh', em: M.tira - 0.3, volume: 0.35},
  {som: 'toque', em: M.print, volume: 0.55},
  {som: 'tecla', em: M.pede1 - 0.05, volume: 0.4},
  {som: 'impacto', em: M.licenca - 0.05, volume: 0.45},
  {som: 'swoosh', em: M.posta - 0.3, volume: 0.35},
  {som: 'risco', em: M.problema - 0.1, volume: 0.4},
  {som: 'ding', em: M.problema + 0.35, volume: 0.45},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.hora - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.entrega - 0.1, volume: 0.45},
  {som: 'pop', em: M.feliz - 0.05, volume: 0.45},
  {som: 'swoosh', em: M.pergunta - 0.3, volume: 0.35},
  {som: 'tecla', em: M.posso, volume: 0.4},
  {som: 'ding', em: M.usando + 0.25, volume: 0.5},
  // Fecho
  {som: 'pop', em: M.pronto, volume: 0.4},
  {som: 'whoosh_in', em: M.cliente3 - 0.2, volume: 0.4},
  {som: 'ding', em: M.vende - 0.05, volume: 0.55},
  // Ponte
  {som: 'swoosh', em: M.ponte - 0.15, volume: 0.4},
  {som: 'pop', em: M.juntar - 0.1, volume: 0.4},
  {som: 'pop', em: M.postar - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.digo1 - 0.1, volume: 0.45},
  {som: 'pop', em: M.site - 0.1, volume: 0.45},
  {som: 'tecla', em: M.sugere, volume: 0.35},
  {som: 'pop', em: M.escreve2 - 0.1, volume: 0.4},
  {som: 'tecla', em: M.legenda, volume: 0.35},
  {som: 'pop', em: M.agenda - 0.1, volume: 0.4},
  {som: 'toque', em: M.aprova, volume: 0.6},
  {som: 'ding', em: M.aprova + 0.12, volume: 0.55},
  {som: 'impacto', em: M.acessa - 0.12, volume: 0.5},
  {som: 'pop', em: M.link - 0.15, volume: 0.45},
  // CTA
  {som: 'pop', em: T.b + 0.1, volume: 0.4},
  {som: 'swoosh', em: B1, volume: 0.4},
  {som: 'toque', em: M.digo, volume: 0.7},
  {som: 'ding', em: M.digo + 0.05, volume: 0.5},
  {som: 'impacto', em: B2, volume: 0.5},
];

export const CONFIG: Config = {
  palavras: PALAVRAS,
  trechos: T,
  estados: [
    // Até "seu" o post de autoelogio cobre a Luísa (começo congelado e momentos artificiais do clipe A).
    {de: T.a, modo: 'fora'},
    {de: A0, modo: 'cheia', escala: [1.08, 1.12], punch: true},
    {de: M.produto + 0.03, modo: 'cheia', escala: [1.2, 1.24], punch: true},
    {de: T.meio - 0.17, modo: 'fora'},
    {de: T.b, modo: 'fora'},
    {de: B1, modo: 'cheia', escala: [1.02, 1.06]},
    {de: B2, modo: 'fora'},
  ],
  semLegenda: [
    [0, A0],
    // o carimbo "O CLIENTE VENDE POR VOCÊ" já diz o que ela fala
    // o balão digitado já diz a pergunta
    [M.posso - 0.1, M.pronto - 0.15],
    [M.vende - 0.1, M.ponte - 0.15],
    // os selos "ACESSA O DIGO" e "LINK NA BIO" já dizem o que ela fala
    [M.acessa - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'propaganda.': COR.vermelho, 'verdade,': COR.verde, 'acredita.': COR.verde, 'elogios.': COR.amarelo, 'print,': COR.ciano, 'licença': COR.verde, 'problema': COR.vermelho, 'certa.': COR.amarelo, 'entrega,': COR.ciano, 'feliz,': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
