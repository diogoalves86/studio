import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './NatalDataLimite';

// 093. natal-data-limite: "Mesmo bolo de Natal, mesmo preço. Uma loja lotou a agenda, e a outra ficou esperando pedido."
export const NatalDataLimite: React.FC = () => <Destaque c={CONFIG} />;
export const NATAL_DATA_LIMITE_DURACAO = duracao(CONFIG);
