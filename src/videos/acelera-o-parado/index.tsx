import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './AceleraOParado';

// 087. acelera-o-parado: "Mesmo bolo, mesma receita. … Só mudou a velocidade."
export const AceleraOParado: React.FC = () => <Destaque c={CONFIG} />;
export const ACELERA_O_PARADO_DURACAO = duracao(CONFIG);
