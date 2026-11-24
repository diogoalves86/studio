import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ForaDoHorario';

// 090. fora-do-horario: "Mesma mensagem, dez da noite. Uma loja anotou o pedido. A outra perdeu a cliente."
export const ForaDoHorario: React.FC = () => <Destaque c={CONFIG} />;
export const FORA_DO_HORARIO_DURACAO = duracao(CONFIG);
