# 094. Vinheta no começo: plano

- **Gerado pela tarefa agendada** `digo-reels-diario-tarde` em 25/11/2026, ~10h05–10h40 (vídeo 2 do dia). Roteiro em [roteiro.md](roteiro.md).
- **Horário de publicação: 19h00** (25/11/2026).
- **Gaveta: G (formato e edição).**
- **Família de gancho: 2 (culpa no lugar errado).**
- **Saldo Higgsfield antes deste vídeo: 741,43** (depois do 093). Gasto do dia antes deste vídeo: 7,22.

## Leitura de desempenho
Mesma coleta do 093 de hoje (25/11/2026, 9h37): tabela, medianas e lições em [../093. natal-data-limite/plano.md](../093.%20natal-data-limite/plano.md#leitura-de-desempenho-25112026-9h37). Resumo: gavetas **G 2,01 (4)** · A 1,67 · D 1,66 · E 1,62 · B 1,00 · C 0,87 · F 0,76 (1); famílias **2 2,23** · 4 1,59 · 7 1,42 · 1 1,03.
- **Por que G às 19h:** é a melhor gaveta permitida (últimos 3: 091 A, 092 D, 093 C). G estoura no Instagram (2,87; 083 primeiro Story 6,38 e 087 acelera 4,99), mas é a mais fraca no TikTok (0,56): fica registrado para o Diogo ver se vale insistir em G no TikTok.
- **Por que este tema:** os G que renderam (083, 087) mostram um **erro de edição visível no primeiro segundo** e o conserto na tela; a vinheta com a logo é o equivalente para quem edita o próprio Reels de loja, e o conserto é tirar uma coisa (rápido de aplicar).
- **Família 2** (2,23, a melhor; 2 amostras): proibidas 4 (092) e 7 (093); a 2 foi a do 091, fora dos 2 últimos.

## Gancho
- **Ganchos dos últimos 6:** 088 (1) · 089 (4) · 090 (7) · 091 (2) · 092 (4) · 093 (7). Proibidas: 4 e 7.
- **4 opções (famílias permitidas: 1, 2, 3, 5, 6, 8):**
  1. (2, culpa) "Seu vídeo perde gente no primeiro segundo, e a culpa não é do assunto. É a vinheta com a sua logo." ← **escolhida**: a pessoa acha que o problema é o tema; a virada aponta uma coisa que ela mesma colocou.
  2. (3, ordem) "Tira a vinheta com a sua logo do começo do Reels."
  3. (6, teste) "Assiste o primeiro segundo do seu último Reels. Aparece o quê?"
  4. (8, número) "Três segundos de logo girando custam o seu vídeo inteiro."
- **Primeiro quadro (família 2, sem alerta vermelho):** um Reels da doces.da.ana abrindo com a vinheta (logo girando, "DOCES DA ANA", 🎵✨🎵); em «gente», o feed sobe para o próximo Reels e entra o carimbo "👋 PASSOU"; em «primeiro», "⏱️ NO 1º SEGUNDO". Em «culpa», "🤔 NÃO É O ASSUNTO", em «assunto», "🎂 O BOLO TÁ ÓTIMO ✓", e em «vinheta», a vinheta volta com o carimbo "🎬 É A VINHETA". Card de voz da Luísa no topo durante todo o gancho.

## Grafias fonéticas
Nenhuma especial ("Reels" e "logo" saíram certos). Transcrição corrigida só para exibição: "segundo." → "segundo,", "E a culpa" → "e a culpa", "dica." → "dica:", "Segunda." → "Segunda:", "digosocial .com" → "digosocial.com". O Whisper ouviu "rolando feed" (a voz diz "rolando o feed").

## Produção
- **Voz:** ElevenLabs v4, clone oficial `1c0dd5f2…` (jobs `244eb0a6…` gancho e `aecac845…` meio). Gancho 6,84 → **6,67 s** (corte da seção 0, 1,1×); meio 37,80 → **32,12 s** (`--pausa 0.2 --pausa-frase 0.38 --velocidade 1.2 --cauda 0.8 --limiar 30 --fade 0.06`). Endereço transcrito inteiro. CTA = áudio aprovado do 015. Não comparei F0 com o 015 nesta execução.
- **Clipe A — saiu inútil:** Seedance 2 Mini 4 s (job `d982924b…`, referência `4ab3907a…` com "E a culpa não é do assunto. É a vinheta com a sua logo."). O clipe falou outra coisa ("É uma ótima, não é um assunto. É um elemento que consolida o logo") e o `sincronizar_avatar.py` não conseguiu alinhar (erro de pontos vazios). Regravar levaria o vídeo a 10,99 créditos (teto 9): **não regravei**. **Solução sem crédito (precedente do 055/057):** gancho inteiro em motion com o **card de voz da Luísa** (foto oficial, nome e barras de voz) no topo; o fundo desfocado e o trecho "a" usam o clipe B do CTA. A Luísa aparece em tela cheia só no CTA (clipe B reaproveitado, atraso mediano 5 ms, 7% > 45 ms).
- **Cenas** (`src/videos/vinheta-no-comeco/`, base no 093): Reels recriado da doces.da.ana (ícones, @ com "Seguir" e legenda); vinheta com logo girando; feed rolando (🍕🐶💄⚽…) com "📱 ROLANDO O FEED" e "⚡ DECIDE RÁPIDO"; a vinheta de novo com "❓ NÃO DIZ NADA", "👤 PRA QUEM NÃO TE CONHECE", "📢 PARECE ANÚNCIO" e o Reels subindo em «passa»; Dica 1: "⭐ O MELHOR PRIMEIRO", o bolo, a faca em «cortado» e a calda em «escorrendo», linha do tempo "🎬 VINHETA | 🎂 O BOLO (COMEÇA AQUI)" com a vinheta encolhendo até sumir e "✂️ VINHETA FORA"; Dica 2: logo pequena acendendo no canto ("↗ PEQUENA, NO CANTO"), "🏁 OU SÓ NO FINAL", o @ "doces.da.ana" marcado em ciano e "✓ SEU NOME JÁ TÁ AQUI"; ponte "✂️ CORTAR VÍDEO já dá trabalho / 📲 POSTAR não precisa dar", Digo + "🌐 SITE", sugestão "Reels do bolo começando pelo corte, sem vinheta. Sexta, 19h.", Aprovar → Agendado ✓, "digosocial.com" grande + "🔗 LINK NA BIO"; CTA de seguir. Marcador: "⭐ O MELHOR PRIMEIRO" e "🧁 LOGO PEQUENA".
- **Revisão:** duas prévias em meia resolução (pranchas de 12, 12 e 12 quadros). Corrigido: a linha do tempo da dica 1 cobria o pé do Reels (Reels encurtado para 760 px, linha em y 1320); "↗ PEQUENA, NO CANTO" saía pela direita e cobria o "DICA 2" (foi para baixo do Reels); ~2 s só com uma pílula no gancho (entrou "🎂 O BOLO TÁ ÓTIMO ✓" em «assunto»). Conferido: as duas chamadas do CTA, "digosocial.com" escrito exatamente assim, conteúdo nunca antes da palavra.
- **Créditos Higgsfield:** estimado 6,99 (voz 0,46 + 2,53, clipe 4). **Real: 6,99** (25/11 12:56–12:58 UTC, `transactions`); o clipe foi cobrado mesmo sem uso (saiu "completo", sem estorno). Teto do vídeo 9 ✓. Dia: 7,22 + 6,99 = 14,21 de 27 ✓. Saldo: 741,43 → **734,44**.
- **Áudio final:** −13,6 LUFS integrado, pico −2,1 dBTP, LRA 1,7 LU (bruto −15,3; ganho +1,8 dB e limitador 0,78). 1080×1920, 30 fps, h264 + AAC estéreo, **44,37 s** (narração 42,95 + 1,4).
- **Arquivos:** `edicoes/094. vinheta-no-comeco/vinheta-no-comeco_final.mp4` e `edicoes/094. vinheta-no-comeco/legenda.md`.

## Publicação (Digo Social MCP)
- Agendado em 25/11/2026 ~10h12 para **25/11/2026 às 19h00** (22:00 UTC). `listar_posts` antes: só o 093 às 13h; nada às 19h.
- Instagram @digo.social (`instagram_reel`) postId `29dc5621-cdc1-46dc-9f2c-5444afb7ac9c`; TikTok @digo.social (`tiktok_video`) postId `2fd43302-4de2-4c80-a6ed-b1ea8ed54df2`. Status `agendado` nos dois (`listar_posts`).
- Mídia `contas/be043d48…/uploads/2026/11/25/c6ac23f0-a0f4-43a9-997c-b67917ee430c.mp4`. O Digo acrescentou o `cta` automático no fim da legenda.
