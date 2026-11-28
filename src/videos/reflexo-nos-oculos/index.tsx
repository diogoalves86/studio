import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './ReflexoNosOculos';

// 096. reflexo-nos-oculos: "Mesmos óculos, mesma luz. Num vídeo, dá pra ver os seus olhos. No outro, só o reflexo."
export const ReflexoNosOculos: React.FC = () => <Destaque c={CONFIG} />;
export const REFLEXO_NOS_OCULOS_DURACAO = duracao(CONFIG);
