import React from 'react';
import {Composition, Folder} from 'remotion';
import {MinimalSuico} from './estilos/MinimalSuico';
import {TerminalTecnico} from './estilos/TerminalTecnico';
import {VerticalDados} from './estilos/VerticalDados';
import {VerticalLegendas} from './estilos/VerticalLegendas';
import {VerticalPrint} from './estilos/VerticalPrint';
import {REELS_DURACAO, ReelsAvatar} from './videos/reels-avatar/ReelsAvatar';
import {DESTAQUES} from './videos/destaques-instagram';
import {Capa} from './videos/destaques-instagram/Capa';
import {CapaUnica} from './videos/destaques-instagram/CapaUnica';
import {FEED_DURACAO, FeedCompleto} from './videos/destaques-instagram/FeedCompleto';
import {DestaqueLojinha, LOJINHA_DURACAO} from './videos/destaque-lojinha';
import {Sexta22h, SEXTA_DURACAO} from './videos/sexta-22h';
import {PareDeSumir, SUMIR_DURACAO} from './videos/pare-de-sumir';
import {CurtidaNaoCresce, CURTIDA_DURACAO} from './videos/curtida-nao-cresce';
import {TresSegundos, TRES_DURACAO} from './videos/tres-segundos';
import {HashtagNaoFazMilagre, HASHTAG_DURACAO} from './videos/hashtag-nao-faz-milagre';
import {PerfilTresSegundos, PERFIL_DURACAO} from './videos/perfil-tres-segundos';
import {StoryDirectViraPost, STORY_DURACAO} from './videos/story-direct-vira-post';
import {TaticasDaEleicao, TATICAS_DURACAO} from './videos/taticas-da-eleicao';
import {StoriesVende, STORIES_VENDE_DURACAO} from './videos/stories-vende';
import {ReelsDeTeste, TESTE_DURACAO} from './videos/reels-de-teste';
import {ApresentacaoLuisa, LUISA_DURACAO} from './videos/apresentacao-luisa';
import {FazConta, FAZ_CONTA_DURACAO} from './videos/faz-a-conta';
import {CarrosselSegundaChance, CARROSSEL_DURACAO} from './videos/carrossel-segunda-chance';
import {ResponderComentario, RESPONDER_DURACAO} from './videos/responder-comentario';
import {RepostTrocado, REPOST_DURACAO} from './videos/repost-trocado';
import {Shadowban, SHADOWBAN_DURACAO} from './videos/shadowban';
import {MensagemEscondida, MENSAGEM_DURACAO} from './videos/mensagem-escondida';
import {ShadowbanCausas, CAUSAS_DURACAO} from './videos/shadowban-causas';
import {SeguidoresRemovidos, SEGUIDORES_DURACAO} from './videos/seguidores-removidos';
import {ContaPessoal, CONTA_PESSOAL_DURACAO} from './videos/conta-pessoal';
import {ShadowbanNegado, NEGADO_DURACAO} from './videos/shadowban-negado';
import {ReelsAmador, AMADOR_DURACAO} from './videos/reels-amador';
import {FigurinhaReacao, FIGURINHA_DURACAO} from './videos/figurinha-reacao';
import {TextoEscondido, TEXTO_DURACAO} from './videos/texto-escondido';
import {OlhaPraLente, LENTE_DURACAO} from './videos/olha-pra-lente';
import {TresPlanos, PLANOS_DURACAO} from './videos/tres-planos';
import {PrimeiroSegundo, SEGUNDO_DURACAO} from './videos/primeiro-segundo';
import {CameraDeBaixo, BAIXO_DURACAO} from './videos/camera-de-baixo';
import {LegendaEscondida, LEGENDA_DURACAO} from './videos/legenda-escondida';
import {FundoBaguncado, FUNDO_DURACAO} from './videos/fundo-baguncado';
import {FinalArrastado, FINAL_DURACAO} from './videos/final-arrastado';
import {LenteSuja, LENTE_SUJA_DURACAO} from './videos/lente-suja';
import {RoupaListrada, ROUPA_LISTRADA_DURACAO} from './videos/roupa-listrada';
import {MuletaNaFala, MULETA_NA_FALA_DURACAO} from './videos/muleta-na-fala';
import {QualidadeNoUpload, QUALIDADE_NO_UPLOAD_DURACAO} from './videos/qualidade-no-upload';
import {CameraDeTras, CAMERA_DE_TRAS_DURACAO} from './videos/camera-de-tras';
import {ProvaSocial, PROVA_SOCIAL_DURACAO} from './videos/prova-social';
import {PrecoNoDirect, PRECO_NO_DIRECT_DURACAO} from './videos/preco-no-direct';
import {CapaNaGrade, CAPA_NA_GRADE_DURACAO} from './videos/capa-na-grade';
import {BordaPreta, BORDA_PRETA_DURACAO} from './videos/borda-preta';
import {MostraOProcesso, MOSTRA_O_PROCESSO_DURACAO} from './videos/mostra-o-processo';
import {GenteNova, GENTE_NOVA_DURACAO} from './videos/gente-nova';
import {MusicaPorCima, MUSICA_POR_CIMA_DURACAO} from './videos/musica-por-cima';
import {SegundaMensagem, SEGUNDA_MENSAGEM_DURACAO} from './videos/segunda-mensagem';
import {Postura, POSTURA_DURACAO} from './videos/postura';
import {ReelsNoGoogle, REELS_NO_GOOGLE_DURACAO} from './videos/reels-no-google';
import {GraficoDeRetencao, GRAFICO_DE_RETENCAO_DURACAO} from './videos/grafico-de-retencao';
import {RespostasSalvas, RESPOSTAS_SALVAS_DURACAO} from './videos/respostas-salvas';
import {TextoQueSome, TEXTO_QUE_SOME_DURACAO} from './videos/texto-que-some';
import {IscaDeEngajamento, ISCA_DE_ENGAJAMENTO_DURACAO} from './videos/isca-de-engajamento';
import {VideoEmLoop, VIDEO_EM_LOOP_DURACAO} from './videos/video-em-loop';
import {AudioNoDirect, AUDIO_NO_DIRECT_DURACAO} from './videos/audio-no-direct';
import {ZoomDoCelular, ZOOM_DO_CELULAR_DURACAO} from './videos/zoom-do-celular';
import {RecomendarNoFacebook, RECOMENDAR_NO_FACEBOOK_DURACAO} from './videos/recomendar-no-facebook';
import {SerieNoPerfil, SERIE_NO_PERFIL_DURACAO} from './videos/serie-no-perfil';
import {LegendaQueDescreve, LEGENDA_QUE_DESCREVE_DURACAO} from './videos/legenda-que-descreve';
import {ReclamacaoNoComentario, RECLAMACAO_NO_COMENTARIO_DURACAO} from './videos/reclamacao-no-comentario';
import {NarracaoPorCima, NARRACAO_POR_CIMA_DURACAO} from './videos/narracao-por-cima';
import {Favoritos, FAVORITOS_DURACAO} from './videos/favoritos';
import {NaoPerturbe, NAO_PERTURBE_DURACAO} from './videos/nao-perturbe';
import {PedidoDeDesconto, PEDIDO_DE_DESCONTO_DURACAO} from './videos/pedido-de-desconto';
import {ModelosDoReels, MODELOS_DO_REELS_DURACAO} from './videos/modelos-do-reels';
import {LegendaEmBloco, LEGENDA_EM_BLOCO_DURACAO} from './videos/legenda-em-bloco';
import {TravaOFoco, TRAVA_O_FOCO_DURACAO} from './videos/trava-o-foco';
import {Colaboracao, COLABORACAO_DURACAO} from './videos/colaboracao';
import {PraAmanha, PRA_AMANHA_DURACAO} from './videos/pra-amanha';
import {HorarioAtivo, HORARIO_ATIVO_DURACAO} from './videos/horario-ativo';
import {TextoQueNinguemLe, TEXTO_QUE_NINGUEM_LE_DURACAO} from './videos/texto-que-ninguem-le';
import {LuzMisturada, LUZ_MISTURADA_DURACAO} from './videos/luz-misturada';
import {ResumoDoPedido, RESUMO_DO_PEDIDO_DURACAO} from './videos/resumo-do-pedido';
import {ReelsDeTresMinutos, REELS_DE_TRES_MINUTOS_DURACAO} from './videos/reels-de-tres-minutos';
import {BlackFriday, BLACK_FRIDAY_DURACAO} from './videos/black-friday';
import {PrimeiroStory, PRIMEIRO_STORY_DURACAO} from './videos/primeiro-story';
import {LinkDoWhatsapp, LINK_DO_WHATSAPP_DURACAO} from './videos/link-do-whatsapp';
import {PraUmaPessoaSo, PRA_UMA_PESSOA_SO_DURACAO} from './videos/pra-uma-pessoa-so';
import {EnergiaNaCamera, ENERGIA_NA_CAMERA_DURACAO} from './videos/energia-na-camera';
import {AceleraOParado, ACELERA_O_PARADO_DURACAO} from './videos/acelera-o-parado';
import {TextoCobrindo, TEXTO_COBRINDO_DURACAO} from './videos/texto-cobrindo';
import {QuemFaz, QUEM_FAZ_DURACAO} from './videos/quem-faz';
import {ForaDoHorario, FORA_DO_HORARIO_DURACAO} from './videos/fora-do-horario';
import {PrateleiraTorta, PRATELEIRA_TORTA_DURACAO} from './videos/prateleira-torta';
import {NomeQueNinguemBusca, NOME_QUE_NINGUEM_BUSCA_DURACAO} from './videos/nome-que-ninguem-busca';
import {NatalDataLimite, NATAL_DATA_LIMITE_DURACAO} from './videos/natal-data-limite';
import {VinhetaNoComeco, VINHETA_NO_COMECO_DURACAO} from './videos/vinheta-no-comeco';
import {DepoisDaEntrega, DEPOIS_DA_ENTREGA_DURACAO} from './videos/depois-da-entrega';
import {ReflexoNosOculos, REFLEXO_NOS_OCULOS_DURACAO} from './videos/reflexo-nos-oculos';
import {LegendaNaFala, LEGENDA_NA_FALA_DURACAO} from './videos/legenda-na-fala';
import {NaMinhaMaquina, MAQUINA_DURACAO} from './videos/na-minha-maquina';
import {CarrosIngleses90, CarrosIngleses90En, CarrosIngleses90Thumb, CarrosIngleses90ThumbEn, CARROS90_DURACAO, CARROS90_EN_DURACAO, CARROS90_FPS} from './videos/carros-ingleses-90';

