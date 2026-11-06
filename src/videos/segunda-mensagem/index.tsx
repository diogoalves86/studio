import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './SegundaMensagem';

// 053. segunda-mensagem: "Quantos clientes você perdeu só porque não mandou a segunda mensagem, né?"
export const SegundaMensagem: React.FC = () => <Destaque c={CONFIG} />;
export const SEGUNDA_MENSAGEM_DURACAO = duracao(CONFIG);
