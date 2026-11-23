import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './TextoCobrindo';

// 088. texto-cobrindo: "Encheu a tela de texto? Seu Reels acabou de perder gente nova."
export const TextoCobrindo: React.FC = () => <Destaque c={CONFIG} />;
export const TEXTO_COBRINDO_DURACAO = duracao(CONFIG);
