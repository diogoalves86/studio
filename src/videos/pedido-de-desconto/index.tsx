import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './PedidoDeDesconto';

// 071. pedido-de-desconto: "Cliente pediu desconto e você baixou o preço na hora, né?"
export const PedidoDeDesconto: React.FC = () => <Destaque c={CONFIG} />;
export const PEDIDO_DE_DESCONTO_DURACAO = duracao(CONFIG);
