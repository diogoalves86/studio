import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, suave, useBloco, useMola, useT} from './tema';

// 057 · Por que o cliente desiste enquanto você ainda está digitando, né?
// No direct as perguntas se repetem (preço, entrega, horário) e a pessoa digita tudo de novo; quem espera vai olhar
// outra loja. Dica 1: respostas salvas (conta profissional): salva o texto uma vez com um atalho ("entrega") e, no
// direct, o atalho traz a resposta inteira. Dica 2: salvar as três que mais se repetem e trocar só o nome no começo.
// Ponte: o Digo Social é um site; "Acesse digosocial.com". CTA de seguir. Base: 056.

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', T.meio);
const robo = em('robô');
const no2 = em('no', em('entrega', em('atalho')));
const preco = em('preço');
const M = {
  cliente: em('cliente'),
  desiste: em('desiste'),
  enquanto0: em('enquanto'),
  digitando: em('digitando'),
  ne: em('né'),
  direct0: em('direct'),
  perguntas: em('perguntas'),
  quanto: em('quanto'),
  como: em('como'),
  horas: em('horas'),
  digita0: em('digita'),
  novo: em('novo'),
  vez0: em('vez'),
  isso: em('isso'),
  espera: em('espera'),
  outra: em('outra'),
  primeira,
  instagram: em('instagram', T.meio),
  respostas: em('respostas'),
  salvas: em('salvas'),
  conta: em('conta'),
  salva: em('salva', primeira),
  texto: em('texto'),
  atalho: em('atalho'),
  tipo: em('tipo'),
  no2,
  digita2: em('digita', no2),
  resposta: em('resposta', no2),
  aparece: em('aparece'),
  segunda,
  salva2: em('salva', segunda),
  tres: em('três'),
  preco,
  entrega3: em('entrega', preco),
  horario: em('horário'),
  troca: em('troca'),
  nome: em('nome'),
  robo,
  ponte: em('e', robo),
  fazer: em('atender'),
  postar: em('postar'),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda'),
  agenda: em('agenda'),
  aprova: em('aprova'),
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

// ---------- Peças do 057: conversa do direct e respostas salvas (telas recriadas, nomes e preços ilustrativos) ----------

const RESPOSTA = 'A entrega custa R$ 8 na cidade e chega em até 1h. 🛵';

// Balão de mensagem: cliente à esquerda (cinza), loja à direita (azul).
const Bolha: React.FC<{lado: 'cliente' | 'loja'; e?: number; children: React.ReactNode; tamanho?: number; cor?: string}> = ({lado, e = 1, children, tamanho = 38, cor}) => (
  <div style={{display: 'flex', justifyContent: lado === 'cliente' ? 'flex-start' : 'flex-end', opacity: e, translate: `${(1 - e) * (lado === 'cliente' ? -60 : 60)}px 0px`, scale: String(0.85 + 0.15 * e)}}>
    <div style={{maxWidth: 680, padding: '20px 28px', borderRadius: 34, borderBottomLeftRadius: lado === 'cliente' ? 10 : 34, borderBottomRightRadius: lado === 'loja' ? 10 : 34, background: cor ?? (lado === 'cliente' ? '#2A3352' : COR.azul), fontFamily: INTER, fontWeight: 600, fontSize: tamanho, lineHeight: 1.25, color: COR.branco}}>
      {children}
    </div>
  </div>
);

// "digitando…" com três pontinhos que pulsam.
const Digitando: React.FC<{t: number; e?: number}> = ({t, e = 1}) => (
  <div style={{display: 'flex', justifyContent: 'flex-end', opacity: e}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '20px 28px', borderRadius: 34, borderBottomRightRadius: 10, background: 'rgba(47,123,255,.35)', border: `3px solid ${COR.azul}`}}>
      <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, color: COR.branco}}>digitando</div>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{width: 16, height: 16, borderRadius: 99, background: COR.branco, opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 7 - i * 0.9))}} />
      ))}
    </div>
  </div>
);

