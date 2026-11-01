import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './FundoBaguncado';

// 039. fundo-baguncado: "Esse erro faz quem assiste prestar atenção em tudo, menos em você." O fundo bagunçado rouba o olho;
// duas dicas (no máximo três coisas; longe da parede) e a ponte para o site do Digo Social antes do CTA de seguir.
export const FundoBaguncado: React.FC = () => <Destaque c={CONFIG} />;
export const FUNDO_DURACAO = duracao(CONFIG);
