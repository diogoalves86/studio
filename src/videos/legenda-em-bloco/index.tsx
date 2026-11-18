import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './LegendaEmBloco';

// 073. legenda-em-bloco: "Duas legendas com as mesmas palavras. Só uma foi lida até o fim."
export const LegendaEmBloco: React.FC = () => <Destaque c={CONFIG} />;
export const LEGENDA_EM_BLOCO_DURACAO = duracao(CONFIG);
