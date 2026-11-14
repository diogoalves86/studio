# 061. Vídeo em loop: plano

- **Gerado pela tarefa agendada** `digo-reels-diario-tarde` em 13/11/2026, ~10h05–10h40 (vídeo 2 do dia). Roteiro em [roteiro.md](roteiro.md).
- **Horário de publicação: 13h00 de 15/11/2026** (era 21h00 de 13/11; a execução de 13/11 parou antes de agendar). Reagendado a pedido do Diogo em 14/11, às 13h, para não ocupar os horários 19h/21h da tarefa agendada de 15/11.
- **Gaveta: G (formato e edição).** Contando o 060 como último vídeo, as três últimas são 057 E, 058 D, 060 B → proibidas E, D, B. Permitidas: A, C, G. Pela regra do vídeo 2 (segunda melhor permitida **ou** uma com pouca amostra), escolhi **G, pouca amostra** (1 vídeo maduro, o 052, nota ~0,8; ele subiu de 192 para 264 no Instagram desde 12/11). A seria a segunda melhor (~1,19, 12 vídeos), mas é a gaveta mais usada do canal (o Diogo pediu menos repetição em 02/11) e os temas de gravação que restam são variações de vídeos já feitos (eco/microfone já estava no 026).
- **Família de gancho: 4 (pergunta que cutuca).** Proibidas: 1 (058) e 5 (060). A 4 tem a melhor nota (2,66, 2 vídeos).

