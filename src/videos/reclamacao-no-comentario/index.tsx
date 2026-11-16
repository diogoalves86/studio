import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ReclamacaoNoComentario';

// 067. reclamacao-no-comentario: "Cliente reclamou no seu post e a vontade é apagar, né?"
export const ReclamacaoNoComentario: React.FC = () => <Destaque c={CONFIG} />;
export const RECLAMACAO_NO_COMENTARIO_DURACAO = duracao(CONFIG);
