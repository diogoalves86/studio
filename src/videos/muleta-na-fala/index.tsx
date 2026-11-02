import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './MuletaNaFala';

// 043. muleta-na-fala: "Esse erro faz quem assiste achar que você não sabe do que está falando." A muleta ("é…", "tipo", "né")
// soa como dúvida; duas dicas (troca a muleta pelo silêncio; grava uma frase por vez) e a ponte para o site do Digo Social antes do CTA de seguir.
export const MuletaNaFala: React.FC = () => <Destaque c={CONFIG} />;
export const MULETA_NA_FALA_DURACAO = duracao(CONFIG);
