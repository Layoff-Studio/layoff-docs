# Documentation plan

The brief and the progress of this site in one file. People and coding assistants both work
from it. The steps are explained in `AGENTS.md`, section 5.

**How to use it:** fill in what you know in part 1 (short notes are fine) and ask your
assistant to continue. It completes the rest from the plugin's source, asks you what it
cannot find, and waits for your OK on part 3 before writing pages.

---

## 1. Brief

| Question | Answer |
| --- | --- |
| Plugin name | Narrative Graph, e os exemplos em Narrative Demo |
| What it does, in one sentence | A graph made for narrative. The game always knows, the player only when you want. (`NarrativeGraph.uplugin`) |
| Who reads this (artists, designers, programmers, all) | Todos: quem monta a história no graph e quem estende em Blueprint ou C++ |
| Where the source is (folder or repository) | `Layoff-Studio/narrative-graph` e `Layoff-Studio/NarrativeDemo`, branch `master`. A versão 1.0.0 foi lida em 2026-12-29 |
| Engine versions and platforms | UE 5.8 e 5.9. Testado no Windows. O plugin também permite Mac e Linux, sem teste |
| Current version | 1.0.0, estável (`NarrativeGraph.uplugin`) |
| Language of the documentation (`en`, `pt-BR`, ...) | `en` por padrão e `pt-BR`, com um seletor de idioma no site |
| One manual, or a hub with several | Hub com dois manuais separados |
| Links (Fab, repository, Discord, support) | Suporte: https://discord.gg/uwDHqK89ew, o do `.uplugin`. Fab: ainda sem link. Os repositórios do plugin e dos exemplos são privados, então nenhuma página aponta para eles |
| Accent color (amber, cobalt, emerald, crimson, custom) | `amber` no Narrative Graph, `cobalt` no Narrative Demo |
| Images, videos and Blueprints available (folder) | Ícones de `Resources/`, e os desenhos dos graphs e Blueprints lidos dos assets. Prints e vídeos: ver a parte 4 |
| Must be covered | Narrative Graph: nodes, assets, exemplos e C++, com bastante imagem. Narrative Demo: cada exemplo, com prints, vídeos e como foi feito |
| Must NOT be published | Roteiro de desenvolvimento, testes internos, regras de código e endereços dos repositórios. O projeto Narrative Demo ainda não pode ser baixado: as páginas dele dizem isso, sem prometer data |

## 2. Facts and open questions

Facts found in the source, each with the file it comes from. Pages may only state what is
listed here or answered below. NG = `narrative-graph`, ND = `NarrativeDemo`.

| Fact | Source |
| --- | --- |
| Versão 1.0.0, sem marca de experimental nem de beta, criado por Layoff Studios | NG `NarrativeGraph.uplugin` |
| UE 5.8 e 5.9. `PlatformAllowList`: Win64, Mac e Linux. Testado no Windows | NG `NarrativeGraph.uplugin` |
| 8 módulos no pacote: Core, Graph, Tasks, Gameplay e Sequencer (Runtime), Nodes (UncookedOnly), Editor e Toolsets (Editor). O de testes fica só no repositório | NG `NarrativeGraph.uplugin`, `Docs/Foundation.md` |
| Depende só do plugin `EngineAssetDefinitions`, da própria engine. `ToolsetRegistry` é opcional | NG `NarrativeGraph.uplugin` |
| `ToolsetRegistry`, Unreal MCP e All Toolsets são experimentais. Os dois últimos vêm desligados na 5.8 e ligados na 5.9. O servidor não inicia sozinho | `.uplugin` deles, na engine instalada |
| 17 nodes (com o de uma Task solta), 27 Tasks, 9 Conditions, 6 triggers e 9 reactions prontos | NG `Source/*/Public/*.h` |
| Narrative Database, Director e referências do level | NG `NarrativeDatabase.h`, `NarrativeDirector.h`, `NarrativeReferencer.h`, `Docs/Database.md`, `Docs/Editor.md` |
| 14 tipos com ícone próprio | NG `Resources/Icons` |
| Configurações do jogo e do editor, com os padrões | NG `NarrativeSettings.h`, `NarrativeEditorSettings.h` |
| Preferências de cada pessoa: fios, formatação e teclas | NG `NarrativeGraphPreferences.h` |
| Um comando de console: `Narrative.Known` | NG `NarrativePlayerSubsystem.cpp` |
| Texto base das páginas, já escrito em português | NG `Docs/*.md`, menos `PLANNING.md` |
| As mensagens de log citadas nos `.md` existem no código | NG `Source/**/*.cpp` |
| As páginas descrevem os exemplos 01 a 08 como eram em 2026-12-23. Desde então os assets mudaram de nome e de pasta, e o projeto ganhou o 09 e o 10, sem página | ND `README.md`, `Content/NarrativeExamples` |
| Os exemplos são feitos em Blueprint e no graph. O projeto não tem C++ de exemplo | ND `Source`, `Content/NarrativeExamples` |
| O plugin não vem no projeto: é clonado em `Plugins/NarrativeGraph`. Os assets usam Git LFS | ND `README.md` |

