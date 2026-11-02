import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './CameraDeTras';

// 045. camera-de-tras: "Mesmo celular, mesma pessoa, mesma luz. Só mudou a câmera." Quase todo mundo grava com a câmera da frente,
// mas na maioria dos celulares a de trás é bem melhor; duas dicas (vira o celular e olha pra lente; teste de 5 s e fita no chão)
// e a ponte para o site do Digo Social antes do CTA de seguir.
export const CameraDeTras: React.FC = () => <Destaque c={CONFIG} />;
export const CAMERA_DE_TRAS_DURACAO = duracao(CONFIG);
