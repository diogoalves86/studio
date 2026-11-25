import {staticFile} from 'remotion';

// Mesmo dialeto visual do 002 ao 028; só os arquivos mudam.
export {caixa, clamp, COR, INTER, MONT, Pilula, prog, saida, suave, useBloco, useMola, useT} from '../destaques-instagram/tema';

const PASTA = '094. vinheta-no-comeco';

export const ARQ = {
  narracao: staticFile(`${PASTA}/video/narracao.wav`),
  // Clipes do Seedance 2 Mini já sincronizados com a voz natural (tools/sincronizar_avatar.py).
  // Clipes do Seedance 2 Mini já sincronizados com a voz natural (tools/sincronizar_avatar.py).

  // Sem clipe A neste vídeo (o clipe saiu com a fala embaralhada): o fundo desfocado e o trecho "a" usam o clipe do CTA (só aparece desfocado no fundo).
  clipe: (_lado: 'a' | 'b') => staticFile(`${PASTA}/hf/sync_B.mp4`),
  sfx: (som: string) => staticFile(`${PASTA}/sfx/${som}.wav`),
  // Logo oficial (cópia de ~/Documents/DigoSocial Logo Quadrada 1024x1024.png).
  logo: staticFile(`${PASTA}/prints/logo.png`),
  // Imagem oficial da Luísa (job 4312127e…): aparece no card de voz enquanto ela está fora de cena.
  luisa: staticFile(`${PASTA}/prints/luisa-ref.png`),
};