Questions for the owner of the plugin:

| Question | Answer |
| --- | --- |
| Idioma: `pt-BR` ou `en`? | `en` por padrão, com `pt-BR` no seletor |
| Nome do estúdio: Layoff Studio (site) ou Layoff Studios (código)? | Layoff Studios, como no código |
| Quem captura os prints e vídeos da parte 4? | O assistente, quando a engine estiver livre. A parte 4 diz o que capturar |
| Links para mostrar: Fab, Discord, suporte? | O Discord do `.uplugin`. O do Fab entra quando a página for pública |
| Plataformas testadas? | Windows |
| O Narrative Demo pode ser baixado? | Ainda não. A primeira versão no Fab não tem demo |

## 3. Pages

One row per page. `Template` is a file in `templates/pages/`. `Status` is one of: planned,
writing, review, done.

`FlowGraph` desenha nodes e fios a partir de dados, com cor por tipo de node. Os dados estão em
`src/content/graphs/`. Os 18 graphs dos exemplos foram lidos dos assets do `NarrativeDemo`.

### Narrative Graph (`narrative-graph/`)

| # | File in `src/content/docs/` | Title | Section | What the reader can do afterwards | Template | Blocks | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `narrative-graph/overview.mdx` | O que é o Narrative Graph | getting-started | Dizer se serve ao projeto, e conhecer os termos | overview | FlowGraph, FeatureCard | done |
| 2 | `narrative-graph/installation.mdx` | Instalação | getting-started | Ligar o plugin e os módulos no `Build.cs` | installation | Steps, FileTree, CodeTabs | done |
| 3 | `narrative-graph/first-narrative.mdx` | A primeira narrativa | getting-started | Montar um segredo do começo ao fim, sem código | quickstart | Steps, FlowGraph, VideoShowcase | done |
| 4 | `narrative-graph/editor.mdx` | O editor | features | Usar a janela, a Toolbox, o Format e os atalhos | feature | ImageHotspots, ShortcutBar, VideoShowcase | done |
| 5 | `narrative-graph/beats.mdx` | Narrative Beat | features | Montar um momento da história com Tasks e Conditions | feature | FlowGraph, ScreenshotFrame, ParamTable | done |
| 6 | `narrative-graph/flow-nodes.mdx` | Nodes de fluxo | features | Escolher o node certo para cada caminho | reference | FlowGraph, ParamTable | done |
| 7 | `narrative-graph/tasks.mdx` | Tasks prontas | features | Achar a Task e preencher os campos | reference | ParamTable, ScreenshotFrame | done |
| 8 | `narrative-graph/conditions.mdx` | Conditions prontas | features | Perguntar algo ao mundo, no graph e nos actors | reference | ParamTable, FlowGraph | done |
| 9 | `narrative-graph/facts-decisions-events.mdx` | Facts, Decisions e Events | features | Guardar e ler o que o mundo lembra | feature | CodeTabs, FlowGraph | done |
| 10 | `narrative-graph/variables-and-bindings.mdx` | Variáveis e valores ligados | features | Fazer um campo vir de outro lugar | feature | ScreenshotFrame, ParamTable | done |
| 11 | `narrative-graph/actors.mdx` | Ligar actors | features | Fazer um actor avisar e reagir em dois passos | feature | Steps, ParamTable, VideoShowcase | done |
| 12 | `narrative-graph/roles-and-awareness.mdx` | Roles e Awareness | features | Dizer quem participa e o que o jogador sabe | feature | FlowGraph, ParamTable | done |
| 13 | `narrative-graph/cutscenes.mdx` | Cutscenes | features | Tocar, pular e esperar uma Level Sequence | feature | Steps, ParamTable, VideoShowcase | done |
| 14 | `narrative-graph/multiplayer.mdx` | Multiplayer | features | Escolher quem participa, e o que cada um vê | feature | ParamTable, CodeTabs, Callout | done |
| 15 | `narrative-graph/save-and-players.mdx` | Save, checkpoints e jogadores | features | Salvar, voltar e tratar quem sai | feature | CodeTabs, ParamTable | done |
| 16 | `narrative-graph/blueprint-and-cpp.mdx` | Falar com as narrativas | guides | Começar, avisar e escutar em Blueprint e C++ | feature | CodeTabs, BlueprintNode | done |
| 17 | `narrative-graph/custom-tasks.mdx` | Criar a sua Task | guides | Ter uma Task própria na Toolbox | feature | Steps, CodeTabs, ParamTable | done |
| 18 | `narrative-graph/custom-types.mdx` | Criar Conditions, nodes e outros tipos | guides | Estender qualquer parte do plugin | feature | CodeTabs, ParamTable, ScreenshotFrame | done |
| 19 | `narrative-graph/scripting.mdx` | Montar graphs por script | guides | Gerar narrativas em Python e C++ | feature | CodeTabs, ParamTable | done |
| 20 | `narrative-graph/settings.mdx` | Configurações | reference | Consultar cada opção e o padrão dela | reference | ParamTable | done |
| 21 | `narrative-graph/cpp-reference.mdx` | Referência de C++ | reference | Achar a classe, a função e a meta | reference | FileTree, ParamTable | done |
| 22 | `narrative-graph/debugging.mdx` | Ver rodando e depurar | help | Acompanhar no Play e usar breakpoints | feature | ScreenshotFrame, ShortcutBar | done |
| 23 | `narrative-graph/troubleshooting.mdx` | Problemas e soluções | help | Resolver pela mensagem que apareceu | troubleshooting | Accordion | done |
| 35 | `narrative-graph/database.mdx` | Narrative Database | features | Dizer quando cada narrativa pode começar, e quem começa | feature | Steps, ParamTable, CodeTabs, MediaSlot | done |
| 36 | `narrative-graph/database-window.mdx` | A janela do database | features | Usar a List, o Map e os botões durante o Play | feature | ShortcutBar, MediaSlot | done |
| 37 | `narrative-graph/director.mdx` | Narrative Director | features | Deixar o Director escolher, e trocar uma regra | feature | Steps, ParamTable, CodeTabs, MediaSlot | done |
| 38 | `narrative-graph/references-window.mdx` | Quem usa uma narrativa | features | Achar os actors de uma narrativa, e o que nunca vai funcionar | feature | MediaSlot | done |
| 39 | `narrative-graph/ai-toolset.mdx` | Assistentes de IA | guides | Ligar as ferramentas opcionais e saber o que elas fazem | feature | Steps, CodeTabs | done |

