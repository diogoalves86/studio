# 056. Gráfico de retenção: plano

- **Gerado pela tarefa agendada** `digo-reels-diario-tarde` em 07/11/2026, ~10h05–10h20 (vídeo 2 do dia). Roteiro em [roteiro.md](roteiro.md).
- **Horário de publicação: 21h00**
- **Gaveta: F (números que importam).** Últimas três (contando o 055): 053 E, 054 A, 055 B. Permitidas: C, D, F, G. Pela regra do vídeo 2: a segunda melhor permitida seria D (1,06, 2 vídeos, praticamente na mediana) **ou** uma gaveta com pouca amostra; F e G não têm vídeo maduro. Escolhi **F** para seguir aprendendo, e porque o tema conversa com o que funcionou no 049/055: algo que o próprio Instagram mostra e a pessoa confere no perfil dela.
- **Família de gancho: 2 (culpa no lugar errado).** Proibidas: 5 (055) e 7 (054); a 4 tem a melhor nota mas foi usada no 053 e o vídeo 1 já ficou com a 5; a 3 tem a pior nota. A 2 (0,92) ficou à frente da 6, porque a 6 foi o gancho do 051, também de gaveta F.
- **Saldo Higgsfield no início deste vídeo:** 12,25 (dia: 7,68 gastos no 055).

