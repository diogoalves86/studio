import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './CapaNaGrade';

// 048. capa-na-grade: "O seu perfil corta um quarto de cada vídeo que você posta." A grade do perfil é 3:4 e o Reels é
// 9:16: título da capa na ponta some. Duas dicas (escolher a capa; título no meio, grande) e a ponte para o site do
// Digo Social ("Acesse digosocial.com") antes do CTA de seguir.
export const CapaNaGrade: React.FC = () => <Destaque c={CONFIG} />;
export const CAPA_NA_GRADE_DURACAO = duracao(CONFIG);
