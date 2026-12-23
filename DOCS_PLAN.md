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
| Where the source is (folder or repository) | `Layoff-Studio/narrative-graph` e `Layoff-Studio/NarrativeDemo`, branch `master` |
| Engine versions and platforms | UE 5.8. Plataformas: a confirmar |
| Current version | 0.1, experimental |
| Language of the documentation (`en`, `pt-BR`, ...) | Proposta: `pt-BR` |
| One manual, or a hub with several | Hub com dois manuais separados |
| Links (Fab, repository, Discord, support) | A confirmar |
| Accent color (amber, cobalt, emerald, crimson, custom) | Proposta: `amber` no Narrative Graph, `cobalt` no Narrative Demo |
| Images, videos and Blueprints available (folder) | Só os ícones de `Resources/`. Prints e vídeos ainda não existem, ver a parte 4 |
| Must be covered | Narrative Graph: nodes, assets, exemplos e C++, com bastante imagem. Narrative Demo: cada exemplo, com prints, vídeos e como foi feito |
| Must NOT be published | Proposta: roteiro de desenvolvimento, testes internos e regras de código do repositório |

## 2. Facts and open questions

Facts found in the source, each with the file it comes from. Pages may only state what is
listed here or answered below. NG = `narrative-graph`, ND = `NarrativeDemo`.

| Fact | Source |
| --- | --- |
| Versão 0.1, experimental, criado por Layoff Studios | NG `NarrativeGraph.uplugin` |
| 8 módulos: Core, Graph, Tasks, Gameplay e Sequencer (Runtime), Nodes (UncookedOnly), Editor e Tests (Editor) | NG `NarrativeGraph.uplugin` |
| Depende só do plugin `EngineAssetDefinitions`, da própria engine | NG `NarrativeGraph.uplugin` |
| 16 nodes, 22 Tasks, 8 Conditions, 6 triggers e 8 reactions prontos | NG `Source/*/Public/*.h` |
| 12 tipos com ícone próprio | NG `Resources/Icons` |
| Configurações do jogo e do editor, com os padrões | NG `NarrativeSettings.h`, `NarrativeEditorSettings.h` |
| Preferências de cada pessoa: fios, formatação e teclas | NG `NarrativeGraphPreferences.h` |
| Um comando de console: `Narrative.Known` | NG `NarrativePlayerSubsystem.cpp` |
| Texto base das páginas, já escrito em português | NG `Docs/*.md`, menos `PLANNING.md` |
| As mensagens de log citadas nos `.md` existem no código | NG `Source/**/*.cpp` |
| `Multiplayer.md` ainda diz `Shared Tags` e `Client Events`. Os nomes atuais são `Shared Narrative Tags` e `Client Narrative Events` | NG `NarrativeSettings.h` |
| 8 exemplos numerados, em 9 levels, e 18 Narrative Graphs | ND `Content/Maps`, `Content/NarrativeExamples` |
| Os exemplos são feitos em Blueprint e no graph. O projeto não tem C++ de exemplo | ND `Source`, `Content/NarrativeExamples` |
| O plugin não vem no projeto: é clonado em `Plugins/NarrativeGraph`. Os assets usam Git LFS | ND `README.md` |

Questions for the owner of the plugin:

| Question | Answer |
| --- | --- |
| Idioma: `pt-BR` ou `en`? | |
| Nome do estúdio: Layoff Studio (site) ou Layoff Studios (código)? | |
| Quem captura os prints e vídeos da parte 4? | |
| Links para mostrar: Fab, Discord, suporte? | |
| Plataformas testadas? | |

## 3. Pages

One row per page. `Template` is a file in `templates/pages/`. `Status` is one of: planned,
writing, review, done.

`FlowGraph` é um bloco novo, genérico, que desenha nodes e fios a partir de dados, com cor por
tipo de node. O `BlueprintGraph` do kit lê o texto copiado de um Blueprint, não um graph próprio.

### Narrative Graph (`narrative-graph/`)

