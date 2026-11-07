import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './GraficoDeRetencao';

// 056. grafico-de-retencao: "Seu vídeo não é chato inteiro. Tem um pedaço só que faz a pessoa sair."
export const GraficoDeRetencao: React.FC = () => <Destaque c={CONFIG} />;
export const GRAFICO_DE_RETENCAO_DURACAO = duracao(CONFIG);
