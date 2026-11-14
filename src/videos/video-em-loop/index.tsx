import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './VideoEmLoop';

// 061. video-em-loop: "O seu vídeo acaba e a pessoa vai embora, né?"
export const VideoEmLoop: React.FC = () => <Destaque c={CONFIG} />;
export const VIDEO_EM_LOOP_DURACAO = duracao(CONFIG);
