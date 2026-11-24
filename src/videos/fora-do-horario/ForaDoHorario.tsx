import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 090 · Mesma mensagem, dez da noite. Uma loja anotou o pedido. A outra perdeu a cliente.
// Porquê: a cliente manda "Faz bolo pra sábado?" depois que você fechou o dia; ela não espera, pergunta pra outras lojas e fica com a que responder primeiro.
// Dica 1: liga a mensagem de ausência do WhatsApp Business (responde sozinha fora do horário).
// Dica 2: na mesma mensagem, já pede o que você precisa (sabor, dia, quantas pessoas); de manhã é só mandar o valor.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 084. Telas recriadas (ilustrativas).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const valor = em('valor', segunda);
const ponte = em('e', valor);
const M = {
  mensagem0: em('mensagem'),
  noite0: em('noite'),
  uma0: em('uma'),
  anotou0: em('anotou'),
  pedido0: em('pedido'),
  outra0: em('outra'),
  perdeu0: em('perdeu'),
  cliente0: em('cliente', T.a),
  manda: em('manda', T.meio),
  sabado: em('sábado', T.meio),
  fechou: em('fechou'),
  espera: em('espera'),
  pergunta: em('pergunta', T.meio),
  tres: em('três'),
  primeiro: em('primeiro'),
  primeira,
  liga: em('liga'),
  ausencia: em('ausência'),
  whatsapp: em('whatsapp'),
  fora1: em('fora', primeira),
  sozinho: em('sozinho'),
  oi: em('oi', primeira),
  respondo: em('respondo'),
  segunda,
  pede: em('pede', segunda),
  conta: em('conta', segunda),
  sabor: em('sabor'),
  pessoas: em('pessoas'),
  manha: em('manhã', segunda),
  valor,
  ponte,
  fazer: em('celular', ponte),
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

// ---------- Peças do 090 (WhatsApp recriado; ilustrativo) ----------

type Balao = {txt: string; meu?: boolean; hora: string; de: number; digita?: [number, number]};

// Celular com uma conversa do WhatsApp; cada balão entra no seu tempo (e pode ser digitado no ritmo da fala).
const Chat: React.FC<{t: number; e: number; left?: number; top?: number; largura?: number; altura?: number; escala?: number; nome?: string; status?: string; baloes: Balao[]; fonte?: number; apagado?: number; borda?: string}> = ({t, e, left = 250, top = 470, largura = 580, altura = 780, escala = 1.2, nome = 'Júlia', status = 'cliente', baloes, fonte = 28, apagado = 0, borda = '#1b2340'}) => (
  <div style={{position: 'absolute', left, top, width: largura, height: altura, borderRadius: 50, transformOrigin: '50% 0%', scale: String(escala), border: `10px solid ${borda}`, background: '#0B141A', overflow: 'hidden', opacity: e * (1 - 0.55 * apagado), filter: `grayscale(${apagado})`, translate: `0px ${(1 - e) * 90}px`, boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
    <div style={{height: 104, background: '#1F2C34', display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px'}}>
      <div style={{width: 60, height: 60, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>🙋🏽‍♀️</div>
      <div>
        <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: '#E9EDEF'}}>{nome}</div>
        <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 20, color: '#8696A0', whiteSpace: 'nowrap'}}>{status}</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 104, bottom: 0, padding: '22px 18px', display: 'flex', flexDirection: 'column', gap: 14, backgroundImage: 'radial-gradient(rgba(255,255,255,.04) 2px, transparent 2px)', backgroundSize: '26px 26px'}}>
      {baloes.filter((b) => t >= b.de).map((b, i) => {
        const txt = b.digita ? digitar(t, b.digita[0], b.digita[1], b.txt) : b.txt;
        return (
          <div key={i} style={{alignSelf: b.meu ? 'flex-end' : 'flex-start', maxWidth: '86%', padding: '14px 18px', borderRadius: 18, background: b.meu ? '#005C4B' : '#202C33', fontFamily: INTER, fontWeight: 600, fontSize: fonte, lineHeight: 1.3, color: '#E9EDEF'}}>
            {txt}
            {b.digita && t < b.digita[1] && <Cursor t={t} />}
            <span style={{marginLeft: 10, fontSize: fonte * 0.68, color: '#8696A0'}}>{b.hora}{b.meu ? ' ✓✓' : ''}</span>
          </div>
        );
      })}
    </div>
  </div>
);

const PEDIDO = 'Faz bolo pra sábado?';
const AUSENCIA = 'Oi! Agora tô fora. Amanhã, às 8h, eu te respondo. 🌙';
const DETALHES = 'Me conta o sabor, o dia e pra quantas pessoas. 🎂';

// ---------- Abertura: mesma mensagem, duas lojas ----------

const A0 = em('a', T.a - 0.01); // a Luísa entra em «A outra perdeu a cliente.»

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const relogio = mola(t, 0.02, 12, 220);
  const fones = mola(t, M.mensagem0 - 0.1, 12, 220);
  const anotou = t >= M.anotou0 - 0.1;
  const esq: Balao[] = [
    {txt: PEDIDO, hora: '22:00', de: M.mensagem0},
    {txt: 'Oi! Agora tô fora. Às 8h eu te respondo. Me conta o sabor e o dia 🌙', meu: true, hora: '22:00', de: M.anotou0 - 0.1},
    {txt: 'Chocolate, sábado 👍', hora: '22:01', de: M.pedido0 - 0.05},
  ];
  const dir: Balao[] = [{txt: PEDIDO, hora: '22:00', de: M.mensagem0}];
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', opacity: relogio, scale: String(interpolate(relogio, [0, 1], [1.5, 1]))}}>
        <div style={{padding: '14px 30px', borderRadius: 24, background: 'rgba(8,16,44,.95)', border: `4px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 56, color: COR.branco}}>🌙 22:00</div>
      </div>
      <Chat t={t} e={fones} left={40} top={470} largura={480} altura={760} escala={1} status="📲 no celular da Loja 1" fonte={26} baloes={esq} borda={anotou ? COR.verde : '#1b2340'} />
      <Chat t={t} e={fones} left={560} top={470} largura={480} altura={760} escala={1} status="📲 no celular da Loja 2" fonte={26} baloes={dir} />
      {anotou && <Carimbo t={t} de={M.anotou0 - 0.05} cor={COR.verde} tamanho={40} rot={-5} style={{left: 40, width: 480, top: 1270, display: 'flex', justifyContent: 'center'}}>✓ PEDIDO ANOTADO</Carimbo>}
      {t >= M.pedido0 - 0.05 && <Etiqueta t={t} de={M.pedido0} cor={COR.cinza} tamanho={34} style={{left: 560, width: 480, top: 1270, display: 'flex', justifyContent: 'center'}}>💤 sem resposta</Etiqueta>}
    </AbsoluteFill>
  );
};

// «A outra perdeu a cliente.»: o clipe saiu 1,6× mais lento que a voz (sincronia 0,5–2,5×, 33% > 45 ms),
// então a Luísa fica em card (guia 6, seção 5) e a conversa da Loja 2, sem resposta, ocupa a esquerda.
const GanchoCard: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 - 0.1 || t >= T.meio + 0.1) return null;
  const e = mola(t, A0 - 0.05, 12, 220) * (1 - prog(t, T.meio - 0.15, 0.2));
  return (
    <AbsoluteFill style={{opacity: e}}>
      <Chat t={t} e={1} left={50} top={470} largura={520} altura={720} escala={1} status="📲 no celular da Loja 2" fonte={27} baloes={[{txt: PEDIDO, hora: '22:00', de: 0}]} apagado={prog(t, M.perdeu0, 0.4)} />
      {t >= M.cliente0 - 0.1 && <Etiqueta t={t} de={M.cliente0 - 0.05} cor={COR.vermelho} tamanho={40} style={{left: 50, width: 520, top: 1240, display: 'flex', justifyContent: 'center'}}>🚪 foi pra outra loja</Etiqueta>}
    </AbsoluteFill>
  );
};

// Rótulo no topo enquanto a Luísa fala.
const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio) return null;
  const e = mola(t, M.perdeu0 - 0.05, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: COR.vermelho, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.branco, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>💤 LOJA 2: PERDEU A CLIENTE</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['🌙 MENSAGEM DE AUSÊNCIA', '📝 JÁ PEDE OS DETALHES'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: ela não espera ----------

const LOJAS = ['Loja 3', 'Loja 4', 'Loja 5'];

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const chat = mola(t, T.meio + 0.05, 12, 220);
  const lojas = t >= M.pergunta - 0.1;
  const sai = prog(t, M.pergunta - 0.15, 0.25);
  return (
    <AbsoluteFill style={st}>
      {sai < 1 && (
        <div style={{opacity: 1 - sai, scale: String(1 - 0.1 * sai)}}>
          <Chat t={t} e={chat} top={420} baloes={[{txt: PEDIDO, hora: '22:07', de: M.manda - 0.05, digita: [M.manda, M.sabado + 0.3]}]} />
        </div>
      )}
      {t >= M.fechou - 0.1 && t < M.espera - 0.1 && <Carimbo t={t} de={M.fechou - 0.05} cor={COR.cinza} tamanho={50} rot={-4} style={centro(1400)}>🌙 VOCÊ JÁ FECHOU O DIA</Carimbo>}
      {t >= M.espera - 0.1 && t < M.pergunta - 0.1 && <Carimbo t={t} de={M.espera - 0.05} cor={COR.amarelo} tamanho={54} rot={4} style={centro(1400)}>⏳ ELA NÃO ESPERA</Carimbo>}
      {lojas && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 520, display: 'flex', flexDirection: 'column', gap: 30}}>
          {LOJAS.map((l, i) => {
            const k = mola(t, M.pergunta - 0.05 + i * 0.2, 12, 230);
            const ganhou = i === 1 && t >= M.primeiro - 0.1;
            const perdeu = i !== 1 && t >= M.primeiro - 0.1;
            return (
              <div key={l} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '24px 30px', borderRadius: 28, ...caixa, border: `4px solid ${ganhou ? COR.verde : 'rgba(255,255,255,.15)'}`, opacity: k * (perdeu ? 0.45 : 1), translate: `${(1 - k) * 140}px 0px`, scale: ganhou ? String(1 + 0.06 * mola(t, M.primeiro - 0.1, 10, 230)) : '1'}}>
                <div style={{fontSize: 64}}>🏪</div>
                <div style={{flex: 1}}>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.branco}}>{l}</div>
                  <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 28, color: COR.cinza}}>“{PEDIDO}”</div>
                </div>
                <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: ganhou ? COR.verde : COR.cinza, whiteSpace: 'nowrap'}}>{ganhou ? '✓ 22:08' : perdeu ? '…' : ''}</div>
              </div>
            );
          })}
        </div>
      )}
      {t >= M.primeiro - 0.1 && <Carimbo t={t} de={M.primeiro - 0.05} cor={COR.verde} tamanho={48} rot={-4} style={centro(1150)}>🏁 RESPONDEU PRIMEIRO, LEVOU</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: mensagem de ausência ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const conversa = t >= M.oi - 0.3;
  const card = mola(t, M.liga - 0.1, 12, 220) * (1 - prog(t, M.oi - 0.35, 0.2));
  const liga = interpolate(t, [M.ausencia - 0.05, M.ausencia + 0.25], [0, 1], clamp);
  const chat = mola(t, M.oi - 0.3, 12, 220);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {!conversa && card > 0.01 && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 600, padding: 34, borderRadius: 34, ...caixa, opacity: card, translate: `0px ${(1 - card) * 60}px`}}>
          <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 28, color: COR.cinza}}>WhatsApp Business › Ferramentas comerciais</div>
          <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{fontSize: 64}}>🌙</div>
            <div style={{flex: 1, fontFamily: MONT, fontWeight: 900, fontSize: 46, color: COR.branco}}>Mensagem de ausência</div>
            <div style={{width: 120, height: 66, borderRadius: 40, background: liga > 0.5 ? '#00A884' : 'rgba(255,255,255,.2)', position: 'relative', flexShrink: 0}}>
              <div style={{position: 'absolute', top: 7, left: 7 + 54 * liga, width: 52, height: 52, borderRadius: 99, background: '#fff'}} />
            </div>
          </div>
          {t >= M.fora1 - 0.1 && (
            <div style={{marginTop: 24, display: 'inline-block', padding: '12px 20px', borderRadius: 16, background: 'rgba(62,198,255,.14)', border: `3px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.ciano, opacity: mola(t, M.fora1 - 0.1, 12, 230)}}>🕗 fora do horário comercial</div>
          )}
        </div>
      )}
      {!conversa && t >= M.whatsapp - 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center', opacity: mola(t, M.whatsapp - 0.1, 12, 220)}}>
          <div style={{padding: '12px 22px', borderRadius: 16, background: 'rgba(8,16,44,.95)', border: '3px solid rgba(255,255,255,.3)', fontFamily: INTER, fontWeight: 700, fontSize: 26, color: COR.branco}}>📰 Fonte: Central de Ajuda do WhatsApp · “Mensagem de ausência”</div>
        </div>
      )}
      {!conversa && t >= M.sozinho - 0.1 && <Carimbo t={t} de={M.sozinho - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(1080)}>🤖 RESPONDE SOZINHO</Carimbo>}
      {conversa && <Chat t={t} e={chat} top={420} baloes={[{txt: PEDIDO, hora: '22:07', de: 0}, {txt: AUSENCIA, meu: true, hora: '22:07', de: M.oi - 0.1, digita: [M.oi - 0.05, M.respondo + 0.3]}]} />}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: já pede os detalhes ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer - 0.25);
  if (!st) return null;
  const manha = t >= M.manha - 0.1;
  const baloes: Balao[] = [
    {txt: PEDIDO, hora: '22:07', de: 0},
    {txt: AUSENCIA, meu: true, hora: '22:07', de: 0},
    {txt: DETALHES, meu: true, hora: '22:07', de: M.conta - 0.1, digita: [M.conta - 0.05, M.pessoas + 0.3]},
    {txt: 'Chocolate, sábado, 20 pessoas 🙏', hora: '22:09', de: M.pessoas + 0.45},
    {txt: '☀️ Bom dia! Fica R$ 120. Fechamos?', meu: true, hora: '08:00', de: M.valor - 0.1},
  ];
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      <div style={{translate: `0px ${manha ? -100 * mola(t, M.manha - 0.1, 12, 220) : 0}px`}}>
        <Chat t={t} e={1} top={560} altura={manha ? 860 : 780} fonte={26} baloes={baloes} status="cliente" />
      </div>
      {t >= M.pede - 0.1 && t < M.conta - 0.1 && <Carimbo t={t} de={M.pede - 0.05} cor={COR.ciano} tamanho={46} rot={-4} style={centro(1500)}>📝 NA MESMA MENSAGEM</Carimbo>}
      {manha && <Carimbo t={t} de={M.valor - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(310)}>☀️ DE MANHÃ: SÓ O VALOR ✓</Carimbo>}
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
        {linha(a, COR.amarelo, '📱', 'O CELULAR', 'já não para ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post do horário: “pode pedir à noite, às 8h eu respondo”. Sexta, 19h.';
const LEGENDA_POST = 'Pediu à noite? Às 8h eu te respondo, com o valor 🌙';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🌙</div>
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
      <GanchoCard t={t} />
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
  {som: 'pop', em: 0.05, volume: 0.4},
  {som: 'ding', em: M.mensagem0, volume: 0.4},
  {som: 'tecla', em: M.anotou0 - 0.1, volume: 0.4},
  {som: 'impacto', em: M.anotou0 - 0.05, volume: 0.45},
  {som: 'pop', em: M.pedido0, volume: 0.4},
  {som: 'impacto', em: M.perdeu0, volume: 0.45},
  // Porquê
  {som: 'tecla', em: M.manda, volume: 0.4},
  {som: 'pop', em: M.fechou - 0.05, volume: 0.4},
  {som: 'impacto', em: M.espera - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: M.pergunta - 0.2, volume: 0.4},
  {som: 'pop', em: M.pergunta - 0.05, volume: 0.4},
  {som: 'pop', em: M.pergunta + 0.15, volume: 0.4},
  {som: 'pop', em: M.pergunta + 0.35, volume: 0.4},
  {som: 'ding', em: M.primeiro - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.liga - 0.1, volume: 0.4},
  {som: 'toque', em: M.ausencia, volume: 0.55},
  {som: 'pop', em: M.whatsapp - 0.1, volume: 0.35},
  {som: 'pop', em: M.fora1 - 0.1, volume: 0.4},
  {som: 'impacto', em: M.sozinho - 0.05, volume: 0.45},
  {som: 'whoosh_in', em: M.oi - 0.35, volume: 0.4},
  {som: 'tecla', em: M.oi, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.pede - 0.05, volume: 0.4},
  {som: 'tecla', em: M.conta, volume: 0.4},
  {som: 'pop', em: M.pessoas + 0.45, volume: 0.4},
  {som: 'whoosh_in', em: M.manha - 0.3, volume: 0.4},
  {som: 'ding', em: M.valor - 0.05, volume: 0.5},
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

// Abre com os dois celulares (fora de cena); a Luísa entra em card em «A outra perdeu a cliente.».
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'card'},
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
    // abertura: os dois celulares ocupam a área da legenda; gancho com a Luísa: o rótulo resume e a legenda cairia no queixo
    [M.anotou0 - 0.1, T.meio],
    // porquê/dicas: o celular e os carimbos ocupam a área da legenda; o que é dito está escrito
    [M.fechou - 0.1, M.primeira - 0.15],
    [M.primeira + 0.6, M.ponte - 0.1],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'perdeu': COR.vermelho, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
