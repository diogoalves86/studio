import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './LenteSuja';

// 041. lente-suja: "Esse erro faz quem assiste achar que o seu celular é ruim." Gravar com a lente suja deixa a imagem leitosa;
// duas dicas (limpa com pano de óculos antes de gravar; teste da lâmpada) e a ponte para o site do Digo Social antes do CTA de seguir.
export const LenteSuja: React.FC = () => <Destaque c={CONFIG} />;
export const LENTE_SUJA_DURACAO = duracao(CONFIG);
