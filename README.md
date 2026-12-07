# Versao atual: V5

A versao principal e `renders/final/ELITE_53_ANOS_2026_V5.mp4`: 38 segundos, 1080 x 1920, 30 FPS, com a mesma trilha da V4. O codigo atual em `src/` corresponde a V5; `npm run render` aponta para V5.

O original Claude (V2), as finais V3/V4/V5, os catalogos, logos, audios e fotografias estao preservados. A previa V3 fica em `renders/archive/`. Briefings e registros anteriores ficam em `docs/briefings/` e `docs/archive/`. Consulte `docs/SINCRONIZACAO.md` para o inventario e as limitacoes do historico.

## Registro historico da producao V3

O texto abaixo descreve a V3, sem substituir a versao principal V5.

# ELITE — 53 anos de história em movimento

Campanha institucional vertical de 2026, criada com materiais oficiais do repositório. Composição **Elite53Anos**, sete cenas, 41 segundos. Fotografias reais substituem as ilustrações do vídeo anterior. Marca oficial sem redesenho.

## Entregas

- `renders/final/ELITE_53_ANOS_2026_V3.mp4`: master H.264, 1080 x 1920, 30 fps, Rec.709, yuv420p, CRF 17.
- `out/preview.mp4`: prévia 540 x 960, H.264, 30 fps, CRF 23.
- `out/contact-sheet.jpg`: folha de contato do master.
- `docs/asset-manifest.json`: catálogo, página, xref, resolução, categoria e tratamento de cada asset.
- `docs/validation-final.json`: metadados, hash e validação técnica.
- `docs/PRODUCAO.md`: análise, direção, revisão visual e limitações.
- `docs/LICENCAS.md`: licenciamento de ferramentas, fontes e áudio.

O master é **sem áudio**. O arquivo anterior contém AAC, mas não acompanha identificação ou licença de reutilização da trilha. Não foi inserida música de terceiros.

## Executar e renderizar

Node compatível com `engines` do package.json, npm e Git LFS. Dependências fixadas no lockfile.

```powershell
git lfs install
git lfs pull
npm ci
npm run dev
npm run lint
npm run stills
npm run preview
npm run render
```

O Studio informa seu endereço, normalmente `http://localhost:3000/Elite53Anos`. Assets e fontes são locais; nenhuma requisição externa é necessária durante os frames. A instalação inicial pode baixar o navegador de renderização do Remotion.

`preview` e `stills` são renders de teste. Confira a elegibilidade comercial em `docs/LICENCAS.md`. Se houver chave, forneça-a privadamente ao CLI; nunca a versione. Nenhum plano pago foi contratado.

## Extração e validação

Python é necessário apenas para regenerar a análise dos PDFs e executar o controle técnico. Os assets usados já estão em `public/assets/`.

```powershell
.venv/Scripts/python.exe scripts/analyze_materials.py
.venv/Scripts/python.exe scripts/prepare_assets.py
.venv/Scripts/python.exe scripts/validate_video.py
.venv/Scripts/python.exe scripts/validate_video.py --final
```

Em outro ambiente: crie um venv com Python 3.12 e instale `requirements.txt`. Nesta máquina, o Python do PATH era MSYS sem pip; foi criado um CPython isolado em `.venv/`. UV e FFmpeg completo estão em `.tools/`, ignorado pelo Git. O script procura FFmpeg/FFprobe em `.tools/ffmpeg/*/bin/`, no PATH e no pacote Remotion. A análise de áudio e a validação requerem FFmpeg completo.

`analyze_materials.py --video-only` atualiza somente a análise do vídeo anterior. O processamento completo registra as **166 páginas** e gera folhas de páginas e de fotografias em `out/analysis/`.

## Estrutura

```text
materiais/             Originais oficiais preservados
public/assets/
  logos/               2 PNGs oficiais, margens transparentes recortadas
  produtos/            14 fotografias extraídas diretamente dos PDFs
  tecnologias/         6 ícones oficiais da página 2
  fontes/              Barlow Condensed Bold, Inter e licenças OFL
  audio/               Reservado para trilha autorizada futura
src/
  compositions/        Timeline principal
  scenes/              Sete cenas independentes
  components/          Fotos, logo, títulos, ícones, máscaras e transições
  animations/          Easing e limites
  styles/              Paleta, fontes, margens e tempos de referência
scripts/               Extração, seleção e controle técnico
docs/                  Proveniência, produção, licença e validação
out/                   Prévia, análises e quadros; ignorado
renders/final/         Master tratado por Git LFS
```

## Alterações futuras

Edite as cenas em `src/scenes/`. A timeline está em `src/compositions/Elite53Anos.tsx`, com nomes e tempos explícitos em `Sequence`; metadados da composição em `src/Root.tsx`. Ao mudar a duração, atualize também `timeline` em `src/styles/theme.ts`.

Textos usam `Interactive.Div`. Câmera virtual, máscaras e transições são calculadas por frame e se ajustam no código; nem tudo está exposto como controle independente do Studio. Preserve os produtos e confirme as tecnologias na página original antes de trocar fotos. Atualize o manifesto.

Textos essenciais usam x=90..900 e y=200..1570. Rodapés auxiliares são menores que os títulos. O encerramento estabiliza em 38,5 s e permanece até 41 s; mantenha pelo menos 2 s de leitura. Refaça lint, prévia, inspeção visual e validação após alterações. Leia e grave texto explicitamente em UTF-8.

## Git

Remote preservado: `https://github.com/cauahpsouza/elite-motion-studio.git`. Originais, assets usados e master são tratados pelo Git LFS. Cache, ferramentas, venv e extrações descartadas são ignorados. Mudanças preparadas para revisão e commit; **nenhum push realizado**. O envio definitivo depende da revisão do vídeo pelo usuário.
