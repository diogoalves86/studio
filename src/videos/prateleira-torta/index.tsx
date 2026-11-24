import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './PrateleiraTorta';

// 091. prateleira-torta: "Seu vídeo parece feito às pressas, e a culpa não é da câmera. É a prateleira torta atrás de você."
export const PrateleiraTorta: React.FC = () => <Destaque c={CONFIG} />;
export const PRATELEIRA_TORTA_DURACAO = duracao(CONFIG);
