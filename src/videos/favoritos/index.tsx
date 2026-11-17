import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './Favoritos';

// 069. favoritos: "Quase ninguém usa, mas o seu cliente pode ver o seu post antes dos outros."
export const Favoritos: React.FC = () => <Destaque c={CONFIG} />;
export const FAVORITOS_DURACAO = duracao(CONFIG);