### Narrative Demo (`narrative-demo/`)

O projeto ainda não pode ser baixado. A página 25 diz isso, no lugar dos passos para abrir.

Cada exemplo segue a mesma ordem: o que se joga, o graph, os actors do level, os Blueprints
próprios e o que mudar para experimentar.

| # | File in `src/content/docs/` | Title | Section | What the reader can do afterwards | Template | Blocks | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 24 | `narrative-demo/overview.mdx` | Os exemplos | getting-started | Escolher o exemplo pelo que quer aprender | overview | FeatureCard, MediaGallery | done |
| 25 | `narrative-demo/setup.mdx` | O projeto | getting-started | Saber que ele não está disponível, e o que dá para fazer sem ele | installation | Callout | done |
| 26 | `narrative-demo/vault.mdx` | 01 The Vault | examples | Fazer uma senha em ordem, um sorteio e uma escolha | feature | VideoShowcase, FlowGraph | done |
| 27 | `narrative-demo/lighthouse.mdx` | 02 The Old Lighthouse | examples | Criar Task, Condition e node em Blueprint | feature | VideoShowcase, FlowGraph, BlueprintGraph | done |
| 28 | `narrative-demo/gallery.mdx` | 03 The Gallery | examples | Rodar uma visita guiada e um segredo juntos | feature | VideoShowcase, FlowGraph | done |
| 29 | `narrative-demo/island.mdx` | 04 The Island | examples | Dar a cada jogador a sua parte em multiplayer | feature | VideoShowcase, FlowGraph, BlueprintGraph | done |
| 30 | `narrative-demo/long-night.mdx` | 05 The Long Night | examples | Salvar, tentar de novo e seguir em outro level | feature | VideoShowcase, FlowGraph, BlueprintGraph | done |
| 31 | `narrative-demo/station.mdx` | 06 The Last Station | examples | Montar um coop com votação, vidas e segredos | feature | VideoShowcase, FlowGraph, BlueprintGraph | done |
| 32 | `narrative-demo/harbor.mdx` | 07 The Harbor | examples | Usar todos os tipos de Fact, o Loop e uma widget no node | feature | VideoShowcase, FlowGraph, BlueprintGraph | done |
| 33 | `narrative-demo/observatory.mdx` | 08 The Observatory | examples | Ligar cutscenes à história e pular uma delas | feature | VideoShowcase, FlowGraph, BlueprintGraph | done |
| 34 | `narrative-demo/on-screen-log.mdx` | O log na tela | examples | Mostrar na interface o que o jogador sabe | feature | BlueprintGraph, ScreenshotFrame | done |

