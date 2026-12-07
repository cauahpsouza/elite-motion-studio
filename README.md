 <div align="center">

# 🎬 ELITE Motion Studio

### Produção audiovisual programática, motion design e identidade esportiva.

Estúdio de produção audiovisual desenvolvido com React, TypeScript e Remotion, voltado à criação de campanhas institucionais e conteúdos publicitários da ELITE.

**1973 — 2026 | 53 anos de história em movimento.**

<br>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Remotion](https://img.shields.io/badge/Remotion-0B84F3?style=for-the-badge&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FFmpeg](https://img.shields.io/badge/FFmpeg-007808?style=for-the-badge&logo=ffmpeg&logoColor=white)
![Git LFS](https://img.shields.io/badge/Git_LFS-F05032?style=for-the-badge&logo=git&logoColor=white)

<br>

[Sobre](#sobre-o-projeto) •
[Preview](#preview) •
[Funcionalidades](#funcionalidades) •
[Arquitetura](#arquitetura) •
[Execução](#como-executar) •
[Versões](#histórico-de-versões)

</div>

---

## Sobre o projeto

O ELITE Motion Studio é um projeto de produção audiovisual programática desenvolvido para transformar materiais institucionais, fotografias de produtos e elementos de identidade visual em campanhas digitais animadas.

A proposta combina desenvolvimento de software, design publicitário, motion design e processamento automatizado de mídia em uma arquitetura modular e reutilizável.

O primeiro projeto desenvolvido neste ambiente é a campanha comemorativa dos **53 anos da ELITE**, marca brasileira de moda esportiva fundada em 1973, em Matão, São Paulo.

A produção utiliza fotografias reais dos catálogos oficiais da empresa, preservando a autenticidade dos produtos, a identidade da marca e suas características visuais.

Diferentemente de um fluxo tradicional de edição audiovisual, as cenas, animações, transições e composições são desenvolvidas em código, permitindo controle preciso sobre cada frame do vídeo.

---

## Preview

<div align="center">

### ELITE — 53 anos de história em movimento

**Campanha institucional | 2026**

[▶ Assistir à versão V5](./renders/final/ELITE_53_ANOS_2026_V5.mp4)

<br>

[Versão V3](./renders/final/ELITE_53_ANOS_2026_V3.mp4) •
[Versão V4](./renders/final/ELITE_53_ANOS_2026_V4.mp4) •
[Versão V5](./renders/final/ELITE_53_ANOS_2026_V5.mp4)

</div>

### Especificações audiovisuais

| Propriedade | Especificação |
| --- | --- |
| Composição | `Elite53Anos` |
| Resolução | 1080 × 1920 |
| Proporção | 9:16 |
| Orientação | Vertical |
| Taxa de quadros | 30 FPS |
| Formato | MP4 |
| Codec de vídeo | H.264 |
| Codec de áudio | AAC |
| Duração de referência | 38 segundos |
| Renderização | Remotion + FFmpeg |
| Aplicação | Reels, Stories, TikTok e comunicação institucional |

---

## Funcionalidades

| Área | Recursos |
| --- | --- |
| Produção audiovisual | Criação de vídeos utilizando componentes React |
| Motion design | Animações, máscaras, interpolação e transições |
| Timeline | Organização e controle temporal das cenas |
| Identidade visual | Aplicação de logotipos e elementos institucionais |
| Processamento de imagens | Extração de fotografias diretamente de arquivos PDF |
| Composição fotográfica | Enquadramento, recortes e tratamento de transparência |
| Tipografia | Títulos animados e hierarquia visual |
| Áudio | Integração de trilha sonora à composição |
| Preview | Visualização interativa através do Remotion Studio |
| Renderização | Exportação de vídeos em alta definição |
| Controle de qualidade | Geração de frames, folhas de contato e validação técnica |
| Rastreabilidade | Registro de origem dos materiais utilizados |
| Versionamento | Controle de código e arquivos de mídia com Git LFS |

---

## Campanha institucional

A campanha comemorativa apresenta a trajetória da ELITE, conectando a origem da marca à evolução de seu portfólio esportivo.

A narrativa está organizada em sete momentos principais:

| Cena | Conceito |
| --- | --- |
| 01 — Abertura | Celebração dos 53 anos da marca |
| 02 — Origem | Fundação em 1973 e tradição nos calções esportivos |
| 03 — Evolução | Continuidade e transformação ao longo das décadas |
| 04 — Tecnologia | Atributos, inovação e funcionalidade dos produtos |
| 05 — Modalidades | Diversidade do portfólio esportivo |
| 06 — Diversidade | Produtos para diferentes gerações e tamanhos |
| 07 — Encerramento | Assinatura institucional e identidade comemorativa |

### Direção artística

A identidade audiovisual combina:

- Fotografia esportiva real;
- Tipografia de impacto;
- Composições editoriais;
- Elementos gráficos inspirados na identidade da ELITE;
- Azul-marinho, branco e dourado comemorativo;
- Transições suaves;
- Movimento controlado;
- Valorização dos produtos;
- Preservação dos logotipos oficiais.

O projeto foi desenvolvido para comunicar tradição, tecnologia, diversidade e evolução, mantendo uma linguagem visual esportiva e contemporânea.

---

## Tecnologias

### Desenvolvimento audiovisual

| Tecnologia | Aplicação |
| --- | --- |
| Remotion | Composição, timeline e renderização audiovisual |
| React | Componentização das cenas |
| TypeScript | Tipagem e organização do código |
| Node.js | Ambiente de execução |
| CSS | Estilização e composição gráfica |

### Processamento de mídia

| Tecnologia | Aplicação |
| --- | --- |
| Python | Automação e processamento dos materiais |
| PyMuPDF | Extração de imagens e análise dos PDFs |
| Pillow | Manipulação e tratamento de imagens |
| FFmpeg | Processamento de vídeo e áudio |
| FFprobe | Inspeção e validação técnica dos arquivos |

### Versionamento e desenvolvimento

- Git
- GitHub
- Git LFS
- npm
- Visual Studio Code

---

## Arquitetura

O projeto utiliza uma arquitetura modular, separando a composição principal, as cenas, os componentes gráficos, as funções de animação e as configurações visuais.

Essa organização permite realizar alterações pontuais sem reconstruir integralmente o vídeo.

### Fluxo de produção

```mermaid
flowchart TD
    A[Materiais oficiais] --> B[Extração e processamento]
    B --> C[Organização dos assets]
    C --> D[Componentes React]
    D --> E[Composição Remotion]
    E --> F[Timeline e animações]
    F --> G[Preview e revisão]
    G --> H[Renderização]
    H --> I[Validação técnica]
    I --> J[Vídeo final]
```

### Conceitos aplicados

- Componentização com React;
- Programação declarativa;
- Tipagem estática com TypeScript;
- Animação determinística baseada em frames;
- Interpolação temporal;
- Curvas de aceleração e desaceleração;
- Composição gráfica em camadas;
- Máscaras e recortes dinâmicos;
- Reutilização de componentes;
- Centralização de configurações;
- Processamento automatizado de mídia;
- Renderização programática;
- Validação técnica de arquivos;
- Rastreabilidade de assets;
- Versionamento de arquivos binários.

---

## Estrutura do projeto

```text
elite-motion-studio/
│
├── materiais/
│   └── Materiais institucionais originais
│
├── public/
│   └── assets/
│       ├── logos/
│       ├── produtos/
│       ├── tecnologias/
│       ├── fontes/
│       └── audio/
│
├── src/
│   ├── compositions/
│   │   └── Elite53Anos.tsx
│   │
│   ├── scenes/
│   ├── components/
│   ├── animations/
│   ├── styles/
│   │   └── theme.ts
│   │
│   └── Root.tsx
│
├── scripts/
│   ├── analyze_materials.py
│   ├── prepare_assets.py
│   └── validate_video.py
│
├── docs/
│   ├── asset-manifest.json
│   ├── validation-final.json
│   ├── PRODUCAO.md
│   ├── LICENCAS.md
│   └── V4.md
│
├── renders/
│   └── final/
│
├── out/
├── .gitattributes
├── .gitignore
├── package.json
├── package-lock.json
├── requirements.txt
└── README.md
```

### Principais módulos

| Diretório / Arquivo | Responsabilidade |
| --- | --- |
| `materiais/` | Preservação dos arquivos originais |
| `public/assets/` | Recursos visuais e sonoros utilizados |
| `src/compositions/` | Timeline e composição principal |
| `src/scenes/` | Implementação das cenas |
| `src/components/` | Componentes gráficos reutilizáveis |
| `src/animations/` | Funções e parâmetros de animação |
| `src/styles/` | Identidade visual e configurações compartilhadas |
| `src/Root.tsx` | Registro e configuração das composições |
| `scripts/` | Processamento e validação dos materiais |
| `docs/` | Documentação técnica e registros de produção |
| `renders/final/` | Versões finais dos vídeos |
| `out/` | Prévias e arquivos temporários de desenvolvimento |

---

## Materiais oficiais

A produção audiovisual utiliza materiais fornecidos pela ELITE.

O acervo de referência inclui três catálogos da coleção Verão/Inverno 2026.

| Catálogo | Páginas |
| --- | ---: |
| Masculino | 82 |
| Feminino | 64 |
| Kids | 20 |
| **Total** | **166** |

Além dos catálogos, foram utilizados os logotipos oficiais e o vídeo institucional de referência.

As fotografias são extraídas diretamente dos arquivos PDF, sempre que possível em sua resolução original.

O processamento preserva:

- Modelagem dos produtos;
- Características dos tecidos;
- Cores originais;
- Costuras e acabamentos;
- Proporções das fotografias;
- Identidade visual;
- Logotipos aplicados nas peças.

A origem dos assets selecionados é registrada no arquivo [`docs/asset-manifest.json`](./docs/asset-manifest.json).

---

## Histórico de versões

O desenvolvimento foi realizado de maneira incremental, preservando as versões anteriores e permitindo acompanhar a evolução do projeto.

| Versão | Descrição |
| --- | --- |
| V2 | Vídeo original utilizado como referência narrativa |
| V3 | Reformulação audiovisual com fotografias reais e composição em Remotion |
| V4 | Refinamento visual, revisão das cenas, integração da trilha sonora e ajuste de duração |
| V5 | Remoção dos ícones tecnológicos, centralização do encerramento e aprimoramento das transições |

### V3 — Reformulação audiovisual

- Implementação das sete cenas;
- Extração dos materiais oficiais;
- Substituição das ilustrações por fotografias reais;
- Desenvolvimento da identidade comemorativa;
- Organização da arquitetura modular;
- Criação dos scripts de processamento;
- Renderização inicial em Full HD.

### V4 — Refinamento visual e áudio

- Revisão das composições;
- Melhoria dos enquadramentos;
- Ajustes de legibilidade;
- Refinamento da identidade visual;
- Integração da trilha sonora original autorizada;
- Adequação da duração do vídeo.

### V5 — Acabamento audiovisual

- Remoção dos ícones gráficos das tecnologias;
- Preservação dos textos e atributos dos produtos;
- Centralização horizontal e vertical do encerramento;
- Ajuste do equilíbrio óptico do logotipo;
- Transições mais suaves e fluidas;
- Refinamento das curvas de movimento;
- Preservação da narrativa e da trilha sonora.

As versões renderizadas são mantidas em [`renders/final/`](./renders/final/), permitindo acompanhar a evolução audiovisual sem sobrescrever os arquivos anteriores.

---

## Como executar

### Pré-requisitos

É necessário possuir:

- Node.js compatível com a versão especificada no `package.json`;
- npm;
- Git;
- Git LFS.

Python e FFmpeg completo são necessários para determinadas operações de processamento e validação.

### Clonando o repositório

```bash
git clone https://github.com/cauahpsouza/elite-motion-studio.git

cd elite-motion-studio
```

### Obtendo os arquivos de mídia

Os arquivos de mídia são versionados utilizando Git LFS.

```bash
git lfs install
git lfs pull
```

### Instalando as dependências

```bash
npm ci
```

### Executando o ambiente de desenvolvimento

```bash
npm run dev
```

O Remotion Studio disponibiliza uma interface interativa para visualizar a composição, navegar pela timeline e acompanhar as alterações realizadas no código.

O endereço normalmente utilizado é:

```text
http://localhost:3000/Elite53Anos
```

As fotografias, fontes e demais assets necessários à renderização são armazenados localmente.

---

## Renderização

### Verificação do código

```bash
npm run lint
```

### Geração de quadros representativos

```bash
npm run stills
```

### Renderização de uma prévia

```bash
npm run preview
```

### Renderização utilizando o script do projeto

```bash
npm run render
```

O caminho de saída definido pelo script pode ser consultado no `package.json`.

### Renderização explícita da V5

```bash
npx remotion render Elite53Anos renders/final/ELITE_53_ANOS_2026_V5.mp4 --codec=h264
```

### Principais comandos

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicializa o Remotion Studio |
| `npm run lint` | Executa as verificações do código |
| `npm run stills` | Gera quadros representativos |
| `npm run preview` | Renderiza uma prévia |
| `npm run render` | Executa a renderização configurada no projeto |

---

## Processamento dos materiais

O projeto possui scripts auxiliares para automatizar a análise, extração e preparação dos materiais utilizados.

Essa etapa não é necessária para visualizar ou renderizar o vídeo quando os assets já estão disponíveis no repositório.

### Configuração do ambiente Python

```bash
python -m venv .venv
```

No Windows:

```powershell
.venv\Scripts\Activate.ps1
```

No Linux ou macOS:

```bash
source .venv/bin/activate
```

Instale as dependências:

```bash
python -m pip install -r requirements.txt
```

### Análise dos materiais

```bash
python scripts/analyze_materials.py
```

### Análise exclusiva do vídeo de referência

```bash
python scripts/analyze_materials.py --video-only
```

### Preparação dos assets

```bash
python scripts/prepare_assets.py
```

### Validação audiovisual

```bash
python scripts/validate_video.py

python scripts/validate_video.py --final
```

Os scripts permitem reproduzir o fluxo de processamento e atualizar os registros técnicos do projeto.

---

## Controle de qualidade

O fluxo de produção utiliza verificações técnicas e revisão visual para identificar problemas antes da entrega final.

Entre os critérios avaliados estão:

- Resolução e proporção;
- Taxa de quadros;
- Codec;
- Integridade do arquivo;
- Presença da faixa de áudio;
- Legibilidade dos textos;
- Alinhamento dos elementos;
- Preservação dos produtos;
- Qualidade das fotografias;
- Consistência da identidade visual;
- Fluidez das animações;
- Continuidade das transições;
- Centralização do encerramento.

Os resultados técnicos são registrados na documentação do projeto.

---

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Produção](./docs/PRODUCAO.md) | Processo criativo, direção artística e desenvolvimento |
| [Licenças](./docs/LICENCAS.md) | Licenciamento das ferramentas e recursos |
| [Manifesto de assets](./docs/asset-manifest.json) | Origem e características dos materiais |
| [Validação técnica](./docs/validation-final.json) | Registros de validação audiovisual |
| [Revisão V4](./docs/V4.md) | Histórico de refinamento da versão V4 |

---

## Desenvolvimento e manutenção

As cenas são organizadas de maneira independente em `src/scenes/`.

A composição principal está localizada em:

```text
src/compositions/Elite53Anos.tsx
```

As configurações compartilhadas de cores, fontes, espaçamentos e duração estão centralizadas em:

```text
src/styles/theme.ts
```

O registro das composições está disponível em:

```text
src/Root.tsx
```

Essa estrutura permite:

- Alterar cenas individualmente;
- Ajustar animações e transições;
- Substituir fotografias;
- Atualizar mensagens institucionais;
- Modificar a duração;
- Reutilizar componentes;
- Desenvolver novas campanhas audiovisuais.

Ao realizar alterações, preserve a consistência dos assets, a identidade visual e a sincronização da timeline.

---

## Versionamento

O projeto utiliza Git para controle de código-fonte e Git LFS para armazenamento dos arquivos de mídia.

São preservados:

- Materiais originais;
- Código-fonte;
- Assets utilizados;
- Scripts;
- Configurações;
- Documentação;
- Versões finais disponíveis.

Dependências locais, caches, ambientes virtuais, ferramentas auxiliares e arquivos temporários não fazem parte do versionamento.

---

## Direitos e utilização

Os logotipos, fotografias, produtos e materiais institucionais pertencem aos seus respectivos titulares.

Os materiais da ELITE são utilizados no contexto da campanha institucional desenvolvida neste projeto.

A disponibilização do código-fonte não implica autorização para reprodução comercial, redistribuição ou utilização independente dos materiais de marca.

As ferramentas, bibliotecas e fontes utilizadas possuem condições próprias de licenciamento.

Consulte [`docs/LICENCAS.md`](./docs/LICENCAS.md) para informações adicionais.

---

## Contexto

O ELITE Motion Studio foi desenvolvido a partir da integração entre engenharia de software, produção audiovisual, design publicitário e inteligência artificial aplicada ao desenvolvimento.

O projeto explora uma abordagem de criação de vídeos baseada em código, permitindo transformar materiais institucionais em composições audiovisuais reproduzíveis, editáveis e versionadas.

A campanha de 53 anos representa a primeira aplicação dessa estrutura, estabelecendo uma base técnica para futuras produções digitais.

---

<div align="center">

### ELITE — 1973 • 2026

**53 anos de história em movimento.**

*Tecnologia para Vestir.*

<br>

### Desenvolvido por Cauã Souza

[![GitHub](https://img.shields.io/badge/GitHub-cauahpsouza-181717?style=for-the-badge&logo=github)](https://github.com/cauahpsouza)

</div>
