import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ReelsDeTresMinutos';

// 081. reels-de-tres-minutos: "Seu Reels não chega em quem não te segue. E a culpa não é do assunto. É o tamanho."
export const ReelsDeTresMinutos: React.FC = () => <Destaque c={CONFIG} />;
export const REELS_DE_TRES_MINUTOS_DURACAO = duracao(CONFIG);
