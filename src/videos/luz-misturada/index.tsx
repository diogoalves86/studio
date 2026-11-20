import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './LuzMisturada';

// 079. luz-misturada: "Seu bolo é branquinho, mas no vídeo ele sai amarelado, né?"
export const LuzMisturada: React.FC = () => <Destaque c={CONFIG} />;
export const LUZ_MISTURADA_DURACAO = duracao(CONFIG);