| # | File in `src/content/docs/` | Title | Section | What the reader can do afterwards | Template | Blocks | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `narrative-graph/overview.mdx` | O que é o Narrative Graph | getting-started | Dizer se serve ao projeto, e conhecer os termos | overview | FlowGraph, FeatureCard | planned |
| 2 | `narrative-graph/installation.mdx` | Instalação | getting-started | Ligar o plugin e os módulos no `Build.cs` | installation | Steps, FileTree, CodeTabs | planned |
| 3 | `narrative-graph/first-narrative.mdx` | A primeira narrativa | getting-started | Montar um segredo do começo ao fim, sem código | quickstart | Steps, FlowGraph, VideoShowcase | planned |
| 4 | `narrative-graph/editor.mdx` | O editor | features | Usar a janela, a Toolbox, o Format e os atalhos | feature | ImageHotspots, ShortcutBar, VideoShowcase | planned |
| 5 | `narrative-graph/beats.mdx` | Narrative Beat | features | Montar um momento da história com Tasks e Conditions | feature | FlowGraph, ScreenshotFrame, ParamTable | planned |
| 6 | `narrative-graph/flow-nodes.mdx` | Nodes de fluxo | features | Escolher o node certo para cada caminho | reference | FlowGraph, ParamTable | planned |
| 7 | `narrative-graph/tasks.mdx` | Tasks prontas | features | Achar a Task e preencher os campos | reference | ParamTable, ScreenshotFrame | planned |
| 8 | `narrative-graph/conditions.mdx` | Conditions prontas | features | Perguntar algo ao mundo, no graph e nos actors | reference | ParamTable, FlowGraph | planned |
| 9 | `narrative-graph/facts-decisions-events.mdx` | Facts, Decisions e Events | features | Guardar e ler o que o mundo lembra | feature | CodeTabs, FlowGraph | planned |
| 10 | `narrative-graph/variables-and-bindings.mdx` | Variáveis e valores ligados | features | Fazer um campo vir de outro lugar | feature | ScreenshotFrame, ParamTable | planned |
| 11 | `narrative-graph/actors.mdx` | Ligar actors | features | Fazer um actor avisar e reagir em dois passos | feature | Steps, ParamTable, VideoShowcase | planned |
| 12 | `narrative-graph/roles-and-awareness.mdx` | Roles e Awareness | features | Dizer quem participa e o que o jogador sabe | feature | FlowGraph, ParamTable | planned |
| 13 | `narrative-graph/cutscenes.mdx` | Cutscenes | features | Tocar, pular e esperar uma Level Sequence | feature | Steps, ParamTable, VideoShowcase | planned |
| 14 | `narrative-graph/multiplayer.mdx` | Multiplayer | features | Escolher quem participa, e o que cada um vê | feature | ParamTable, CodeTabs, Callout | planned |
| 15 | `narrative-graph/save-and-players.mdx` | Save, checkpoints e jogadores | features | Salvar, voltar e tratar quem sai | feature | CodeTabs, ParamTable | planned |
| 16 | `narrative-graph/blueprint-and-cpp.mdx` | Falar com as narrativas | guides | Começar, avisar e escutar em Blueprint e C++ | feature | CodeTabs, BlueprintNode | planned |
| 17 | `narrative-graph/custom-tasks.mdx` | Criar a sua Task | guides | Ter uma Task própria na Toolbox | feature | Steps, CodeTabs, ParamTable | planned |
| 18 | `narrative-graph/custom-types.mdx` | Criar Conditions, nodes e outros tipos | guides | Estender qualquer parte do plugin | feature | CodeTabs, ParamTable, ScreenshotFrame | planned |
| 19 | `narrative-graph/scripting.mdx` | Montar graphs por script | guides | Gerar narrativas em Python e C++ | feature | CodeTabs, ParamTable | planned |
| 20 | `narrative-graph/settings.mdx` | Configurações | reference | Consultar cada opção e o padrão dela | reference | ParamTable | planned |
| 21 | `narrative-graph/cpp-reference.mdx` | Referência de C++ | reference | Achar a classe, a função e a meta | reference | FileTree, ParamTable | planned |
| 22 | `narrative-graph/debugging.mdx` | Ver rodando e depurar | help | Acompanhar no Play e usar breakpoints | feature | ScreenshotFrame, ShortcutBar | planned |
| 23 | `narrative-graph/troubleshooting.mdx` | Problemas e soluções | help | Resolver pela mensagem que apareceu | troubleshooting | Accordion | planned |

### Narrative Demo (`narrative-demo/`)

Cada exemplo segue a mesma ordem: o que se joga, o graph, os actors do level, os Blueprints
próprios e o que mudar para experimentar.

| # | File in `src/content/docs/` | Title | Section | What the reader can do afterwards | Template | Blocks | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 24 | `narrative-demo/overview.mdx` | Os exemplos | getting-started | Escolher o exemplo pelo que quer aprender | overview | FeatureCard, MediaGallery | planned |
| 25 | `narrative-demo/setup.mdx` | Abrir o projeto | getting-started | Clonar, baixar os assets e dar Play | installation | Steps, FileTree | planned |
| 26 | `narrative-demo/vault.mdx` | 01 The Vault | examples | Fazer uma senha em ordem, um sorteio e uma escolha | feature | VideoShowcase, FlowGraph | planned |
| 27 | `narrative-demo/lighthouse.mdx` | 02 The Old Lighthouse | examples | Criar Task, Condition e node em Blueprint | feature | VideoShowcase, FlowGraph, BlueprintGraph | planned |
| 28 | `narrative-demo/gallery.mdx` | 03 The Gallery | examples | Rodar uma visita guiada e um segredo juntos | feature | VideoShowcase, FlowGraph | planned |
| 29 | `narrative-demo/island.mdx` | 04 The Island | examples | Dar a cada jogador a sua parte em multiplayer | feature | VideoShowcase, FlowGraph, BlueprintGraph | planned |
| 30 | `narrative-demo/long-night.mdx` | 05 The Long Night | examples | Salvar, tentar de novo e seguir em outro level | feature | VideoShowcase, FlowGraph, BlueprintGraph | planned |
| 31 | `narrative-demo/station.mdx` | 06 The Last Station | examples | Montar um coop com votação, vidas e segredos | feature | VideoShowcase, FlowGraph, BlueprintGraph | planned |
| 32 | `narrative-demo/harbor.mdx` | 07 The Harbor | examples | Usar todos os tipos de Fact, o Loop e uma widget no node | feature | VideoShowcase, FlowGraph, BlueprintGraph | planned |
| 33 | `narrative-demo/observatory.mdx` | 08 The Observatory | examples | Ligar cutscenes à história e pular uma delas | feature | VideoShowcase, FlowGraph, BlueprintGraph | planned |
| 34 | `narrative-demo/on-screen-log.mdx` | O log na tela | examples | Mostrar na interface o que o jogador sabe | feature | BlueprintGraph, ScreenshotFrame | planned |

