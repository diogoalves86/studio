import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './NarracaoPorCima';

// 068. narracao-por-cima: "Para de falar enquanto faz o bolo."
export const NarracaoPorCima: React.FC = () => <Destaque c={CONFIG} />;
export const NARRACAO_POR_CIMA_DURACAO = duracao(CONFIG);
