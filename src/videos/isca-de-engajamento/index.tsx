import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './IscaDeEngajamento';

// 060. isca-de-engajamento: "O Instagram mostra menos o post que pede isso aqui."
export const IscaDeEngajamento: React.FC = () => <Destaque c={CONFIG} />;
export const ISCA_DE_ENGAJAMENTO_DURACAO = duracao(CONFIG);