- [ ] The owner approved this list

## 4. Images still needed

Prints em PNG com pelo menos 1920 px de largura, vídeos em MP4 de 5 a 15 segundos e sem áudio.
Os textos de Blueprint são o resultado de Ctrl+A e Ctrl+C no graph, salvos em `public/blueprints/`.

| File in `public/media/` | What it must show | Page | Ready |
| --- | --- | --- | --- |
| `narrative-graph/editor-window.png` | A janela inteira, com Toolbox, graph e Details | 1, 4 | |
| `narrative-graph/first-narrative.mp4` | Os três lugares, e a parede que some | 3 | |
| `narrative-graph/toolbox-drag.mp4` | Uma Task arrastada para um Beat | 4 | |
| `narrative-graph/format.mp4` | Um graph bagunçado, antes e depois do Format | 4 | |
| `narrative-graph/beat-layers.png` | Um Beat com as cinco listas preenchidas | 5 | |
| `narrative-graph/task-details.png` | O Details de um Wait For Narrative Event | 7 | |
| `narrative-graph/value-source-menu.png` | O menu do elo, aberto em um campo | 10 | |
| `narrative-graph/component-details.png` | Roles, Triggers e Reactions no Narrative Component | 11 | |
| `narrative-graph/actor-reaction.mp4` | Um actor que reage a um Fact | 11 | |
| `narrative-graph/sequence-task.png` | O Details do Play Level Sequence, e a marca no Sequencer | 13 | |
| `narrative-graph/new-task-class.png` | Class Defaults de uma Task em Blueprint | 17 | |
| `narrative-graph/node-widget.png` | Um node com uma widget própria | 18 | |
| `narrative-graph/play-debug.png` | O graph durante o Play, com o balão e os fios acesos | 22 | |
| `narrative-graph/breakpoint.png` | O jogo parado em um breakpoint | 22 | |
| `narrative-demo/<exemplo>-play.mp4` | O momento principal de cada um dos 8 exemplos | 26 a 33 | |
| `narrative-demo/<exemplo>-level.png` | O level visto de cima ou da entrada, um por exemplo | 24, 26 a 33 | |
| `narrative-demo/<exemplo>-graph.png` | O graph inteiro, depois de um Format, um por Narrative Graph | 26 a 33 | |
| `narrative-demo/cave-level.png` | O level `L_05_Cave` | 30 | |
| `narrative-demo/on-screen-log.png` | O log na tela durante o Play | 34 | |

| File in `public/blueprints/` | Blueprint | Page | Ready |
| --- | --- | --- | --- |
| `show-subtitle.txt`, `player-near-role.txt`, `countdown.txt` | `BPT_ShowSubtitle`, `BPC_PlayerNearRole`, `BPN_Countdown` | 27 | |
| `island-bell.txt` | `BP_IslandBell` | 29 | |
| `brazier.txt`, `journal.txt` | `BP_Brazier`, `BP_Journal` | 30 | |
| `set-lives.txt`, `vision.txt`, `shade.txt` | `BPT_SetLives`, `BPT_Vision`, `BP_Shade` | 31 | |
| `read-letter.txt`, `letter-node.txt` | `BPT_ReadLetter`, `WBP_LetterNode` | 32 | |
| `skip-key.txt` | `BP_SkipKey` | 33 | |
| `narrative-log.txt` | `WBP_NarrativeLog` | 34 | |

## 5. Progress

- [x] Mode set to `cleared`
- [ ] Brief complete, open questions answered or marked as unknown
- [ ] `src/config/site.config.ts` filled in, no TODO left
- [ ] `public/favicon.svg` replaced
- [ ] Every page written and marked as done
- [ ] First release in `src/content/changelog/`
- [ ] `npm run verify` passes
- [ ] Owner reviewed the site in the browser
