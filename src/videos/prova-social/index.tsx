import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ProvaSocial';

// 046. prova-social: "Para de falar bem do seu próprio produto." Quando você elogia, parece propaganda; quando é um cliente
// de verdade, quem está vendo acredita. Duas dicas (guarda os elogios e posta com licença; pede a foto na entrega)
// e a ponte para o site do Digo Social antes do CTA de seguir.
export const ProvaSocial: React.FC = () => <Destaque c={CONFIG} />;
export const PROVA_SOCIAL_DURACAO = duracao(CONFIG);
