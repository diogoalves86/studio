import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './NaoPerturbe';

// 070. nao-perturbe: "Mesmo vídeo, mesma pessoa. Só mudou um botão antes de gravar."
export const NaoPerturbe: React.FC = () => <Destaque c={CONFIG} />;
export const NAO_PERTURBE_DURACAO = duracao(CONFIG);
