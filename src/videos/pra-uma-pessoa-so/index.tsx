import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './PraUmaPessoaSo';

// 085. pra-uma-pessoa-so: "Oi, pessoal! Essa frase faz cada cliente achar que não é com ele."
export const PraUmaPessoaSo: React.FC = () => <Destaque c={CONFIG} />;
export const PRA_UMA_PESSOA_SO_DURACAO = duracao(CONFIG);