// Moldura de conversa do direct (cabeçalho com o contato).
const Conversa: React.FC<{e: number; nome?: string; children: React.ReactNode; top?: number}> = ({e, nome = 'carla.doces', children, top = 470}) => (
  <div style={{position: 'absolute', left: 70, right: 70, top, padding: '26px 30px 34px', borderRadius: 44, ...caixa, opacity: e, scale: String(0.88 + 0.12 * e)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 18, paddingBottom: 22, marginBottom: 26, borderBottom: '2px solid rgba(255,255,255,.12)'}}>
      <div style={{width: 74, height: 74, borderRadius: 99, background: 'linear-gradient(135deg, #FFB347, #FF6F61)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40}}>🙂</div>
      <div>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: COR.branco}}>{nome}</div>
        <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 24, color: COR.cinza}}>📩 Direct</div>
      </div>
    </div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>{children}</div>
  </div>
);

// ---------- Abertura: a conversa com o "digitando…" que não termina (família 4, pergunta que cutuca) ----------

// Sem clipe do avatar no gancho (o Seedance recusou a geração 4 vezes hoje): o gancho é todo em motion, com o card de
// voz da Luísa desde o primeiro quadro, como no 055. A Luísa aparece falando no CTA (clipe aprovado do 015).
const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= T.meio + 0.3) return null;
  const sai = prog(t, T.meio - 0.1, 0.25);
  const conv = mola(t, 0, 14, 220);
  const bolha = mola(t, 0.1, 12, 220);
  const dig = mola(t, M.cliente - 0.05, 12, 220);
  const saiu = mola(t, M.ne - 0.05, 10, 240);
  const pulso = 1 + 0.04 * Math.sin(t * 9) * (t >= M.digitando - 0.05 && t < M.ne ? 1 : 0);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Conversa e={conv} top={470}>
        <Bolha lado="cliente" e={bolha}>Qual o valor da entrega? 🛵</Bolha>
        {saiu < 0.5 ? (
          <div style={{scale: String(pulso), transformOrigin: '100% 50%'}}><Digitando t={t} e={dig} /></div>
        ) : (
          <div style={{display: 'flex', justifyContent: 'center', opacity: saiu, scale: String(interpolate(saiu, [0, 1], [1.4, 1]))}}>
            <div style={{padding: '14px 24px', borderRadius: 20, background: 'rgba(255,77,94,.16)', border: `3px solid ${COR.vermelho}`, fontFamily: INTER, fontWeight: 800, fontSize: 32, color: COR.branco}}>👋 carla.doces saiu da conversa</div>
          </div>
        )}
      </Conversa>
      <Etiqueta t={t} de={M.digitando - 0.05} cor={COR.amarelo} tamanho={38} style={{right: 70, top: 920}}>⌨️ VOCÊ AINDA DIGITANDO…</Etiqueta>
      <Carimbo t={t} de={M.desiste - 0.05} cor={COR.vermelho} tamanho={60} rot={-6} style={{left: 70, top: 1040}}>😤 DESISTE</Carimbo>
    </AbsoluteFill>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < T.meio + 0.3 || t >= M.ponte + 0.4) return null;
  const e = mola(t, T.meio + 0.3, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['⚡ SALVA A RESPOSTA', '🙂 TROCA O NOME'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// Selo de fonte: entra com "respostas salvas" e fica até o formulário.
const Fonte: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.respostas - 0.1 || t >= M.salva - 0.1) return null;
  const e = mola(t, M.respostas - 0.05, 12, 220) * (1 - prog(t, M.salva - 0.35, 0.25));
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1215, display: 'flex', justifyContent: 'center', opacity: e, translate: `0px ${(1 - e) * 40}px`, zIndex: 6}}>
      <div style={{padding: '12px 22px', borderRadius: 16, background: 'rgba(8,16,44,.92)', border: '2px solid rgba(255,255,255,.25)', fontFamily: INTER, fontWeight: 700, fontSize: 24, color: COR.cinza, whiteSpace: 'nowrap'}}>
        📰 Fonte: <span style={{color: COR.branco}}>Central de Ajuda do Instagram · respostas salvas</span>
      </div>
    </div>
  );
};

