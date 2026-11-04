import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './PrecoNoDirect';

// 047. preco-no-direct: "Por que a pessoa pergunta o preço e some, né?" Responder "te chamei no direct" dá trabalho
// para o cliente. Duas dicas (preço no post; preço na primeira mensagem + uma pergunta) e a ponte para o site do
// Digo Social ("Acesse digosocial.com") antes do CTA de seguir.
export const PrecoNoDirect: React.FC = () => <Destaque c={CONFIG} />;
export const PRECO_NO_DIRECT_DURACAO = duracao(CONFIG);
