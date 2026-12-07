# Produção — 7 de dezembro de 2026

## Ambiente

Repositório e remote existentes preservados. Git LFS 3.8.1; seis materiais oficiais já materializados. Node 26.14.0, npm 11.21.3, Remotion 4.0.549, React 19.3.1 e TypeScript 5.9.3. Adicionado `@remotion/fonts` na versão do Remotion. Skills oficiais já instaladas em `.agents/skills/`.

O Python MSYS do PATH não possuía pip. Foi criado CPython 3.12.16 isolado com PyMuPDF, Pillow e NumPy. Um FFmpeg completo foi instalado localmente porque o FFmpeg do Remotion tem filtros e muxers reduzidos. Ferramentas ficam fora do versionamento.

## Análise do vídeo anterior

38 s; 1080 x 1920; 30 fps; H.264/yuv420p; 1.140 quadros. Vídeo aproximadamente 537 kb/s, arquivo 3,4 MB. AAC mono 44,1 kHz, aproximadamente 170 kb/s. Pico medido -3,44 dBFS; RMS -20,00 dBFS, nível relativamente constante até a redução nos dois segundos finais. Análise de áudio por sinal/metadados, sem identificação auditiva da música.

Foram extraídos e visualmente examinados 19 quadros a cada 2 s, em `out/analysis/original-contact.jpg`. Estrutura observada: 0–5 s aniversário; 5–9 s calção; 9–14 s referência nacional; 14–21 s atributos em cartões; 21–28 s categorias; 28–33 s Kids/adulto/Plus Size; 33–38 s assinatura.

Problemas: abertura inicialmente vazia; nome da marca digitado em fonte de título; fotografias ausentes; produtos ilustrados genericamente; listras/cartões repetidos; textos de apoio pequenos; intervalos pouco informativos. Preservado o percurso narrativo e substituída a execução. O superlativo “o melhor calção do Brasil” foi omitido por ausência de comprovação. Não foram acrescentadas premiações ou patrocínios.

## Catálogos e seleção

Processadas e visualmente examinadas todas as 64 páginas femininas, 82 masculinas e 20 Kids. Extraídas 310 imagens únicas por xref dentro de cada documento, com dimensão mínima útil; incluem fotografias, aberturas e páginas gráficas. Todas as folhas de imagens foram examinadas. Duplicatas entre documentos ficam apenas na análise temporária.

Seleção: 14 fotografias, 2 logotipos e 6 ícones. Manifesto em `asset-manifest.json`. Fotografias copiadas byte a byte dos objetos incorporados, sem geração de pessoas, reconstrução de produtos ou retoques. Enquadramento e câmera virtual são feitos no Remotion.

Referências masculinas verificadas: p.4 é abertura esportiva achatada com grafismos; p.5 modelo 1.050; p.6 1.051; p.7 1.052; p.8 1.200. A origem usa imagens independentes dos três primeiros modelos. “Produtos da coleção 2026” distingue as fotos atuais de 1973.

Representados futebol/calções, masculino, feminino, Kids, Plus Size, running, fitness, treino, hidro e inverno. Térmica e outras categorias foram examinadas, sem obrigação de incluir todo o catálogo. A tag ELITE PRO foi encontrada, mas não foi atribuída a imagens de produtos sem confirmação.

## Tecnologias

Página 2 confirmada visualmente: AERO / ventilação ativa; DRY LINE / umidade zero; FLEX / elasticidade ativa; UV 50+ / proteção solar; MULTISPORT / versatilidade total; HIDRO / conforto e lazer. Símbolos recortados dos originais; fundo neutralizado por crominância. HIDRO recebe aplicação monocromática branca, sem redesenho.

| Atributo                         | Produto/foto                               | Evidência      |
| -------------------------------- | ------------------------------------------ | -------------- |
| FLEX e MULTISPORT                | Macaquinho 129.411                         | Feminino p.19  |
| DRY LINE / secagem rápida        | Camiseta 135.556, foto associada na página | Masculino p.53 |
| AERO / ventilação ativa no short | Short 31.537                               | Masculino p.34 |
| HIDRO                            | Maiô com perninha 119.389, foto associada  | Feminino p.52  |
| UV 50+                           | Top 129.483, ícone junto à modelo feminina | Feminino p.32  |

Não são propriedades atribuídas a toda a coleção. AERO é explicitamente associado ao short. Plus Size usa modelos reais em páginas com grade estendida, sem alteração corporal.

## Direção e montagem

Azul profundo, branco quente e dourado moderado. Barlow Condensed Bold e Inter locais. Fotografias grandes, montagem editorial, identidade comemorativa separada da marca, cortes diagonais, revelação tipográfica e spring. Animações determinísticas; sem movimentos corporais artificiais.

| Tempo   | Cena                                      |
| ------- | ----------------------------------------- |
| 0–4 s   | Aniversário, fotos e logo oficial         |
| 4–10 s  | Matão, 1973 e calções reais atuais        |
| 10–14 s | Tradição e evolução, treino e running     |
| 14–21 s | FLEX, DRY LINE e AERO                     |
| 21–28 s | Running, fitness, hidro e inverno         |
| 28–34 s | Kids/adolescentes e Plus Size             |
| 34–41 s | Símbolo oficial, aniversário e assinatura |

## Revisão

TypeScript e ESLint verificados. Primeira rodada com 21 quadros de todas as cenas. Corrigidos corte inicial do número, enquadramento da evolução, recortes de calções e quebra de linha do encerramento. Ícones adicionais somente em produtos verificados.

Prévia integral decodificada: 1.230 quadros. Controle de quadros pretos/vazios e estabilidade final. Continuidade examinada por cinco amostras em torno de 14 cortes, mais quadros representativos. Trata-se de revisão por quadros, não de alegação de reprodução audiovisual assistida em tempo real. Studio iniciado; uma conexão adicional pelo navegador integrado expirou, sem impedir renderização ou inspeção local.

O master Full HD passa pelos mesmos controles, com FFprobe, decodificação completa e inspeção de imagens. Resultados e hash em `validation-final.json`.

## Limitações

- Fotos externas extraídas geralmente têm cerca de 580 x 830; estúdio, 306 x 724. O master é Full HD, mas não recupera detalhes ausentes dos PDFs. Sem ampliação generativa.
- Ícones vêm de página rasterizada em 1173 x 830, não de vetores.
- Sem trilha por falta de documentação de direitos; nenhuma sincronização musical alegada.
- Origem 1973/Matão informada no briefing; percurso narrativo conferido no vídeo. Sem pesquisa histórica independente.
- Máscaras e câmera são parcialmente programáticas, ajustáveis no código.
- Nenhum serviço pago, commit ou push. Verificar elegibilidade comercial do executor conforme `LICENCAS.md` antes de publicar.