// ---------- O porquê: as perguntas se repetem, você digita tudo de novo e quem espera vai olhar outra loja ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const fase2 = t >= M.digita0 - 0.15;
  const fase3 = t >= M.isso - 0.4;
  const conv = mola(t, M.direct0 - 0.1, 12, 220);
  const perguntas: [string, number][] = [['💰 Quanto custa?', M.quanto], ['🛵 Como é a entrega?', M.como], ['🕘 Que horas abre?', M.horas]];
  const vezes = t >= M.vez0 - 0.05 ? 3 : t >= M.novo - 0.05 ? 2 : 1;
  const relogio = mola(t, M.isso - 0.3, 12, 220);
  const giro = interpolate(t, [M.isso - 0.3, M.primeira], [0, 720], clamp);
  return (
    <AbsoluteFill style={st}>
      <Etiqueta t={t} de={M.perguntas - 0.05} cor={COR.amarelo} tamanho={40} style={centro(440)}>🔁 SEMPRE AS MESMAS</Etiqueta>
      {!fase2 && (
        <Conversa e={conv} top={560}>
          {perguntas.map(([p, de]) => <Bolha key={p} lado="cliente" e={mola(t, de - 0.1, 12, 230)}>{p}</Bolha>)}
        </Conversa>
      )}
      {fase2 && !fase3 && (
        <Conversa e={1} top={560}>
          <Bolha lado="cliente">🛵 Como é a entrega?</Bolha>
          <Bolha lado="loja">
            {digitar(t, M.digita0, M.vez0 + 0.3, RESPOSTA)}
            {t < M.vez0 + 0.3 && <Cursor t={t} />}
          </Bolha>
        </Conversa>
      )}
      {fase2 && !fase3 && <Carimbo t={t} de={M.novo - 0.05} cor={COR.amarelo} tamanho={46} rot={-5} style={{right: 70, top: 1000}}>{`✍️ DE NOVO ×${vezes}`}</Carimbo>}
      {fase3 && (
        <div style={{position: 'absolute', ...centro(600), opacity: relogio, scale: String(0.7 + 0.3 * relogio)}}>
          <div style={{width: 330, height: 330, borderRadius: 999, ...caixa, border: `6px solid ${COR.amarelo}`, position: 'relative'}}>
            <div style={{position: 'absolute', left: 161, top: 50, width: 8, height: 120, borderRadius: 9, background: COR.amarelo, transformOrigin: '50% 100%', rotate: `${giro}deg`}} />
            <div style={{position: 'absolute', left: 145, top: 145, width: 40, height: 40, borderRadius: 99, background: COR.amarelo}} />
          </div>
        </div>
      )}
      {fase3 && <Etiqueta t={t} de={M.espera - 0.1} cor={COR.amarelo} tamanho={40} style={centro(980)}>⏳ o cliente espera…</Etiqueta>}
      {fase3 && <Carimbo t={t} de={M.outra - 0.05} cor={COR.vermelho} tamanho={54} rot={-6} style={centro(1100)}>🏪 FOI PRA OUTRA LOJA</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: respostas salvas — salva o texto uma vez com um atalho; no direct, o atalho traz a resposta ----------

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const fA = t < M.salva - 0.15;
  const fC = t >= M.no2 - 0.15;
  const fB = !fA && !fC;
  const titulo = mola(t, M.respostas - 0.1, 12, 220) * (1 - prog(t, M.salva - 0.3, 0.2));
  const form = mola(t, M.salva - 0.15, 12, 220);
  const atalho = digitar(t, M.atalho, M.tipo + 0.5, 'entrega');
  const salvo = t >= M.tipo + 0.55;
  const chat = mola(t, M.no2 - 0.1, 12, 220);
  const campo = digitar(t, M.digita2, M.digita2 + 0.45, '/entrega');
  const sugestao = mola(t, M.resposta - 0.1, 12, 230);
  const enviada = mola(t, M.aparece - 0.05, 12, 230);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      {fA && titulo > 0.01 && (
        <>
          <div style={{position: 'absolute', ...centro(600), opacity: titulo, scale: String(0.7 + 0.3 * titulo)}}>
            <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 84, color: COR.branco, textAlign: 'center', lineHeight: 1.05}}>💾 RESPOSTAS<br /><span style={{color: COR.ciano}}>SALVAS</span></div>
          </div>
          <div style={{position: 'absolute', ...centro(830), opacity: mola(t, M.salvas + 0.1, 12, 220) * titulo}}>
            <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 30, color: COR.cinza}}>no app pode aparecer como “Respostas rápidas”</div>
          </div>
          <Etiqueta t={t} de={M.conta - 0.1} cor={COR.ciano} tamanho={40} style={centro(940)}>💼 CONTA PROFISSIONAL</Etiqueta>
        </>
      )}
      {fB && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 560, padding: 34, ...caixa, opacity: form, scale: String(0.88 + 0.12 * form)}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: COR.ciano, letterSpacing: 1}}>💾 NOVA RESPOSTA SALVA</div>
          <div style={{marginTop: 22, fontFamily: INTER, fontWeight: 700, fontSize: 24, color: COR.cinza}}>Mensagem</div>
          <div style={{marginTop: 8, padding: '18px 22px', borderRadius: 20, background: 'rgba(255,255,255,.08)', border: '2px solid rgba(255,255,255,.2)', fontFamily: INTER, fontWeight: 600, fontSize: 32, lineHeight: 1.3, color: COR.branco, minHeight: 120}}>
            {digitar(t, M.salva, M.atalho - 0.2, RESPOSTA)}
            {t < M.atalho - 0.2 && <Cursor t={t} />}
          </div>
          <div style={{marginTop: 22, fontFamily: INTER, fontWeight: 700, fontSize: 24, color: COR.cinza}}>Atalho</div>
          <div style={{marginTop: 8, padding: '18px 22px', borderRadius: 20, background: 'rgba(255,210,94,.12)', border: `3px solid ${t >= M.atalho - 0.1 ? COR.amarelo : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 40, color: COR.amarelo, minHeight: 50}}>
            {atalho}
            {t >= M.atalho && t < M.tipo + 0.5 && <Cursor t={t} />}
          </div>
          <div style={{marginTop: 26, padding: '18px 0', borderRadius: 20, textAlign: 'center', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: salvo ? COR.marinho : COR.branco, background: salvo ? COR.verde : COR.azul}}>
            {salvo ? 'Salva ✓' : 'Salvar'}
          </div>
        </div>
      )}
      {fB && <Toque t={t} de={M.tipo + 0.15} toque={M.tipo + 0.55} x={460} y={1150} />}
      {fC && (
        <>
          <Conversa e={chat} top={540}>
            <Bolha lado="cliente">🛵 Como é a entrega?</Bolha>
            {enviada > 0.01 && <Bolha lado="loja" e={enviada} tamanho={34}>{RESPOSTA}</Bolha>}
          </Conversa>
          <div style={{position: 'absolute', left: 70, right: 70, top: 1040, opacity: chat}}>
            {sugestao > 0.01 && enviada < 0.5 && (
              <div style={{marginBottom: 14, padding: '16px 22px', borderRadius: 22, background: 'rgba(255,210,94,.14)', border: `3px solid ${COR.amarelo}`, fontFamily: INTER, fontWeight: 600, fontSize: 28, color: COR.branco, opacity: sugestao * (1 - enviada * 2), translate: `0px ${(1 - sugestao) * 30}px`}}>
                💾 {RESPOSTA}
              </div>
            )}
            <div style={{padding: '18px 26px', borderRadius: 99, background: 'rgba(255,255,255,.08)', border: '2px solid rgba(255,255,255,.25)', fontFamily: INTER, fontWeight: 700, fontSize: 34, color: t >= M.digita2 && enviada < 0.5 ? COR.amarelo : COR.cinza}}>
              {enviada >= 0.5 ? 'Mensagem…' : campo || 'Mensagem…'}
              {t >= M.digita2 && t < M.resposta && <Cursor t={t} />}
            </div>
          </div>
        </>
      )}
      {fC && <Carimbo t={t} de={M.aparece - 0.05} cor={COR.verde} tamanho={50} rot={-5} style={centro(1170)}>⚡ 1 TOQUE</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: salva as três que mais se repetem (preço, entrega, horário) e troca só o nome ----------

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.ponte - 0.15);
  if (!st) return null;
  const fB = t >= M.troca - 0.15;
  const cards: [string, string, number][] = [['💰', 'preco', M.preco], ['🛵', 'entrega', M.entrega3], ['🕘', 'horario', M.horario]];
  const msg = mola(t, M.troca - 0.1, 12, 220);
  const risca = suave(prog(t, M.nome - 0.05, 0.25));
  const nome = mola(t, M.nome + 0.25, 10, 240);
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!fB && (
        <>
          <Titulo t={t} de={M.salva2 - 0.1} top={560} tamanho={52}>💾 SALVA AS <span style={{color: COR.amarelo}}>3</span> QUE MAIS SE REPETEM</Titulo>
          <div style={{position: 'absolute', left: 90, right: 90, top: 760, display: 'flex', flexDirection: 'column', gap: 22}}>
            {cards.map(([ic, at, de]) => {
              const e = mola(t, de - 0.1, 11, 230);
              return e > 0.01 ? (
                <div key={at} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '20px 28px', borderRadius: 26, ...caixa, border: `4px solid ${COR.ciano}`, opacity: e, translate: `${(1 - e) * 120}px 0px`}}>
                  <div style={{fontSize: 56}}>{ic}</div>
                  <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.amarelo}}>/{at}</div>
                  <div style={{marginLeft: 'auto', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: COR.verde}}>SALVA ✓</div>
                </div>
              ) : null;
            })}
          </div>
        </>
      )}
      {fB && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 730, opacity: msg, scale: String(0.88 + 0.12 * msg)}}>
          <Bolha lado="loja" tamanho={44}>
            Oi,{' '}
            <span style={{position: 'relative', display: 'inline-block'}}>
              <span style={{opacity: 1 - 0.6 * risca, textDecoration: risca > 0.5 ? 'line-through' : 'none', textDecorationColor: COR.vermelho, textDecorationThickness: 6}}>cliente</span>
              {nome > 0.01 && (
                <span style={{position: 'absolute', left: 0, top: -64, padding: '4px 14px', borderRadius: 12, background: COR.amarelo, color: COR.marinho, fontFamily: MONT, fontWeight: 900, fontSize: 40, opacity: nome, scale: String(interpolate(nome, [0, 1], [1.6, 1])), whiteSpace: 'nowrap'}}>Carla</span>
              )}
            </span>
            ! {RESPOSTA}
          </Bolha>
        </div>
      )}
      {fB && <Etiqueta t={t} de={M.nome - 0.1} cor={COR.amarelo} tamanho={38} style={centro(560)}>✏️ SÓ O NOME MUDA</Etiqueta>}
      {fB && <Carimbo t={t} de={M.robo - 0.05} cor={COR.verde} tamanho={50} rot={-4} style={centro(1060)}>🙂 SEM CARA DE ROBÔ</Carimbo>}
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
        {linha(a, COR.amarelo, '💬', 'ATENDER', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Poste um Reels curto do bastidor na sexta, 19h.';
const LEGENDA_POST = 'Do forno pra sua mesa em 15 segundos ✨';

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
      <Porque t={t} />
      <Dica1 t={t} />
      <Dica2 t={t} />
      <Ponte1 t={t} />
      <Ponte2 t={t} />
      <Endereco t={t} />
      <CardVoz t={t} />
      <Fonte t={t} />
      <Marcador t={t} />
      <SeguirSobre t={t} />
      <TodaSemana t={t} />
    </AbsoluteFill>
  );
};

const EVENTOS: Evento[] = [
  // Abertura
  {som: 'pop', em: 0.1, volume: 0.45},
  {som: 'tecla', em: M.cliente, volume: 0.35},
  {som: 'impacto', em: M.desiste - 0.05, volume: 0.5},
  {som: 'tecla', em: M.digitando, volume: 0.4},
  {som: 'risco', em: M.ne - 0.05, volume: 0.5},
  // Porquê
  {som: 'swoosh', em: T.meio - 0.3, volume: 0.35},
  {som: 'whoosh_in', em: M.direct0 - 0.3, volume: 0.4},
  {som: 'pop', em: M.perguntas - 0.05, volume: 0.4},
  {som: 'pop', em: M.quanto - 0.1, volume: 0.45},
  {som: 'pop', em: M.como - 0.1, volume: 0.45},
  {som: 'pop', em: M.horas - 0.1, volume: 0.45},
  {som: 'tecla', em: M.digita0, volume: 0.4},
  {som: 'impacto', em: M.novo - 0.05, volume: 0.45},
  {som: 'tecla', em: M.vez0, volume: 0.35},
  {som: 'whoosh_in', em: M.isso - 0.5, volume: 0.4},
  {som: 'tique', em: M.isso, volume: 0.5},
  {som: 'tique', em: M.espera, volume: 0.5},
  {som: 'tique', em: M.espera + 0.6, volume: 0.5},
  {som: 'impacto', em: M.outra - 0.05, volume: 0.55},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.respostas - 0.1, volume: 0.45},
  {som: 'pop', em: M.conta - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.salva - 0.4, volume: 0.4},
  {som: 'tecla', em: M.salva, volume: 0.35},
  {som: 'tecla', em: M.atalho, volume: 0.4},
  {som: 'toque', em: M.tipo + 0.55, volume: 0.6},
  {som: 'ding', em: M.tipo + 0.6, volume: 0.4},
  {som: 'whoosh_in', em: M.no2 - 0.4, volume: 0.4},
  {som: 'tecla', em: M.digita2, volume: 0.45},
  {som: 'pop', em: M.resposta - 0.1, volume: 0.45},
  {som: 'impacto', em: M.aparece - 0.05, volume: 0.5},
  {som: 'ding', em: M.aparece, volume: 0.4},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.salva2 - 0.1, volume: 0.4},
  {som: 'pop', em: M.preco - 0.1, volume: 0.45},
  {som: 'pop', em: M.entrega3 - 0.1, volume: 0.45},
  {som: 'pop', em: M.horario - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.troca - 0.4, volume: 0.4},
  {som: 'risco', em: M.nome - 0.05, volume: 0.5},
  {som: 'pop', em: M.nome + 0.25, volume: 0.45},
  {som: 'impacto', em: M.robo - 0.05, volume: 0.5},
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
    // Gancho todo em motion (sem clipe A hoje); a Luísa aparece falando no CTA (clipe aprovado do 015).
    {de: T.a, modo: 'fora'},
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
  corEspecial: {'desiste': COR.vermelho, 'digitando,': COR.amarelo, 'loja.': COR.vermelho, 'salvas.': COR.ciano, 'atalho,': COR.amarelo, 'aparece.': COR.verde, 'nome': COR.amarelo, 'robô.': COR.verde, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
