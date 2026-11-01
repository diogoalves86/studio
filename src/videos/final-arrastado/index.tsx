import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './FinalArrastado';

// 040. final-arrastado: "Esse erro faz quem assiste sair antes do seu vídeo acabar." Enrolar no final faz a pessoa passar;
// duas dicas (termina na frase mais forte; escreve a última frase antes de gravar) e a ponte para o site do Digo Social antes do CTA de seguir.
export const FinalArrastado: React.FC = () => <Destaque c={CONFIG} />;
export const FINAL_DURACAO = duracao(CONFIG);
