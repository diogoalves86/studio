import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './NomeQueNinguemBusca';

// 092. nome-que-ninguem-busca: "Você deu um nome lindo pro seu bolo, e ninguém acha ele na busca, né?"
export const NomeQueNinguemBusca: React.FC = () => <Destaque c={CONFIG} />;
export const NOME_QUE_NINGUEM_BUSCA_DURACAO = duracao(CONFIG);
