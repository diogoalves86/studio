import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './BordaPreta';

// 049. borda-preta: "O próprio Instagram avisa: Reels com borda preta aparece menos." A central de ajuda do Instagram diz
// que mostra menos Reels com borda, logo ou marca d'água; a borda mais comum é a faixa preta do vídeo gravado deitado.
// Duas dicas (grava em pé; amplia com dois dedos até cobrir a tela) e a ponte para o site do Digo Social antes do CTA.
export const BordaPreta: React.FC = () => <Destaque c={CONFIG} />;
export const BORDA_PRETA_DURACAO = duracao(CONFIG);
