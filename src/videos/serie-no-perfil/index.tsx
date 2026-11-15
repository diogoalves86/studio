import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './SerieNoPerfil';

// 065. serie-no-perfil: "Esse erro faz o seu cliente esquecer de você entre um post e outro."
export const SerieNoPerfil: React.FC = () => <Destaque c={CONFIG} />;
export const SERIE_NO_PERFIL_DURACAO = duracao(CONFIG);
