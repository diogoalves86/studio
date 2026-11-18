import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './TravaOFoco';

// 074. trava-o-foco: "Um toque de dois segundos na tela deixa o seu bolo nítido no vídeo inteiro."
export const TravaOFoco: React.FC = () => <Destaque c={CONFIG} />;
export const TRAVA_O_FOCO_DURACAO = duracao(CONFIG);
