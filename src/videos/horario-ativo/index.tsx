import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './HorarioAtivo';

// 077. horario-ativo: "Mesmo bolo, mesma legenda. Só mudou a hora de postar."
export const HorarioAtivo: React.FC = () => <Destaque c={CONFIG} />;
export const HORARIO_ATIVO_DURACAO = duracao(CONFIG);