- [x] The owner approved this list

## 4. Images still needed

**O lugar de cada captura já está nas páginas, nos dois idiomas.** Salve o arquivo com o nome da
tabela em `public/media/` e ele aparece sozinho. Enquanto não existir, a página não mostra nada
no lugar. Para ver o que ainda falta:

```bash
npm run docs:captures
```

**Antes de começar**

- Projeto `NarrativeDemo` aberto na UE 5.8, tema escuro padrão do editor, idioma do editor em inglês.
- Os nomes abaixo são os do projeto em 2026-12-29. Cada exemplo tem a própria pasta em `Content/NarrativeExamples`, com o level e o que ele usa.
- Prints em PNG, com pelo menos 1920 px de largura. Só a janela ou o painel pedido, sem a área de trabalho.
- Vídeos em MP4 (H.264), 1920x1080, 30 fps, de 5 a 15 segundos, sem áudio. Eles tocam em loop, então termine perto de como começou.
- Graph inteiro: abra o asset, aperte **Format**, depois **Home** para enquadrar tudo, sem nada selecionado.
- Sem nome de usuário, caminho do disco ou notificação aparecendo.

### Narrative Graph: `public/media/narrative-graph/`

| File | Open | What it must show | Ready |
| --- | --- | --- | --- |
| `editor-window.png` | `NarrativeGraph_Lighthouse` | A janela inteira do asset: Toolbox à esquerda, graph no meio, Details à direita com o Beat "Bring the light back" selecionado | |
| `first-narrative.mp4` | Um level novo, montado pela página "Your first narrative" | O jogador passa pelos três Trigger Box e o cubo some no terceiro | |
| `toolbox-drag.mp4` | Um graph com Start e um Beat vazio | Arrastar **Wait For Narrative Event** da Toolbox até o Beat, com a linha azul aparecendo antes de soltar | |
| `format.mp4` | Uma cópia de `NarrativeGraph_LastStation`, com os nodes bagunçados | Um clique em **Format**, e o graph se organizando | |
| `beat-layers.png` | Um Beat com as cinco listas preenchidas | Só o node, em zoom 1:1. Pode ser igual ao desenho da página: Conditions, Enter, Tasks, Background e Complete | |
| `task-details.png` | `NarrativeGraph_Lighthouse`, Task `Wait For Lighthouse.Fuse (3)` | Só o painel Details, com todos os campos visíveis | |
| `value-source-menu.png` | `NarrativeGraph_TheWait`, Task `Wait For Station.Shade` | O Details com o menu do elo aberto ao lado de **Count** | |
| `component-details.png` | `L_Lighthouse`, actor `Fuse 1` | O Details do Narrative Component, com o trigger e a reação abertos | |
| `actor-reaction.mp4` | `L_Station` | Os três breakers ligados e o portão se abrindo | |
| `sequence-task.png` | `NarrativeGraph_Observatory`, Task `Play LS_Opening`, e o Sequencer com `LS_Opening` | O Details da Task ao lado do Sequencer, com a marca `StarsAppear` visível | |
| `new-task-class.png` | `NarrativeTask_ReadLetter`, **Class Defaults** | O painel com Outcomes, Title Format, Icon e Node Widget | |
| `node-widget.png` | `NarrativeGraph_Harbor` | O primeiro node, com a carta desenhada dentro, e um pedaço do fio | |
| `play-debug.png` | `NarrativeGraph_LastStation`, durante o Play | O balão `In progress` em cima de um breaker, com os fios já percorridos acesos | |
| `breakpoint.png` | `NarrativeGraph_Vault`, com **F9** no Beat, durante o Play | O jogo parado, com a seta em cima do node e a borda vermelha | |
| `database-list.png` | `NarrativeDatabase_Crossroads`, na **List** | A janela inteira: os grupos com as narrativas, as colunas até a última do projeto, e os detalhes de **The End** à direita, com as frases visíveis | |
| `database-map.png` | O mesmo, no **Map**, depois de **Arrange** e **Home** | Só o desenho, com as caixas dos grupos, os fios cheios de um capítulo até o próximo e pelo menos um cartão tracejado | |
| `database-connect.mp4` | Uma cópia dele, no **Map**, com duas narrativas soltas | Um fio arrastado do fim de um cartão até o outro, e o segundo mudando de lugar para esperar pelo primeiro | |
| `database-play.png` | O mesmo asset, com `L_Crossroads` em Play, antes do primeiro capítulo | **The End** selecionada: **Why It Is Locked** com as linhas do que falta, **What Happened** com pelo menos três acontecimentos, e a List com **Status**, **Right Now** e **Times** | |
| `director-rules.png` | `NarrativeDirector_Crossroads`, **My Blueprint > Functions > Override** | O menu **Override** aberto, com as regras visíveis | |
| `references-window.png` | `L_Crossroads`, janela **Narrative References**, com **Fire** selecionado | A lista com vários grupos, a primeira linha com a **World Narrative**, e os detalhes do **Fire** com **Set Off By** à vista | |

