import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './AudioNoDirect';

// 062. audio-no-direct: "Para de responder cliente com áudio de dois minutos."
export const AudioNoDirect: React.FC = () => <Destaque c={CONFIG} />;
export const AUDIO_NO_DIRECT_DURACAO = duracao(CONFIG);
