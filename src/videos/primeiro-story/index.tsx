import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './PrimeiroStory';

// 083. primeiro-story: "Os mesmos oito Stories. Num, a pessoa vê até o fim. No outro, sai no segundo."
export const PrimeiroStory: React.FC = () => <Destaque c={CONFIG} />;
export const PRIMEIRO_STORY_DURACAO = duracao(CONFIG);