## Leitura de desempenho
Mesma coleta do 060 de hoje (13/11/2026, ~9h37): tabela, medianas e lições em [../060. isca-de-engajamento/plano.md](../060.%20isca-de-engajamento/plano.md#leitura-de-desempenho-13112026-9h37). Resumo: nenhum post novo amadureceu desde 12/11; gavetas E 2,66 (2) · B 2,24 (2) · A ~1,19 (12) · D 1,13 (2) · C 0,83 (2) · G ~0,8 (1) · F 0,71 (2); famílias 4 2,66 · 5 2,19 · 1 1,19.
- **Por que este tema:** G com pouca amostra, para continuar aprendendo (o único G maduro, o 052 música, foi fraco no TikTok e mediano no Instagram). O tema segue a lição dos melhores (algo concreto que a pessoa testa no próximo vídeo) e fica longe do que foi mal (conselho genérico sobre número): duas técnicas de edição que se aplicam na hora. O gancho usa a família de melhor nota.

## Por que não repete
040 (final arrastado: cortar a despedida), 007/031 (primeiros segundos), 056 (retenção), 030 (planos), 052 (música), 058 (texto na tela). Nenhum tratou do fim emendando no começo (loop).

## Gancho
- **Ganchos dos últimos 6:** 055 (5) · 056 (2) · 057 (4) · 058 (1) · 060 "O Instagram mostra menos o post que pede isso aqui." (5).
- **4 opções (famílias permitidas: todas menos 1 e 5):**
  1. (4, pergunta que cutuca) "O seu vídeo acaba e a pessoa vai embora, né?" ← **escolhida**: dor simples, curta (2,7 s), com o "né?" que sobe o tom; molde diferente do "Por que…, né?" do 057.
  2. (6, teste rápido) "Assiste o fim do seu último Reels e me diz se dá vontade de ver de novo." (família 6 com a pior nota)
  3. (7, contraste) "Mesmo vídeo, mesmo bolo. Só mudou a última frase." (família 7 com 0,90)
  4. (3, ordem direta) "Para de terminar o vídeo com tchau." (perto demais do 040)
- **Primeiro quadro (família 4, sem alerta vermelho):** um Reels de bolo com a barra de progresso chegando ao fim ("🔚 ACABOU"); em "embora", o dedo passa o vídeo e "👋 viu 1 vez e foi embora"; em "né", "⏭️ PRÓXIMO". A legenda do post abre com uma variação do gancho, sem repetir o molde das anteriores.

## Grafias fonéticas
"Mosséri" (é aberto); "pra"; "Digo Social ponto com". As citações do exemplo ("esse bolo não murcha", "e é por isso que...") foram para a voz com dois-pontos, sem aspas.

## Produção
- **Voz:** ElevenLabs v4, clone oficial `1c0dd5f2…` (jobs `9449ec28…` gancho e `99f2ec4a…` meio). Gancho 2,93 → **2,71 s** (`--pausa 0.22 --pausa-frase 0.38 --cauda 0.8 --limiar 30 --fade 0.06 --velocidade 1.05`); meio 47,31 → **39,34 s** (`--pausa 0.2 --pausa-frase 0.32`, resto igual, 1,22×). CTA = áudio aprovado do 015.
- **Transcrição:** o Whisper pulou o "Acesse digosocial.com" no fim da voz cortada (de novo); o final foi transcrito à parte e os tempos ajustados pela energia do áudio (Acesse 37,45 · digosocial 38,04 · .com 38,75 s na voz do meio).
- **Clipe A — NÃO ENTROU:** a referência de áudio subiu (mídia `be8d7237…`, 4,00 s), mas a chamada do Seedance 2 Mini voltou com erro de conexão ("connection state couldn't be read") e, desde então (13/11 ~10h05–10h40), **todas as ferramentas da Higgsfield falham** (`balance`, `transactions`, `show_generations`, nos dois conectores). Não sei se o pedido chegou a ser criado: **não reenviei** (regra do conector: não repetir depois de timeout sem saber o resultado). **Solução sem crédito (precedente do 055 e do 057):** gancho 100% em motion com o card de voz da Luísa desde o primeiro quadro; a Luísa aparece falando só no CTA (clipe B do 015 reaproveitado). Sincronia do B: atraso mediano 5 ms, 7% > 45 ms; momentos artificiais (43,31 · 44,53 · 45,96 s) fora da janela em tela cheia (43,56–44,52 s).
- **Cenas** (`src/videos/video-em-loop/`, base no 060): gancho com o Reels chegando ao fim, o dedo passando e "⏭️ PRÓXIMO" → porquê: a barra recomeça ("▶️ 2ª VEZ"), "😶 sem nem perceber", 🔁 + "VÍDEO EM LOOP", linha do tempo COMEÇO … FINAL com a seta voltando do fim ao começo ("🔗 o final emenda no começo") → "O INSTAGRAM OLHA:" "⏱️ TEMPO ASSISTIDO" (barra enchendo), cartão "Adam Mosseri · chefe do Instagram" (sem foto), selo "📰 Fonte: Adam Mosseri, jan/2025 (via Social Media Today) · sinais de ranking" → dica 1: "🔚 TERMINA COM A FRASE / QUE PUXA O COMEÇO", cartões "▶️ COMEÇO DO VÍDEO “Esse bolo não murcha.”" e "🔚 FIM DO VÍDEO “…e é por isso que”", seta do fim ao começo em "recomeça" e a frase inteira em "completa" ("🔁 A FRASE SE COMPLETA") → dica 2: "ÚLTIMA CENA" e "1ª CENA" lado a lado, "📍 mesmo lugar", "📐 mesmo enquadramento", linha de corte ✂️ que some em "some", as duas cenas se juntam em "parece" com "🎞️ PARECE UM VÍDEO SÓ" → ponte "✂️ EDITAR O VÍDEO já dá trabalho / 📲 POSTAR não precisa dar", Digo + "🌐 SITE", Aprovar → Agendado ✓ → "digosocial.com" grande + "🔗 LINK NA BIO" → CTA de seguir. Marcador: "🔚 FRASE QUE PUXA" e "🎞️ CENA IGUAL".
- **Revisão:** prévia em meia resolução + prancha de 32 quadros + quadros-chave. Ajustes: o carimbo "PARECE UM VÍDEO SÓ" caía no "só", já dentro da transição para a ponte, e não aparecia (passou para "parece"); a tesoura do corte cobria o selo "DICA 2" (desceu para o meio da linha). Conferido: as duas chamadas do CTA ("digosocial.com" falado e escrito exatamente assim, ≥ 2 s, + seguir), conteúdo nunca antes da palavra, textos sem corte.
- **Créditos Higgsfield:** estimado 7,68 (voz 0,46 + 3,22, clipe 4). **Real conferido até a queda: vozes 0,46 + 3,22 = 3,68** (pré-cálculo; o débito não pôde ser conferido em `transactions` porque o conector caiu logo depois). O clipe pode ter sido cobrado (4) ou não: **conferir em `transactions`** quando a Higgsfield voltar; se foi gerado, ele existe no histórico e não foi usado. Dia: 7,91 (060) + 3,68 a 7,68 = **11,59 a 15,59**, dentro de 18. Saldo antes do vídeo 2: 985,99.
- **Áudio final:** −13,9 LUFS integrado, pico −2,1 dBTP, LRA 1,4 LU (bruto −15,5; ganho +1,6 dB e limitador 0,78). 1080×1920, 30 fps, h264 + AAC estéreo, **47,6 s** (narração 46,23 + 1,4).
- **Arquivos:** `edicoes/061. video-em-loop/video-em-loop_final.mp4` e `edicoes/061. video-em-loop/legenda.md`.

## Publicação (Digo Social MCP)
- A execução de 13/11 renderizou o vídeo, mas parou antes de agendar (não publicado em 13/11).
- Agendado em 14/11/2026 ~11h35, a pedido do Diogo, para **15/11/2026 às 13h00** (16:00 UTC). Instagram @digo.social (`instagram_reel`) postId `a388e822-44ba-4143-b439-b4dadfba838c`; TikTok @digo.social (`tiktok_video`) postId `6b616056-4c05-478e-8745-8b21c27670b5`. Status `agendado` nos dois (`ver_post`).
- Mídia `contas/be043d48…/uploads/2026/11/14/9efd89a8-3b84-47b9-bb1a-46656012283f.mp4`.
