import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ModelosDoReels';

// 072. modelos-do-reels: "O Instagram tem um botão que copia o ritmo de um Reels que já deu certo."
export const ModelosDoReels: React.FC = () => <Destaque c={CONFIG} />;
export const MODELOS_DO_REELS_DURACAO = duracao(CONFIG);
