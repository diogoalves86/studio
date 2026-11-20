import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ResumoDoPedido';

// 080. resumo-do-pedido: "Duas encomendas iguais. Uma virou elogio. A outra, briga na entrega."
export const ResumoDoPedido: React.FC = () => <Destaque c={CONFIG} />;
export const RESUMO_DO_PEDIDO_DURACAO = duracao(CONFIG);
