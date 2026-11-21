import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './BlackFriday';

// 082. black-friday: "Black Friday chegando. E você vai postar só a porcentagem do desconto, né?"
export const BlackFriday: React.FC = () => <Destaque c={CONFIG} />;
export const BLACK_FRIDAY_DURACAO = duracao(CONFIG);
