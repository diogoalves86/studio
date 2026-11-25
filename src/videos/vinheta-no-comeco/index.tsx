import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './VinhetaNoComeco';

// 094. vinheta-no-comeco: "Seu vídeo perde gente no primeiro segundo, e a culpa não é do assunto. É a vinheta com a sua logo."
export const VinhetaNoComeco: React.FC = () => <Destaque c={CONFIG} />;
export const VINHETA_NO_COMECO_DURACAO = duracao(CONFIG);
