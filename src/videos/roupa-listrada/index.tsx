import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './RoupaListrada';

// 042. roupa-listrada: "Esse erro faz quem assiste achar que o seu vídeo travou." Listra fina e estampa miudinha tremem na tela (moiré);
// duas dicas (roupa lisa, cor sólida; cor que contraste com a parede) e a ponte para o site do Digo Social antes do CTA de seguir.
export const RoupaListrada: React.FC = () => <Destaque c={CONFIG} />;
export const ROUPA_LISTRADA_DURACAO = duracao(CONFIG);