const FPS = 30;
const SEIS_SEGUNDOS = 6 * FPS;

export const RemotionRoot: React.FC = () => (
  <>
    {/* Exemplos que rodam sem nenhum vídeo. Servem de referência de estilo, não de padrão fixo. */}
    <Folder name="Estilos">
      <Composition id="MinimalSuico" component={MinimalSuico} width={1920} height={1080} fps={FPS} durationInFrames={SEIS_SEGUNDOS} />
      <Composition id="TerminalTecnico" component={TerminalTecnico} width={1920} height={1080} fps={FPS} durationInFrames={SEIS_SEGUNDOS} />
      <Composition id="VerticalLegendas" component={VerticalLegendas} width={1080} height={1920} fps={FPS} durationInFrames={SEIS_SEGUNDOS} />
      <Composition id="VerticalPrint" component={VerticalPrint} width={1080} height={1920} fps={FPS} durationInFrames={SEIS_SEGUNDOS} />
      <Composition id="VerticalDados" component={VerticalDados} width={1080} height={1920} fps={FPS} durationInFrames={SEIS_SEGUNDOS} />
    </Folder>

    {/* Seus vídeos entram aqui: um <Folder name="001-slug"> por projeto, com o código em src/videos/<slug>/. */}
    <Folder name="001-reels-avatar">
      <Composition id="ReelsAvatar" component={ReelsAvatar} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(REELS_DURACAO * FPS)} />
    </Folder>
    <Folder name="002-destaques-instagram">
      {DESTAQUES.map(({id, Componente, duracao}) => (
        <Composition key={id} id={id} component={Componente} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(duracao * FPS)} />
      ))}
      <Composition id="FeedCompleto" component={FeedCompleto} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(FEED_DURACAO * FPS)} />
      <Composition id="CapaDestaqueUnico" component={CapaUnica} width={1080} height={1920} fps={FPS} durationInFrames={1} defaultProps={{v: 'logo' as 'logo' | 'rosto' | 'icone'}} />
      <Composition id="CapaDestaque" component={Capa} width={1080} height={1920} fps={FPS} durationInFrames={1} defaultProps={{n: 1 as 1 | 2 | 3 | 4}} />
    </Folder>
    <Folder name="003-destaque-lojinha">
      <Composition id="DestaqueLojinha" component={DestaqueLojinha} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LOJINHA_DURACAO * FPS)} />
    </Folder>
    <Folder name="004-sexta-22h">
      <Composition id="Sexta22h" component={Sexta22h} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(SEXTA_DURACAO * FPS)} />
    </Folder>
    <Folder name="005-pare-de-sumir">
      <Composition id="PareDeSumir" component={PareDeSumir} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(SUMIR_DURACAO * FPS)} />
    </Folder>
    <Folder name="006-curtida-nao-cresce">
      <Composition id="CurtidaNaoCresce" component={CurtidaNaoCresce} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(CURTIDA_DURACAO * FPS)} />
    </Folder>
    <Folder name="007-tres-segundos">
      <Composition id="TresSegundos" component={TresSegundos} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(TRES_DURACAO * FPS)} />
    </Folder>
    <Folder name="008-hashtag-nao-faz-milagre">
      <Composition id="HashtagNaoFazMilagre" component={HashtagNaoFazMilagre} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(HASHTAG_DURACAO * FPS)} />
    </Folder>
    <Folder name="009-perfil-tres-segundos">
      <Composition id="PerfilTresSegundos" component={PerfilTresSegundos} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PERFIL_DURACAO * FPS)} />
    </Folder>
    <Folder name="010-story-direct-vira-post">
      <Composition id="StoryDirectViraPost" component={StoryDirectViraPost} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(STORY_DURACAO * FPS)} />
    </Folder>
    <Folder name="011-taticas-da-eleicao">
      <Composition id="TaticasDaEleicao" component={TaticasDaEleicao} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(TATICAS_DURACAO * FPS)} />
    </Folder>
    <Folder name="012-stories-vende">
      <Composition id="StoriesVende" component={StoriesVende} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(STORIES_VENDE_DURACAO * FPS)} />
    </Folder>
    <Folder name="013-reels-de-teste">
      <Composition id="ReelsDeTeste" component={ReelsDeTeste} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(TESTE_DURACAO * FPS)} />
    </Folder>
    <Folder name="015-apresentacao-luisa">
      <Composition id="ApresentacaoLuisa" component={ApresentacaoLuisa} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LUISA_DURACAO * FPS)} />
    </Folder>
    <Folder name="016-faz-a-conta">
      <Composition id="FazConta" component={FazConta} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(FAZ_CONTA_DURACAO * FPS)} />
    </Folder>
    <Folder name="017-carrossel-segunda-chance">
      <Composition id="CarrosselSegundaChance" component={CarrosselSegundaChance} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(CARROSSEL_DURACAO * FPS)} />
    </Folder>
    <Folder name="018-responder-comentario">
      <Composition id="ResponderComentario" component={ResponderComentario} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(RESPONDER_DURACAO * FPS)} />
    </Folder>
    <Folder name="019-repost-trocado">
      <Composition id="RepostTrocado" component={RepostTrocado} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(REPOST_DURACAO * FPS)} />
    </Folder>
    <Folder name="020-shadowban">
      <Composition id="Shadowban" component={Shadowban} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(SHADOWBAN_DURACAO * FPS)} />
    </Folder>
    <Folder name="021-mensagem-escondida">
      <Composition id="MensagemEscondida" component={MensagemEscondida} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(MENSAGEM_DURACAO * FPS)} />
    </Folder>
    <Folder name="022-shadowban-causas">
      <Composition id="ShadowbanCausas" component={ShadowbanCausas} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(CAUSAS_DURACAO * FPS)} />
    </Folder>
    <Folder name="023-seguidores-removidos">
      <Composition id="SeguidoresRemovidos" component={SeguidoresRemovidos} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(SEGUIDORES_DURACAO * FPS)} />
    </Folder>
    <Folder name="024-conta-pessoal-shadowban">
      <Composition id="ContaPessoal" component={ContaPessoal} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(CONTA_PESSOAL_DURACAO * FPS)} />
    </Folder>
    <Folder name="025-shadowban-negado">
      <Composition id="ShadowbanNegado" component={ShadowbanNegado} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(NEGADO_DURACAO * FPS)} />
    </Folder>
    <Folder name="026-reels-amador">
      <Composition id="ReelsAmador" component={ReelsAmador} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(AMADOR_DURACAO * FPS)} />
    </Folder>
    <Folder name="027-figurinha-de-reacao">
      <Composition id="FigurinhaReacao" component={FigurinhaReacao} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(FIGURINHA_DURACAO * FPS)} />
    </Folder>
    <Folder name="028-texto-escondido">
      <Composition id="TextoEscondido" component={TextoEscondido} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(TEXTO_DURACAO * FPS)} />
    </Folder>
    <Folder name="029-olha-pra-lente">
      <Composition id="OlhaPraLente" component={OlhaPraLente} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LENTE_DURACAO * FPS)} />
    </Folder>
    <Folder name="030-tres-planos">
      <Composition id="TresPlanos" component={TresPlanos} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PLANOS_DURACAO * FPS)} />
    </Folder>
    <Folder name="031-primeiro-segundo">
      <Composition id="PrimeiroSegundo" component={PrimeiroSegundo} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(SEGUNDO_DURACAO * FPS)} />
    </Folder>
    <Folder name="032-camera-de-baixo">
      <Composition id="CameraDeBaixo" component={CameraDeBaixo} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(BAIXO_DURACAO * FPS)} />
    </Folder>
    <Folder name="034-na-minha-maquina">
      <Composition id="NaMinhaMaquina" component={NaMinhaMaquina} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(MAQUINA_DURACAO * FPS)} />
    </Folder>
    <Folder name="037-legenda-escondida">
      <Composition id="LegendaEscondida" component={LegendaEscondida} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LEGENDA_DURACAO * FPS)} />
    </Folder>
    <Folder name="039-fundo-baguncado">
      <Composition id="FundoBaguncado" component={FundoBaguncado} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(FUNDO_DURACAO * FPS)} />
    </Folder>
    <Folder name="040-final-arrastado">
      <Composition id="FinalArrastado" component={FinalArrastado} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(FINAL_DURACAO * FPS)} />
    </Folder>
    <Folder name="041-lente-suja">
      <Composition id="LenteSuja" component={LenteSuja} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LENTE_SUJA_DURACAO * FPS)} />
    </Folder>
    <Folder name="042-roupa-listrada">
      <Composition id="RoupaListrada" component={RoupaListrada} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(ROUPA_LISTRADA_DURACAO * FPS)} />
    </Folder>
    <Folder name="043-muleta-na-fala">
      <Composition id="MuletaNaFala" component={MuletaNaFala} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(MULETA_NA_FALA_DURACAO * FPS)} />
    </Folder>
    <Folder name="044-qualidade-no-upload">
      <Composition id="QualidadeNoUpload" component={QualidadeNoUpload} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(QUALIDADE_NO_UPLOAD_DURACAO * FPS)} />
    </Folder>
    <Folder name="045-camera-de-tras">
      <Composition id="CameraDeTras" component={CameraDeTras} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(CAMERA_DE_TRAS_DURACAO * FPS)} />
    </Folder>
    <Folder name="046-prova-social">
      <Composition id="ProvaSocial" component={ProvaSocial} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PROVA_SOCIAL_DURACAO * FPS)} />
    </Folder>
    <Folder name="047-preco-no-direct">
      <Composition id="PrecoNoDirect" component={PrecoNoDirect} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PRECO_NO_DIRECT_DURACAO * FPS)} />
    </Folder>
    <Folder name="048-capa-na-grade">
      <Composition id="CapaNaGrade" component={CapaNaGrade} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(CAPA_NA_GRADE_DURACAO * FPS)} />
    </Folder>
    <Folder name="049-borda-preta">
      <Composition id="BordaPreta" component={BordaPreta} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(BORDA_PRETA_DURACAO * FPS)} />
    </Folder>
    <Folder name="050-mostra-o-processo">
      <Composition id="MostraOProcesso" component={MostraOProcesso} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(MOSTRA_O_PROCESSO_DURACAO * FPS)} />
    </Folder>
    <Folder name="051-gente-nova">
      <Composition id="GenteNova" component={GenteNova} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(GENTE_NOVA_DURACAO * FPS)} />
    </Folder>
    <Folder name="052-musica-por-cima">
      <Composition id="MusicaPorCima" component={MusicaPorCima} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(MUSICA_POR_CIMA_DURACAO * FPS)} />
    </Folder>
    <Folder name="053-segunda-mensagem">
      <Composition id="SegundaMensagem" component={SegundaMensagem} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(SEGUNDA_MENSAGEM_DURACAO * FPS)} />
    </Folder>
    <Folder name="054-postura">
      <Composition id="Postura" component={Postura} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(POSTURA_DURACAO * FPS)} />
    </Folder>
    <Folder name="055-reels-no-google">
      <Composition id="ReelsNoGoogle" component={ReelsNoGoogle} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(REELS_NO_GOOGLE_DURACAO * FPS)} />
    </Folder>
    <Folder name="056-grafico-de-retencao">
      <Composition id="GraficoDeRetencao" component={GraficoDeRetencao} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(GRAFICO_DE_RETENCAO_DURACAO * FPS)} />
    </Folder>
    <Folder name="057-respostas-salvas">
      <Composition id="RespostasSalvas" component={RespostasSalvas} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(RESPOSTAS_SALVAS_DURACAO * FPS)} />
    </Folder>
    <Folder name="058-texto-que-some">
      <Composition id="TextoQueSome" component={TextoQueSome} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(TEXTO_QUE_SOME_DURACAO * FPS)} />
    </Folder>
    <Folder name="060-isca-de-engajamento">
      <Composition id="IscaDeEngajamento" component={IscaDeEngajamento} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(ISCA_DE_ENGAJAMENTO_DURACAO * FPS)} />
    </Folder>
    <Folder name="061-video-em-loop">
      <Composition id="VideoEmLoop" component={VideoEmLoop} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(VIDEO_EM_LOOP_DURACAO * FPS)} />
    </Folder>
    <Folder name="062-audio-no-direct">
      <Composition id="AudioNoDirect" component={AudioNoDirect} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(AUDIO_NO_DIRECT_DURACAO * FPS)} />
    </Folder>
    <Folder name="063-zoom-do-celular">
      <Composition id="ZoomDoCelular" component={ZoomDoCelular} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(ZOOM_DO_CELULAR_DURACAO * FPS)} />
    </Folder>
    <Folder name="064-recomendar-no-facebook">
      <Composition id="RecomendarNoFacebook" component={RecomendarNoFacebook} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(RECOMENDAR_NO_FACEBOOK_DURACAO * FPS)} />
    </Folder>
    <Folder name="065-serie-no-perfil">
      <Composition id="SerieNoPerfil" component={SerieNoPerfil} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(SERIE_NO_PERFIL_DURACAO * FPS)} />
    </Folder>
    <Folder name="066-legenda-que-descreve">
      <Composition id="LegendaQueDescreve" component={LegendaQueDescreve} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LEGENDA_QUE_DESCREVE_DURACAO * FPS)} />
    </Folder>
    <Folder name="067-reclamacao-no-comentario">
      <Composition id="ReclamacaoNoComentario" component={ReclamacaoNoComentario} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(RECLAMACAO_NO_COMENTARIO_DURACAO * FPS)} />
    </Folder>
    <Folder name="068-narracao-por-cima">
      <Composition id="NarracaoPorCima" component={NarracaoPorCima} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(NARRACAO_POR_CIMA_DURACAO * FPS)} />
    </Folder>
    <Folder name="069-favoritos">
      <Composition id="Favoritos" component={Favoritos} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(FAVORITOS_DURACAO * FPS)} />
    </Folder>
    <Folder name="070-nao-perturbe">
      <Composition id="NaoPerturbe" component={NaoPerturbe} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(NAO_PERTURBE_DURACAO * FPS)} />
    </Folder>
    <Folder name="071-pedido-de-desconto">
      <Composition id="PedidoDeDesconto" component={PedidoDeDesconto} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PEDIDO_DE_DESCONTO_DURACAO * FPS)} />
    </Folder>
    <Folder name="072-modelos-do-reels">
      <Composition id="ModelosDoReels" component={ModelosDoReels} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(MODELOS_DO_REELS_DURACAO * FPS)} />
    </Folder>
    <Folder name="073-legenda-em-bloco">
      <Composition id="LegendaEmBloco" component={LegendaEmBloco} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LEGENDA_EM_BLOCO_DURACAO * FPS)} />
    </Folder>
    <Folder name="074-trava-o-foco">
      <Composition id="TravaOFoco" component={TravaOFoco} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(TRAVA_O_FOCO_DURACAO * FPS)} />
    </Folder>
    <Folder name="075-colaboracao">
      <Composition id="Colaboracao" component={Colaboracao} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(COLABORACAO_DURACAO * FPS)} />
    </Folder>
    <Folder name="076-pra-amanha">
      <Composition id="PraAmanha" component={PraAmanha} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PRA_AMANHA_DURACAO * FPS)} />
    </Folder>
    <Folder name="077-horario-ativo">
      <Composition id="HorarioAtivo" component={HorarioAtivo} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(HORARIO_ATIVO_DURACAO * FPS)} />
    </Folder>
    <Folder name="078-texto-que-ninguem-le">
      <Composition id="TextoQueNinguemLe" component={TextoQueNinguemLe} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(TEXTO_QUE_NINGUEM_LE_DURACAO * FPS)} />
    </Folder>
    <Folder name="079-luz-misturada">
      <Composition id="LuzMisturada" component={LuzMisturada} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LUZ_MISTURADA_DURACAO * FPS)} />
    </Folder>
    <Folder name="080-resumo-do-pedido">
      <Composition id="ResumoDoPedido" component={ResumoDoPedido} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(RESUMO_DO_PEDIDO_DURACAO * FPS)} />
    </Folder>
    <Folder name="081-reels-de-tres-minutos">
      <Composition id="ReelsDeTresMinutos" component={ReelsDeTresMinutos} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(REELS_DE_TRES_MINUTOS_DURACAO * FPS)} />
    </Folder>
    <Folder name="082-black-friday">
      <Composition id="BlackFriday" component={BlackFriday} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(BLACK_FRIDAY_DURACAO * FPS)} />
    </Folder>
    <Folder name="083-primeiro-story">
      <Composition id="PrimeiroStory" component={PrimeiroStory} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PRIMEIRO_STORY_DURACAO * FPS)} />
    </Folder>
    <Folder name="084-link-do-whatsapp">
      <Composition id="LinkDoWhatsapp" component={LinkDoWhatsapp} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LINK_DO_WHATSAPP_DURACAO * FPS)} />
    </Folder>
    <Folder name="085-pra-uma-pessoa-so">
      <Composition id="PraUmaPessoaSo" component={PraUmaPessoaSo} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PRA_UMA_PESSOA_SO_DURACAO * FPS)} />
    </Folder>
    <Folder name="086-energia-na-camera">
      <Composition id="EnergiaNaCamera" component={EnergiaNaCamera} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(ENERGIA_NA_CAMERA_DURACAO * FPS)} />
    </Folder>
    <Folder name="087-acelera-o-parado">
      <Composition id="AceleraOParado" component={AceleraOParado} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(ACELERA_O_PARADO_DURACAO * FPS)} />
    </Folder>
    <Folder name="088-texto-cobrindo">
      <Composition id="TextoCobrindo" component={TextoCobrindo} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(TEXTO_COBRINDO_DURACAO * FPS)} />
    </Folder>
    <Folder name="089-quem-faz">
      <Composition id="QuemFaz" component={QuemFaz} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(QUEM_FAZ_DURACAO * FPS)} />
    </Folder>
    <Folder name="090-fora-do-horario">
      <Composition id="ForaDoHorario" component={ForaDoHorario} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(FORA_DO_HORARIO_DURACAO * FPS)} />
    </Folder>
    <Folder name="091-prateleira-torta">
      <Composition id="PrateleiraTorta" component={PrateleiraTorta} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(PRATELEIRA_TORTA_DURACAO * FPS)} />
    </Folder>
    <Folder name="092-nome-que-ninguem-busca">
      <Composition id="NomeQueNinguemBusca" component={NomeQueNinguemBusca} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(NOME_QUE_NINGUEM_BUSCA_DURACAO * FPS)} />
    </Folder>
    <Folder name="093-natal-data-limite">
      <Composition id="NatalDataLimite" component={NatalDataLimite} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(NATAL_DATA_LIMITE_DURACAO * FPS)} />
    </Folder>
    <Folder name="094-vinheta-no-comeco">
      <Composition id="VinhetaNoComeco" component={VinhetaNoComeco} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(VINHETA_NO_COMECO_DURACAO * FPS)} />
    </Folder>
    <Folder name="095-depois-da-entrega">
      <Composition id="DepoisDaEntrega" component={DepoisDaEntrega} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DEPOIS_DA_ENTREGA_DURACAO * FPS)} />
    </Folder>
    <Folder name="096-reflexo-nos-oculos">
      <Composition id="ReflexoNosOculos" component={ReflexoNosOculos} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(REFLEXO_NOS_OCULOS_DURACAO * FPS)} />
    </Folder>
    <Folder name="097-legenda-na-fala">
      <Composition id="LegendaNaFala" component={LegendaNaFala} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(LEGENDA_NA_FALA_DURACAO * FPS)} />
    </Folder>
    <Folder name="059-carros-ingleses-anos-90">
      <Composition id="CarrosIngleses90" component={CarrosIngleses90} width={1920} height={1080} fps={CARROS90_FPS} durationInFrames={Math.ceil(CARROS90_DURACAO * CARROS90_FPS)} />
      <Composition id="CarrosIngleses90En" component={CarrosIngleses90En} width={1920} height={1080} fps={CARROS90_FPS} durationInFrames={Math.ceil(CARROS90_EN_DURACAO * CARROS90_FPS)} />
      <Composition id="CarrosIngleses90Thumb" component={CarrosIngleses90Thumb} width={1280} height={720} fps={30} durationInFrames={1} />
      <Composition id="CarrosIngleses90ThumbEn" component={CarrosIngleses90ThumbEn} width={1280} height={720} fps={30} durationInFrames={1} />
    </Folder>
  </>
);
