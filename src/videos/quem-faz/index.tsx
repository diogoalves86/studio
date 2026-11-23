import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './QuemFaz';

// 089. quem-faz: "Você só posta o produto, e ninguém sabe quem faz, né?"
export const QuemFaz: React.FC = () => <Destaque c={CONFIG} />;
export const QUEM_FAZ_DURACAO = duracao(CONFIG);