## Leitura de desempenho
Mesma coleta do 055 (07/11/2026, ~9h37): tabela completa, medianas e lições em [../055. reels-no-google/plano.md](../055.%20reels-no-google/plano.md#leitura-de-desempenho). Resumo: maduros 031–050, medianas IG 301 / TT 163 visualizações; gavetas E 3,06 (1) · B 2,85 (1) · A 1,14 (11) · D 1,06 (2) · C 0,75 (2) · F e G sem amostra. O que rende nas duas redes: problema concreto que a pessoa verifica na hora, de preferência confirmado pelo próprio Instagram (049) ou dor de venda direta (047).
- **Por que este tema:** F não tem vídeo maduro (o 051, "gente nova", também era um número dos insights e tem 23 h). O gráfico de retenção é concreto como o 049: a pessoa abre o próprio Reels e vê a queda. Diferença por rede a acompanhar: no TikTok, o 051 (82 visualizações) está abaixo do Instagram (126) mesmo descontando a escala.

## Por que não repete
- 051 (gente nova) usou a divisão seguidores × não seguidores nas Visualizações; 007 e 031 falaram dos primeiros segundos; 040 do final arrastado; 043 das muletas; 052 da música. Nenhum mostrou o **gráfico de retenção** nem ensinou a achar o segundo exato em que as pessoas saem (busca por "retenção", "gráfico" nos roteiros: só o 007, que falava do algoritmo, sem o gráfico).
- **Fonte:** Social Media Today (ago/2025), Sociality e Metricool: gráfico de retenção nos insights do Reels desde agosto de 2025. Selo na tela durante o porquê. Ficou de fora a "taxa de pulo", porque as fontes divergem sobre ela estar no app.

## Gancho
- **Ganchos dos últimos 6:** 050 (1) · 051 (6) · 052 (2) · 053 (4) · 054 (7) · 055 "Quase ninguém sabe, mas o seu Reels pode aparecer no Google." (5).
- **4 opções:**
  1. (2, culpa no lugar errado) "Seu vídeo não é chato inteiro. Tem um pedaço só que faz a pessoa sair." ← **escolhida**: tira a culpa do vídeo todo e cria curiosidade pelo "pedaço".
  2. (8, número) "Doze segundos: foi aí que a maioria saiu do seu último vídeo." (número inventado)
  3. (6, teste rápido) "Abre o seu último Reels e faz esse teste agora." (molde do 051)
  4. (1, erro com perda) "Esse erro faz quem assiste sair no meio, e você nem sabe onde." (molde "Esse erro" evitado)
- **Primeiro quadro (família 2, sem alerta vermelho):** "▶️ SEU VÍDEO" e uma linha do tempo verde; carimbo "😴 CHATO?" em "chato" e "✕ NÃO INTEIRO" em "inteiro"; a Luísa entra em tela cheia em "Tem", com punch-in em "pedaço" e o rótulo "✂️ É SÓ UM PEDAÇO". A legenda do post abre com o mesmo gancho.

## Produção
- **Grafias da voz:** português normal; ano por extenso, "tá assistindo", "pra você", endereço falado "Digo Social ponto com". Transcrição do meio com o endereço inteiro ("Acesse" 33,12 s, "digosocial" 33,68 s, ".com" 34,38 s).
- **Voz:** ElevenLabs v4, clone oficial `1c0dd5f2…` (jobs `f7ebfb77…` gancho e `c63adef4…` meio). Gancho 4,91 → **3,81 s** (corte um pouco mais justo que o padrão, `--pausa 0.2 --pausa-frase 0.3 --velocidade 1.22`, para caber no clipe de 4 s sem pagar o de 5); meio 41,64 → 35,04 s (cortes do 051/054). CTA = áudio aprovado do 015.
- **Clipe A:** Seedance 2 Mini, 4 s, 720p, 9:16, imagem oficial + referência de 4,00 s (0,15 s + gancho), mídia `a3af18bc…`, job `ff7e12f9…`. **Prompt com a frase escrita** (lição do 055): o clipe falou o gancho inteiro (o Whisper transcreveu o áudio do próprio clipe palavra por palavra). Sincronia: atraso mediano 5 ms, 7% das janelas > 45 ms, velocidade 0,72–1,53×, **nenhum momento artificial**. Boca conferida quadro a quadro (1,6–3,85 s, 15 fps): lábios abrindo em "Tem um pedaço", arredondados em "só", fechando no "p" de "pessoa", sorriso no "sair". Clipe B (CTA) reaproveitado.
- **Cenas** (`src/videos/grafico-de-retencao/`, base no 055): abertura com linha do tempo e "CHATO?" → Luísa (punch-in em "pedaço") → "📅 DESDE AGOSTO DE 2025", gráfico de retenção se desenhando de "quanta" a "vídeo", carimbo "RETENÇÃO", "👥 quem ainda assiste, segundo a segundo", selo de fonte → dica 1: Reels com o botão "📊 Ver insights" tocado, gráfico com a queda no 0:12, círculo vermelho e carimbo "📉 DESPENCOU", "🚪 SAÍRAM AQUI · 0:12" → dica 2: "⏪ VOLTA NO 0:12", cursor na linha do tempo, o pedaço fica vermelho, "⏸️ uma pausa", "🗣️ explicação comprida", "🖼️ tela parada", o pedaço some e "✂️ CORTA ISSO" → ponte "📊 OLHAR NÚMERO já dá trabalho / 📲 POSTAR não precisa dar", Digo + "🌐 SITE", sugestão, post pronto, Aprovar → Agendado ✓ → "digosocial.com" grande + "🔗 LINK NA BIO" → CTA de seguir. Marcador: "📉 ACHA A QUEDA" e "✂️ CORTA O PEDAÇO".
- **Revisão:** prévia em meia resolução + prancha de 24 quadros + mosaico da boca. Ajuste: o carimbo "RETENÇÃO" repetia o título do cartão do gráfico no porquê; o título saiu nessa cena. Conferido: as duas chamadas do CTA ("digosocial.com" falado e escrito + seguir), conteúdo nunca antes da palavra, rosto livre (legenda abaixo do queixo), textos sem corte.
- **Créditos Higgsfield:** estimado 7,45 (voz 0,46 + 2,99, clipe 4). **Real: 7,45** (transações 07/11/2026 12:56–12:58 UTC). **Dia: 15,13** (055 7,68 + 056 7,45), dentro de 18. Saldo final **4,80**.
- **Áudio final:** −13,9 LUFS integrado, pico −2,1 dBTP, LRA 1,7 LU (bruto −15,4; ganho +1,6 dB e limitador 0,78). 1080×1920, 30 fps, h264 + AAC estéreo, **44,4 s** (narração 43,0 + 1,4).
- **Arquivos:** `edicoes/056. grafico-de-retencao/grafico-de-retencao_final.mp4` e `edicoes/056. grafico-de-retencao/legenda.md`.
- **Publicação (Digo Social MCP):** agendado para **07/11/2026 às 21h00** (00:00 UTC de 08/11). Instagram (`instagram_reel`) postId `bc256efc-21b4-4057-95d6-fd5a4b90f0e7`; TikTok (`tiktok_video`) postId `fe6b7d3e-a820-4aca-b2f2-78e31529da14`. Status `agendado` nos dois (`ver_post`). Mídia `contas/be043d48…/uploads/2026/11/07/ebc6ec7e….mp4`. O Digo acrescentou "Comente qual ponto faz mais sentido para a sua rotina." no fim da legenda.
