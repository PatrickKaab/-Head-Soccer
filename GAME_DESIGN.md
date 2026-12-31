# Documento de design — Head Soccer 0.2

## 1. Visão do jogo
Head Soccer é um jogo de futebol arcade 2D para Android, executado no navegador, com identidade visual e implementação próprias. A experiência é centrada em partidas rápidas, personagens de cabeça grande, física exagerada e poderes especiais cinematográficos.

**Requisito estrutural:** o jogo deve ser projetado primeiro para orientação horizontal (landscape). Arena, HUD, menus, seleção, botões touch e transições devem ser pensados para essa orientação desde o início, sem adaptar uma interface vertical posteriormente.

## 2. Direção visual
- Estilo: cartoon 2D.
- Proporções: cabeça grande e corpo pequeno.
- Personagens expressivos, animações fluidas, cores vibrantes e efeitos visuais divertidos.
- Arenas: mistura de estádios cartunescos com identidade cultural e visual inspirada nos países representados.
- A inspiração cultural deve ser tratada com cuidado, evitando caricaturas ofensivas ou estereótipos simplistas.
- Criar arte, nomes, personagens, efeitos e identidade originais; usar jogos existentes apenas como referência de gênero e mecânicas gerais.

## 3. Elenco e progressão
- Elenco inicial planejado: 16 personagens, cada um representando um país.
- Cada personagem terá um poder especial exclusivo.
- Todos os personagens terão os mesmos atributos-base e equilíbrio competitivo. Não haverá vantagem estatística por personagem; a diferenciação será visual e pelo especial.
- Personagens serão desbloqueados progressivamente usando moedas obtidas nas partidas.
- A seleção será feita em um mapa-múndi interativo, permitindo identificar personagens disponíveis e bloqueados.
- A lista definitiva dos 16 países, os nomes e o desenho de cada personagem ainda precisam ser definidos.

## 4. Poderes especiais
- A direção desejada é próxima à experiência arcade do Head Soccer original: especiais marcantes, exagerados e integrados ao ritmo da partida.
- Cada personagem terá um especial próprio.
- O método de ativação e uso deve seguir como referência o sistema do Head Soccer original, mas a implementação, os efeitos, personagens e conteúdo devem ser originais.
- Não inventar um sistema alternativo de barra de energia, recarga ou número fixo de usos sem uma decisão posterior.
- Detalhes exatos de ativação, regras, animações, colisões, defesa e equilíbrio devem ser especificados antes de implementar os especiais.

## 5. Partidas e regras
- Duração normal: 3 minutos.
- Se houver empate ao fim do tempo: prorrogação de 1 minuto.
- Se o empate persistir: disputa de pênaltis.
- Controles: botões virtuais na tela, posicionados para uso confortável em celular na horizontal.
- Ações já previstas no protótipo: movimentar, pular e chutar. O controle do especial deve ser integrado à disposição dos botões sem prejudicar a leitura ou o espaço de jogo.
- Detalhes como regras dos pênaltis, faltas, reinício após gol e comportamento exato da prorrogação permanecem a especificar.

## 6. Modos de jogo escolhidos
1. **Partida rápida:** jogos avulsos.
2. **Torneio:** disputar uma competição até conquistar o título.
3. **Modo campeonato:** avançar por uma temporada.

A estrutura de chaves, quantidade de partidas, calendário, premiações e condições de progressão ainda precisa ser definida.

## 7. Economia
- Moedas são obtidas jogando partidas.
- Moedas são usadas para desbloquear personagens.
- Valores, recompensas por vitória/derrota, bônus e preços ainda não foram definidos. A economia deve ser equilibrada para permitir progressão sem exigir repetição excessiva.

## 8. Plataforma e implementação
- Alvo principal: Android em navegador mobile.
- Tecnologias atuais: HTML, CSS e JavaScript.
- O repositório GitHub é a fonte principal do projeto.
- Evitar dependências externas desnecessárias.
- Preservar e evoluir o protótipo existente, sem recomeçar do zero nem remover recursos que já funcionam.
- O protótipo atual tem arena em canvas, jogador controlável, adversário simples, bola com gravidade/colisão básica, gols, placar, cronômetro e controles touch/teclado. A documentação do estado atual ainda não confirma que os novos sistemas deste documento estejam implementados.

## 9. Princípios de desenvolvimento
- Não iniciar a implementação integral de todos os sistemas de uma só vez.
- Primeiro revisar a base atual e propor uma sequência incremental.
- Cada etapa deve ter escopo limitado e critérios de aceitação verificáveis.
- Priorizar jogabilidade e legibilidade em tela pequena na horizontal.
- Não sacrificar a estabilidade do protótipo por mudanças visuais.
- Manter documentação de estado e alterações atualizada.
- Testes práticos em Android serão feitos pelo usuário; não gastar tempo ou recursos com simulações extensas sem necessidade.

## 10. Decisões ainda em aberto
- Lista dos 16 países e identidade de cada personagem.
- Especificação concreta dos 16 poderes e suas regras.
- Layout definitivo dos botões e HUD em landscape.
- Detalhes de torneio e campeonato.
- Valores de moedas, recompensas e preços de desbloqueio.
- Regras complementares de partida e pênaltis.
- Menus, áudio, efeitos sonoros e opções de acessibilidade.
- Escopo e ordem das próximas etapas de implementação.
