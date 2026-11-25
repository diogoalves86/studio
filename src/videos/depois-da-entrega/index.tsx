import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './DepoisDaEntrega';

// 095. depois-da-entrega: "Você entrega o bolo e nunca mais fala com a cliente, né?"
export const DepoisDaEntrega: React.FC = () => <Destaque c={CONFIG} />;
export const DEPOIS_DA_ENTREGA_DURACAO = duracao(CONFIG);
