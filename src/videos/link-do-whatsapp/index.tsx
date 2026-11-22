import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './LinkDoWhatsapp';

// 084. link-do-whatsapp: "Seu cliente toca no link do seu WhatsApp e não manda nada. E a culpa não é dele."
export const LinkDoWhatsapp: React.FC = () => <Destaque c={CONFIG} />;
export const LINK_DO_WHATSAPP_DURACAO = duracao(CONFIG);
