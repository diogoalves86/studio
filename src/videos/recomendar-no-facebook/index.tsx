import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './RecomendarNoFacebook';

// 064. recomendar-no-facebook: "Tem cliente seu que só usa Facebook e nunca viu o seu Reels, né?"
export const RecomendarNoFacebook: React.FC = () => <Destaque c={CONFIG} />;
export const RECOMENDAR_NO_FACEBOOK_DURACAO = duracao(CONFIG);
