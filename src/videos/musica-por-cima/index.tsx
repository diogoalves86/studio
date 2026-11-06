import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './MusicaPorCima';

// 052. musica-por-cima: "Quem assiste sai do seu vídeo, e a culpa é da música." Música no volume da voz cansa quem assiste;
// duas dicas (abaixar a música até quase sumir; música sem letra) e a ponte para o site do Digo Social
// ("Acesse digosocial.com") antes do CTA de seguir.
export const MusicaPorCima: React.FC = () => <Destaque c={CONFIG} />;
export const MUSICA_POR_CIMA_DURACAO = duracao(CONFIG);