### Narrative Demo, levels e jogo: `public/media/narrative-demo/`

| File | Open | What it must show | Ready |
| --- | --- | --- | --- |
| `vault-level.png` | `L_Vault` | O level visto da entrada, com a porta e os três símbolos | |
| `vault-play.mp4` | `L_Vault` | O terceiro símbolo aceso e a porta do cofre se movendo | |
| `lighthouse-play.mp4` | `L_Lighthouse` | O jogador chega ao painel, as três luzes acendem e o farol gira | |
| `gallery-play.mp4` | `L_Gallery` | A primeira marca tocada, com o painel mostrando `? ? ?`, e depois a parede saindo do lugar | |
| `island-play.mp4` | `L_Island`, 2 jogadores, Listen Server | As duas janelas lado a lado, com o caminho escondido visível só em uma | |
| `long-night-play.mp4` | `L_LongNight` | A contagem do frio chega a zero, as brasas apagam e o jogador volta a tentar | |
| `cave-level.png` | `L_Cave` | A caverna com os três cristais acesos e a lanterna | |
| `station-play.mp4` | `L_Station` | A espera na plataforma, com as duas sombras vindo do túnel | |
| `harbor-play.mp4` | `L_Harbor` | A segunda e a terceira caixa indo para o navio, e a água subindo | |
| `observatory-level.png` | `L_Observatory` | O salão com o teto aberto e as estrelas | |
| `observatory-play.mp4` | `L_Observatory` | As cinco tábuas da ponte chegando, uma depois da outra | |
| `on-screen-log.png` | `L_LongNight`, no meio da subida | Só o painel "WHAT YOU KNOW", com título, passos, progresso e a contagem do frio | |

