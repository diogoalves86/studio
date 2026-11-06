import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './GenteNova';

// 051. gente-nova: "Faz esse teste: quantos que viram o seu Reels ainda não te seguem?" Ver insights mostra seguidores ×
// não seguidores; comparando os 5 últimos, o que mais chegou em gente nova mostra o assunto que atrai cliente novo.
// Ponte para o site do Digo Social ("Acesse digosocial.com") antes do CTA de seguir.
export const GenteNova: React.FC = () => <Destaque c={CONFIG} />;
export const GENTE_NOVA_DURACAO = duracao(CONFIG);
