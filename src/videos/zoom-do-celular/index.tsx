import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ZoomDoCelular';

// 063. zoom-do-celular: "Mesmo celular, mesmo bolo. Só mudou uma coisa."
export const ZoomDoCelular: React.FC = () => <Destaque c={CONFIG} />;
export const ZOOM_DO_CELULAR_DURACAO = duracao(CONFIG);
