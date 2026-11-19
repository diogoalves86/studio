import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './PraAmanha';

// 076. pra-amanha: "O cliente pede pra amanhã, você diz que não dá, e ele some, né?"
export const PraAmanha: React.FC = () => <Destaque c={CONFIG} />;
export const PRA_AMANHA_DURACAO = duracao(CONFIG);
