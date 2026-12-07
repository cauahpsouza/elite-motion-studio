# Preservação e sincronização — 2026-12-07

Versão principal: V5, com código em `src/` e vídeo em `renders/final/ELITE_53_ANOS_2026_V5.mp4`. Esta operação não modificou nem renderizou vídeos.

- Vídeos disponíveis: original Claude `materiais/videos/Elite 53 anos v2.mp4`, finais V3, V4 e V5 e prévia V3 em `renders/archive/`.
- Originais: três catálogos PDF, dois arquivos de logotipo e vídeo de referência em `materiais/`.
- Preservadas 310 imagens já extraídas dos catálogos em `materiais/fotografias-extraidas/`, mantendo categoria e nome de xref. Não houve nova extração.
- Assets atuais e anteriores, inclusive ícones tecnológicos removidos da composição, permanecem em `public/assets/`.
- Briefings originais recebidos foram copiados para `docs/briefings/`. Análises e folhas de contato selecionadas estão em `docs/archive/`.
- O inventário `docs/archive/inventario-preservacao.json` registra origem, destino, tamanho e SHA-256 das cópias arquivadas.
- Histórico Git preservado: `d07c7e0`, `70f0505` e `a138bf6`. Não foram encontradas cópias separadas de códigos-fonte V3/V4; o histórico existente permanece disponível sem restauração sobre o código atual. Não foi encontrado um vídeo V1 separado.
- Excluídos da sincronização: dependências, ferramentas baixadas, ambientes virtuais, caches, páginas rasterizadas de conferência, frames intermediários e os arquivos temporários de imagem sem áudio `out/v4-picture.mp4` e `out/v5-picture.mp4`. Esses arquivos continuam localmente.
- Mídias são tratadas pelo Git LFS. Nenhum plano, orçamento, visibilidade ou configuração de cobrança foi alterado.

Limites consultados: GitHub Free/Pro permite até 2 GB por arquivo LFS, e inclui 10 GiB de armazenamento e transferência mensal. O volume deste projeto fica abaixo desses limites; o saldo agregado da conta não é visível pela configuração Git local. Fontes: [limite por arquivo](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage) e [cotas e cobrança](https://docs.github.com/en/billing/concepts/product-billing/git-lfs).
