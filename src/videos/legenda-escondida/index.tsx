import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './LegendaEscondida';

// 037. legenda-escondida: "O Instagram esconde quase toda a sua legenda." Só o comecinho aparece antes do "… mais";
// duas dicas para a primeira linha e a ponte para o site do Digo Social ("acessa o Digo") antes do CTA de seguir.
export const LegendaEscondida: React.FC = () => <Destaque c={CONFIG} />;
export const LEGENDA_DURACAO = duracao(CONFIG);
