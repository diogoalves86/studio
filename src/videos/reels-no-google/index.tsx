import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ReelsNoGoogle';

// 055. reels-no-google: "Quase ninguém sabe, mas o seu Reels pode aparecer no Google."
export const ReelsNoGoogle: React.FC = () => <Destaque c={CONFIG} />;
export const REELS_NO_GOOGLE_DURACAO = duracao(CONFIG);