### Narrative Demo, graphs no editor: `public/media/narrative-demo/`

O graph inteiro, depois do **Format**. As páginas já têm o desenho de cada um. O print mostra como ele é no editor.

| File | Open | Ready |
| --- | --- | --- |
| `vault-graph.png` | `NarrativeGraph_Vault` | |
| `lighthouse-graph.png` | `NarrativeGraph_Lighthouse` | |
| `gallery-tour-graph.png` | `NarrativeGraph_GalleryTour` | |
| `gallery-secret-graph.png` | `NarrativeGraph_GallerySecret` | |
| `island-ritual-graph.png` | `NarrativeGraph_IslandRitual` | |
| `island-trial-graph.png` | `NarrativeGraph_IslandTrial` | |
| `island-whisper-graph.png` | `NarrativeGraph_IslandWhisper` | |
| `long-night-graph.png` | `NarrativeGraph_LongNight` | |
| `climb-graph.png` | `NarrativeGraph_Climb` | |
| `echoes-graph.png` | `NarrativeGraph_Echoes` | |
| `last-station-graph.png` | `NarrativeGraph_LastStation` | |
| `the-wait-graph.png` | `NarrativeGraph_TheWait` | |
| `old-song-graph.png` | `NarrativeGraph_OldSong` | |
| `keeper-graph.png` | `NarrativeGraph_Keeper` | |
| `whisper-graph.png` | `NarrativeGraph_Whisper` | |
| `dark-room-graph.png` | Este graph saiu do projeto em 2026-12-29. Tirar o lugar da página quando ela for atualizada | |
| `harbor-graph.png` | `NarrativeGraph_Harbor` | |
| `observatory-graph.png` | `NarrativeGraph_Observatory` | |

### To check in the editor

- **Copy for UE.** Os 15 textos de `public/blueprints/` foram gerados a partir dos assets, sem abrir a engine. Eles aparecem certos no site, mas falta colar um deles em um Blueprint e confirmar. Se algum falhar, copie o graph original com **Ctrl+A** e **Ctrl+C** e salve por cima.
- **Exemplos de C++.** Usam as assinaturas dos headers, e não foram compilados.

## 5. Progress

- [x] Mode set to `cleared`
- [ ] Brief complete, open questions answered or marked as unknown (falta: o link do Fab)
- [x] `src/config/site.config.ts` filled in, no TODO left
- [ ] `public/favicon.svg` replaced
- [x] Every page written and marked as done
- [ ] Captures of part 4 in place
- [x] First release in `src/content/changelog/`, nos dois idiomas
- [x] `npm run verify` passes
- [ ] Páginas do Narrative Demo comparadas com o projeto de hoje, antes de ele sair
- [ ] Owner reviewed the site in the browser
