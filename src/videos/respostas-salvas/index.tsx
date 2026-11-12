import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './RespostasSalvas';

// 057. respostas-salvas: "Por que o cliente desiste enquanto você ainda está digitando, né?"
export const RespostasSalvas: React.FC = () => <Destaque c={CONFIG} />;
export const RESPOSTAS_SALVAS_DURACAO = duracao(CONFIG);
