import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './Postura';

// 054. postura: "Mesma pessoa, mesmo texto. Só mudou a postura."
export const Postura: React.FC = () => <Destaque c={CONFIG} />;
export const POSTURA_DURACAO = duracao(CONFIG);
