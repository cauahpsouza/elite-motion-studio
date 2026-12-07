# ELITE Motion Studio

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Remotion](https://img.shields.io/badge/Remotion-0B84F3?style=for-the-badge&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FFmpeg](https://img.shields.io/badge/FFmpeg-007808?style=for-the-badge&logo=ffmpeg&logoColor=white)
![Git LFS](https://img.shields.io/badge/Git_LFS-F05032?style=for-the-badge&logo=git&logoColor=white)

Projeto audiovisual da campanha institucional de 53 anos da ELITE, desenvolvido com React e Remotion. Fotografias oficiais, fontes locais e trilha autorizada compõem sete cenas.

**Versão atual: V5.** 38 segundos, 1080 x 1920, 30 FPS, H.264/Rec.709 e AAC.

[Assistir V5](renders/final/ELITE_53_ANOS_2026_V5.mp4)

![Frames reais da V5](docs/archive/validacao/v5-check-final.jpg)

## Arquitetura

`src/Root.tsx` registra `Elite53Anos` com 1.140 frames. A sequência principal organiza aniversário, origem, evolução, tecnologias, categorias, gerações e assinatura. As transições compartilham sobreposição de 30 frames; as animações dependem do frame da composição.

```text
src/compositions/  Sequência principal
src/scenes/        Sete cenas
src/components/    Elementos compartilhados e áudio
src/animations/    Curvas de movimento
src/styles/        Paleta e fontes
public/assets/     Assets atuais e anteriores
materiais/         Catálogos, originais e fotografias extraídas
renders/           Versões finais e prévia arquivada
scripts/           Preparação e verificação de materiais
docs/              Proveniência e documentação técnica
```

## Instalação

Node.js conforme `engines` do package.json, npm e Git LFS.

```sh
git clone https://github.com/cauahpsouza/elite-motion-studio.git
cd elite-motion-studio
git lfs install
git lfs pull
npm ci
npm run dev
```

## Comandos

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Remotion Studio |
| `npm run lint` | ESLint e TypeScript |
| `npm run build` | Bundle da composição |
| `npm run stills` | Frames selecionados em out/stills |
| `npm run preview` | Prévia em out/preview.mp4 |
| `npm run render` | Exportar no caminho da V5 |

O comando render pode substituir a saída V5. Use outro caminho no CLI para uma nova entrega. Os assets já estao incluidos; scripts Python não sao necessários para reproduzir a composição. Eles usam requirements.txt e FFmpeg/FFprobe. `scripts/validate_video.py` preserva a validação histórica da V3, com duração fixa de 41 segundos.

## Versões

| Versão | Descrição | Vídeo |
| --- | --- | --- |
| V2 | Composição audiovisual de referência | [MP4](materiais/videos/Elite%2053%20anos%20v2.mp4) |
| V3 | Reformulação e fotografias oficiais; 41 s, sem áudio | [MP4](renders/final/ELITE_53_ANOS_2026_V3.mp4) |
| V4 | Refinamento visual e trilha sonora; 38 s | [MP4](renders/final/ELITE_53_ANOS_2026_V4.mp4) |
| V5 | Remoção dos ícones tecnológicos, centralização e transições | [MP4](renders/final/ELITE_53_ANOS_2026_V5.mp4) |

[Prévia V3](renders/archive/ELITE_53_ANOS_2026_V3_PREVIEW.mp4). O histórico Git preserva as revisões disponíveis, sem snapshots separados do código V3/V4.

## Documentação e direitos

- [Proveniência](docs/asset-manifest.json)
- [Produção V3](docs/PRODUCAO.md)
- [Revisão V4](docs/V4.md)
- [Inventário de preservacao](docs/archive/inventario-preservacao.json)
- [Licenças e direitos](docs/LICENCAS.md)

Autoria do código registrada no histórico Git. Marca e materiais pertencem aos respectivos titulares; a disponibilidade no repositório não concede direitos de reutilização. Projeto declarado como UNLICENSED. Licenças das fontes preservadas em public/assets/fontes/.

Desenvolvido por [Cauã Souza](https://github.com/cauahpsouza).
