import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './Colaboracao';

// 075. colaboracao: "Esse erro faz a sua parceria aparecer só no seu perfil."
export const Colaboracao: React.FC = () => <Destaque c={CONFIG} />;
export const COLABORACAO_DURACAO = duracao(CONFIG);
