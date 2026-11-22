import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './EnergiaNaCamera';

// 086. energia-na-camera: "Você grava com energia, mas no vídeo parece sem vontade, né?"
export const EnergiaNaCamera: React.FC = () => <Destaque c={CONFIG} />;
export const ENERGIA_NA_CAMERA_DURACAO = duracao(CONFIG);
