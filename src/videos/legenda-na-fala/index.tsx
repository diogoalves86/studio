import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './LegendaNaFala';

// 097. legenda-na-fala: "Esse erro faz quem assiste sem som passar o seu vídeo."
export const LegendaNaFala: React.FC = () => <Destaque c={CONFIG} />;
export const LEGENDA_NA_FALA_DURACAO = duracao(CONFIG);
