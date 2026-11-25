import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {Toque} from '../destaques-instagram/Componentes';
import {Config, Evento} from './Destaque';
import {em, PALAVRAS, TRECHOS} from './palavras';
import {ARQ, caixa, clamp, COR, INTER, MONT, Pilula, prog, useBloco, useMola, useT} from './tema';

// 095 · Você entrega o bolo e nunca mais fala com a cliente, né?
// Porquê: quem já comprou e gostou compra de novo mais fácil, mas sem notícia sua esquece de você até a próxima festa.
// Dica 1: no dia seguinte, "E aí, gostaram do bolo?" (sem oferecer nada). Dica 2: anota a data da festa e manda um lembrete um mês antes.
// Ponte: "Acesse digosocial.com". CTA de seguir. Base: 093/094. Conversa recriada (ilustrativa).

const T = TRECHOS;
const primeira = em('primeira');
const segunda = em('segunda', primeira);
const manda2 = em('manda', segunda);
const desteano = em('ano', em('deste'));
const ponte = em('e', desteano);
const M = {
  entrega0: em('entrega'),
  bolo0: em('bolo'),
  nunca0: em('nunca'),
  fala0: em('fala'),
  cliente0: em('cliente'),
  ne0: em('né'),
  comprou: em('comprou'),
  compra: em('compra'),
  sem: em('sem'),
  esquece: em('esquece'),
  proxima: em('próxima'),
  festa1: em('festa'),
  primeira,
  dia: em('dia', primeira),
  eai: em('e', em('manda', primeira)),
  bolo1: em('bolo', primeira),
  sem2: em('sem', primeira),
  pergunta: em('pergunta'),
  segunda,
  anota: em('anota'),
  data2: em('data', segunda),
  festa2: em('festa', segunda),
  mes: em('mês'),
  manda2,
  ano: em('ano', manda2),
  desteano,
  deste: em('deste'),
  ponte,
  fazer: em('cuidar', ponte),
  postar: em('postar', ponte),
  digo1: em('digo', T.meio),
  site: em('site'),
  sugere: em('sugere'),
  escreve: em('escreve', em('sugere')),
  legenda: em('legenda', em('sugere')),
  agenda: em('agenda', em('sugere')),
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

// ---------- Peças do 095 (conversa recriada; ilustrativa) ----------

type Bolha = {de: 'eu' | 'ela'; txt: string; cursor?: boolean; e?: number};
// Conversa com a cliente (WhatsApp/direct genérico, sem marca).
const Conversa: React.FC<{t: number; e: number; top?: number; bolhas: Bolha[]; rodape?: string}> = ({t, e, top = 470, bolhas, rodape}) => (
  <div style={{position: 'absolute', left: 110, right: 110, top, borderRadius: 34, background: '#EFE7DD', overflow: 'hidden', opacity: e, translate: `0px ${(1 - e) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px', background: '#fff'}}>
      <div style={{width: 64, height: 64, borderRadius: 99, background: 'linear-gradient(135deg,#7FD3FF,#2F7BFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>👩🏻</div>
      <div>
        <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: '#111'}}>Ana Paula</div>
        <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 22, color: '#777'}}>cliente · bolo do Pedro</div>
      </div>
    </div>
    <div style={{padding: '22px 20px 26px', display: 'flex', flexDirection: 'column', gap: 14, minHeight: 200}}>
      {bolhas.map((b, i) => {
        const k = b.e ?? 1;
        return (
          <div key={i} style={{alignSelf: b.de === 'eu' ? 'flex-end' : 'flex-start', maxWidth: '82%', padding: '14px 20px', borderRadius: 22, background: b.de === 'eu' ? '#D9FDD3' : '#fff', fontFamily: INTER, fontWeight: 600, fontSize: 32, lineHeight: 1.3, color: '#111', opacity: k, scale: String(0.85 + 0.15 * k), boxShadow: '0 2px 4px rgba(0,0,0,.1)'}}>
            {b.txt}{b.cursor && <Cursor t={t} />}
          </div>
        );
      })}
      {rodape && <div style={{alignSelf: 'center', marginTop: 6, padding: '6px 16px', borderRadius: 12, background: 'rgba(0,0,0,.08)', fontFamily: INTER, fontWeight: 700, fontSize: 24, color: '#666'}}>{rodape}</div>}
    </div>
  </div>
);

// ---------- Abertura: a entrega e o silêncio ----------

// Momentos artificiais do clipe A até «mais» (1,17–1,87 s, o clipe repetiu "mais"): motion até lá;
// a Luísa entra em «fala com a cliente, né?».
const A0 = M.fala0 - 0.06;

const Abertura: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t >= A0 + 0.3) return null;
  const sai = prog(t, A0 - 0.05, 0.25);
  const e = mola(t, 0.02, 12, 220);
  const ok = mola(t, M.entrega0 + 0.1, 12, 230);
  return (
    <AbsoluteFill style={{opacity: 1 - sai, background: 'radial-gradient(circle at 50% 45%, #13214A 0%, #05091A 75%)', overflow: 'hidden'}}>
      <Conversa t={t} e={e} top={520} bolhas={[{de: 'eu', txt: 'Bolo entregue! 🎂 Feliz aniversário pro Pedro!'}, {de: 'ela', txt: 'Obrigada! Chegou certinho 😊', e: ok}]} rodape={t >= M.nunca0 - 0.05 ? '💤 e depois… nada' : undefined} />
      {t >= M.nunca0 - 0.05 && <Carimbo t={t} de={M.nunca0 - 0.05} cor={COR.vermelho} tamanho={56} rot={-5} style={centro(1150)}>🔇 NUNCA MAIS</Carimbo>}
      {t >= M.bolo0 - 0.1 && t < M.nunca0 - 0.05 && <Etiqueta t={t} de={M.bolo0 - 0.05} cor={COR.verde} tamanho={44} style={centro(330)}>✓ ENTREGUE</Etiqueta>}
    </AbsoluteFill>
  );
};

const Rotulo: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < A0 || t >= T.meio) return null;
  const e = mola(t, A0, 11, 220) * (1 - prog(t, T.meio - 0.15, 0.12));
  if (e <= 0.01) return null;
  const ne = t >= M.ne0 - 0.08;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', justifyContent: 'center', opacity: e, scale: String(interpolate(e, [0, 1], [1.5, 1])), rotate: ne ? '3deg' : '-3deg', zIndex: 7}}>
      <div style={{padding: '14px 28px', borderRadius: 24, background: ne ? COR.ciano : COR.amarelo, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: COR.marinho, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>{ne ? '🙋🏾‍♀️ ACONTECE AÍ?' : '🔇 NEM UM “OI”?'}</div>
    </div>
  );
};

const Marcador: React.FC<{t: number}> = ({t}) => {
  const mola = useMola();
  if (t < M.primeira - 0.1 || t >= M.ponte + 0.4) return null;
  const e = mola(t, M.primeira, 13, 200) * (1 - prog(t, M.ponte - 0.1, 0.3));
  const marcas = [M.primeira, M.segunda];
  const nomes = ['💬 NO DIA SEGUINTE', '📒 A DATA DA FESTA'];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, zIndex: 6}}>
      {nomes.map((n, i) => {
        const on = t >= marcas[i] - 0.1;
        return <div key={n} style={{padding: '10px 16px', borderRadius: 16, background: on ? 'rgba(5,40,20,.95)' : 'rgba(8,16,44,.9)', border: `3px solid ${on ? COR.verde : 'rgba(255,255,255,.2)'}`, fontFamily: MONT, fontWeight: 900, fontSize: 24, color: on ? COR.branco : COR.cinza}}>{on ? n : `DICA ${i + 1}`}</div>;
      })}
    </div>
  );
};

// ---------- O porquê: quem já gostou compra de novo… se lembrar de você ----------

const Porque: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, T.meio, M.primeira - 0.15);
  if (!st) return null;
  const c1 = mola(t, M.comprou - 0.1, 12, 220);
  const c2 = mola(t, M.compra - 0.1, 12, 220);
  const silencio = t >= M.sem - 0.1;
  const some = interpolate(t, [M.esquece - 0.05, M.esquece + 0.8], [1, 0.25], clamp);
  return (
    <AbsoluteFill style={st}>
      {!silencio && (
        <div style={{position: 'absolute', left: 110, right: 110, top: 520, display: 'flex', flexDirection: 'column', gap: 30}}>
          <div style={{padding: '30px 34px', borderRadius: 30, ...caixa, border: `4px solid ${COR.verde}`, fontFamily: MONT, fontWeight: 900, fontSize: 50, color: COR.branco, textAlign: 'center', opacity: c1, translate: `${(1 - c1) * 120}px 0px`}}>💚 JÁ COMPROU E GOSTOU</div>
          <div style={{fontSize: 80, textAlign: 'center', opacity: c2}}>⬇️</div>
          <div style={{padding: '30px 34px', borderRadius: 30, ...caixa, border: `4px solid ${COR.ciano}`, fontFamily: MONT, fontWeight: 900, fontSize: 50, color: COR.branco, textAlign: 'center', opacity: c2, translate: `${(1 - c2) * 120}px 0px`}}>🔁 COMPRA DE NOVO MAIS FÁCIL</div>
        </div>
      )}
      {silencio && (
        <>
          <Conversa t={t} e={mola(t, M.sem - 0.1, 12, 220) * some} top={470} bolhas={[{de: 'ela', txt: 'Obrigada! Chegou certinho 😊'}]} rodape={t >= M.esquece - 0.1 ? '⏳ 11 meses depois…' : '…'} />
          {t >= M.sem - 0.1 && t < M.proxima - 0.1 && <Etiqueta t={t} de={M.sem - 0.05} cor={COR.cinza} tamanho={40} style={centro(330)}>🔇 SEM NOTÍCIA SUA</Etiqueta>}
          {t >= M.proxima - 0.1 && <Carimbo t={t} de={M.festa1 - 0.05} cor={COR.vermelho} tamanho={52} rot={-5} style={centro(1000)}>🎉 PRÓXIMA FESTA: OUTRA LOJA</Carimbo>}
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Dica 1: no dia seguinte, só pergunta ----------

const PERGUNTA = 'E aí, gostaram do bolo? 😊';

const Dica1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.primeira - 0.15, M.segunda - 0.15);
  if (!st) return null;
  const e = mola(t, M.dia - 0.1, 12, 220);
  const msg = t >= M.eai - 0.1 ? digitar(t, M.eai - 0.05, M.bolo1 + 0.3, PERGUNTA) : '';
  const resp = mola(t, M.pergunta - 0.05, 12, 230);
  const bolhas: Bolha[] = [{de: 'ela', txt: 'Obrigada! Chegou certinho 😊'}];
  if (msg) bolhas.push({de: 'eu', txt: msg, cursor: t < M.bolo1 + 0.3});
  if (resp > 0.01) bolhas.push({de: 'ela', txt: 'Amamos!! Foi o sucesso da festa 😍', e: resp});
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.primeira} n={1} />
      <Conversa t={t} e={e} top={560} bolhas={bolhas} />
      {t >= M.dia - 0.1 && t < M.sem2 - 0.1 && <Etiqueta t={t} de={M.dia - 0.05} cor={COR.ciano} tamanho={40} style={centro(1260)}>📅 NO DIA SEGUINTE</Etiqueta>}
      {t >= M.sem2 - 0.1 && t < M.pergunta - 0.1 && <Etiqueta t={t} de={M.sem2 - 0.05} cor={COR.amarelo} tamanho={40} style={centro(1260)}>🚫 SEM OFERECER NADA</Etiqueta>}
      {t >= M.pergunta - 0.05 && <Carimbo t={t} de={M.pergunta} cor={COR.verde} tamanho={52} rot={-4} style={centro(1260)}>✓ SÓ PERGUNTA</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Dica 2: anota a data da festa e lembra um mês antes ----------

const LEMBRETE = 'Ano passado, o bolo do Pedro foi daqui 🎂 Bora fazer o deste ano?';

const Dica2: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.segunda - 0.15, M.fazer + 0.2);
  if (!st) return null;
  const chat = t >= M.manda2 - 0.15;
  const ag = mola(t, M.anota - 0.1, 12, 220) * (1 - prog(t, M.manda2 - 0.3, 0.2));
  const nota = t >= M.data2 - 0.1 ? digitar(t, M.data2 - 0.05, M.festa2 + 0.4, 'Pedro · aniversário 12/03 🎂') : '';
  const sino = mola(t, M.mes - 0.1, 10, 240);
  const msg = t >= M.ano - 0.1 ? digitar(t, M.ano - 0.05, M.deste - 0.05, LEMBRETE) : '';
  const resp = mola(t, M.desteano + 0.05, 12, 230);
  const bolhas: Bolha[] = [{de: 'ela', txt: 'Amamos!! Foi o sucesso da festa 😍'}];
  if (msg) bolhas.push({de: 'eu', txt: msg, cursor: t < M.deste - 0.05});
  if (resp > 0.01) bolhas.push({de: 'ela', txt: 'Bora!! Quero o mesmo 😍', e: resp});
  return (
    <AbsoluteFill style={st}>
      <SeloDica t={t} de={M.segunda} n={2} />
      {!chat && (
        <div style={{position: 'absolute', left: 130, right: 130, top: 580, padding: '30px 34px', borderRadius: 30, background: '#FFF7D6', opacity: ag, translate: `0px ${(1 - ag) * 80}px`, boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: '#8A6D00'}}>📒 CADERNO DE CLIENTES</div>
          <div style={{marginTop: 18, fontFamily: INTER, fontWeight: 700, fontSize: 40, color: '#222', minHeight: 56}}>{nota}{t >= M.data2 - 0.1 && t < M.festa2 + 0.4 && <Cursor t={t} />}</div>
          {sino > 0.01 && (
            <div style={{marginTop: 22, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '12px 20px', borderRadius: 18, background: COR.marinho, opacity: sino, scale: String(interpolate(sino, [0, 1], [1.5, 1]))}}>
              <span style={{fontSize: 40}}>🔔</span>
              <span style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: COR.amarelo}}>LEMBRETE: 12/02 (1 MÊS ANTES)</span>
            </div>
          )}
        </div>
      )}
      {chat && <Conversa t={t} e={mola(t, M.manda2 - 0.15, 12, 220)} top={560} bolhas={bolhas} rodape="12 de fevereiro" />}
      {resp > 0.01 && <Carimbo t={t} de={M.desteano + 0.1} cor={COR.verde} tamanho={52} rot={-4} style={centro(1330)}>✓ PEDIDO DE NOVO</Carimbo>}
    </AbsoluteFill>
  );
};

// ---------- Ponte (modelo aprovado no 031) ----------

const Ponte1: React.FC<{t: number}> = ({t}) => {
  const bloco = useBloco();
  const mola = useMola();
  const st = bloco(t, M.fazer + 0.1, M.digo1 - 0.15);
  if (!st) return null;
  const a = mola(t, M.fazer + 0.15, 11, 220);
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
        {linha(a, COR.amarelo, '💬', 'CUIDAR DE CADA CLIENTE', 'já dá trabalho ✓')}
        {linha(b, COR.verde, '📲', 'POSTAR', 'não precisa dar trabalho')}
      </div>
    </AbsoluteFill>
  );
};

const SUGESTAO = 'Post com a foto que a cliente mandou da festa. Sexta, 19h.';
const LEGENDA_POST = 'A festa do Pedro foi com bolo daqui 🎂 Obrigada pela confiança, Ana Paula!';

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
            <div style={{width: 120, height: 170, borderRadius: 16, background: 'linear-gradient(170deg, #FFB347, #FF6F61)', border: '3px solid #fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🎂</div>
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
  {som: 'whoosh_in', em: 0.02, volume: 0.35},
  {som: 'pop', em: M.entrega0 + 0.1, volume: 0.45},
  {som: 'ding', em: M.bolo0 - 0.05, volume: 0.45},
  {som: 'whoosh_out', em: A0 - 0.3, volume: 0.45},
  {som: 'impacto', em: M.nunca0 - 0.05, volume: 0.45},
  {som: 'pop', em: A0, volume: 0.4},
  {som: 'pop', em: M.ne0 - 0.08, volume: 0.45},
  // Porquê
  {som: 'pop', em: M.comprou - 0.1, volume: 0.4},
  {som: 'pop', em: M.compra - 0.1, volume: 0.4},
  {som: 'whoosh_in', em: M.sem - 0.35, volume: 0.4},
  {som: 'tique', em: M.esquece - 0.05, volume: 0.45},
  {som: 'impacto', em: M.festa1 - 0.05, volume: 0.5},
  // Dica 1
  {som: 'impacto', em: M.primeira, volume: 0.5},
  {som: 'pop', em: M.dia - 0.05, volume: 0.4},
  {som: 'tecla', em: M.eai - 0.05, volume: 0.45},
  {som: 'pop', em: M.sem2 - 0.05, volume: 0.4},
  {som: 'ding', em: M.pergunta - 0.05, volume: 0.5},
  // Dica 2
  {som: 'impacto', em: M.segunda, volume: 0.5},
  {som: 'pop', em: M.anota - 0.1, volume: 0.4},
  {som: 'tecla', em: M.data2 - 0.05, volume: 0.45},
  {som: 'ding', em: M.mes - 0.1, volume: 0.45},
  {som: 'whoosh_in', em: M.manda2 - 0.4, volume: 0.4},
  {som: 'tecla', em: M.ano - 0.05, volume: 0.45},
  {som: 'pop', em: M.desteano + 0.05, volume: 0.45},
  {som: 'impacto', em: M.desteano + 0.1, volume: 0.45},
  // Ponte
  {som: 'swoosh', em: M.fazer - 0.4, volume: 0.4},
  {som: 'pop', em: M.fazer + 0.15, volume: 0.4},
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

// Abre com a conversa da entrega (fora de cena); a Luísa entra em «nunca mais fala…» e ganha punch-in em «né?».
const ESTADOS: Config['estados'] = [
  {de: 0, modo: 'fora'},
  {de: A0, modo: 'cheia', escala: [1.06, 1.12], punch: true},
  {de: M.ne0 - 0.08, modo: 'cheia', escala: [1.2, 1.24], punch: true},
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
    // abertura: a conversa ocupa a área da legenda; com a Luísa, o rótulo resume
    [0.3, T.meio],
    // porquê/dicas: cartões, conversa e carimbos ocupam a área da legenda; o que é dito está escrito
    [T.meio, M.primeira - 0.15],
    [M.primeira + 0.6, M.fazer + 0.2],
    // o endereço "digosocial.com" já está escrito grande
    [M.acesse - 0.15, T.b],
    [T.b, B2],
    [B2, T.fim],
  ],
  corEspecial: {'festa': COR.ciano, 'aprova.': COR.verde, 'site': COR.ciano},
  eventos: EVENTOS,
  Cena,
};
