import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './MostraOProcesso';

// 050. mostra-o-processo: "Esse erro faz o cliente achar que o seu produto é caro." Só o produto pronto esconde o
// trabalho; mostrando o processo, o cliente entende o valor. Duas dicas (3 pedaços curtos; o detalhe só seu, com o porquê)
// e a ponte para o site do Digo Social ("Acesse digosocial.com") antes do CTA de seguir.
export const MostraOProcesso: React.FC = () => <Destaque c={CONFIG} />;
export const MOSTRA_O_PROCESSO_DURACAO = duracao(CONFIG);
