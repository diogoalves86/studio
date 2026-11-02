import React from 'react';
import {Destaque, duracao} from './Destaque';
import {CONFIG} from './QualidadeNoUpload';

// 044. qualidade-no-upload: "Quase ninguém percebe, mas o Instagram piora o seu vídeo na hora de postar." O Instagram comprime o envio
// e vídeo com pouca visualização pode aparecer em qualidade menor; duas dicas (liga "Enviar na mais alta qualidade"; nunca posta o vídeo
// que passou pelo WhatsApp) e a ponte para o site do Digo Social antes do CTA de seguir.
export const QualidadeNoUpload: React.FC = () => <Destaque c={CONFIG} />;
export const QUALIDADE_NO_UPLOAD_DURACAO = duracao(CONFIG);
