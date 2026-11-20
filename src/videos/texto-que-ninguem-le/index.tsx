import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './TextoQueNinguemLe';

// 078. texto-que-ninguem-le: "Letra branca em cima de bolo branco. Ninguém leu o seu preço."
export const TextoQueNinguemLe: React.FC = () => <Destaque c={CONFIG} />;
export const TEXTO_QUE_NINGUEM_LE_DURACAO = duracao(CONFIG);
