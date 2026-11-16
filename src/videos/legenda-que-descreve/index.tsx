import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './LegendaQueDescreve';

// 066. legenda-que-descreve: "Mesma foto, mesmo bolo. Só uma legenda vende."
export const LegendaQueDescreve: React.FC = () => <Destaque c={CONFIG} />;
export const LEGENDA_QUE_DESCREVE_DURACAO = duracao(CONFIG);
