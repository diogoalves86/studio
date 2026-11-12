import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './TextoQueSome';

// 058. texto-que-some: "Esse erro faz quem assiste perder metade do que você escreveu na tela."
export const TextoQueSome: React.FC = () => <Destaque c={CONFIG} />;
export const TEXTO_QUE_SOME_DURACAO = duracao(CONFIG);
