# Aprova+ 21.08 experimental

Consulte AUDITORIA.md para as mudanças da 21.08. As notas abaixo descrevem a base 21.07.
Entrega única de desenvolvimento sobre a 21.00. Os números indicam frentes do plano. Não houve publicação intermediária nem envio de dados a outros serviços.

## Antes de usar

Guarde os dois backups originais. O banco aprova-21-07 é separado. Para testar a primeira importação, use uma cópia do computador e confira se aparecem os três concursos. Não substitua essa base pelo arquivo do celular. O histórico do navegador não substitui cópias externas.

## Mudanças e limites

1. Restauração com conferência adicional, validação de campos internos, aviso de outra aba e recuperação. Ao desmarcar uma equivalência manual da Receita, o tópico fica pendente naquele concurso até ser remarcado. O teste cobre a função sync213. Permanecem manipuladores antigos e a revisão de segurança não é exaustiva. Use arquivos de origem confiável.
2. Formato 2 com identificador de disciplina adicional, lista de IDs e nome para grupos reconhecidos. Conferir integridade mostra referências ausentes. Ainda há rotinas que usam o índice numérico da disciplina. A versão antiga pode recusar o formato novo.
3. Reconhecimento adicional de IN, resolução e jurisdição. Informe localidade após o ano de normas municipais e estaduais. O reconhecedor usa padrões e requer conferência humana.
4. Pesos adaptativos contam um bloco uma vez quando todas as referências apontam a uma disciplina inequívoca. Grupos mistos ou sem vínculo suficiente continuam no histórico sem atribuição automática.
5. Catálogo repetido incorporado uma vez, retirada uma função redundante, leitura de DOCX por recursos nativos para XML sem compressão ou Deflate, limite de 32 MiB para o XML. OCR ainda usa internet. Não há garantia de funcionamento offline integral.
6. Combinação manual experimental na área de backup. Parta de cópias iguais e guarde o arquivo comum. Após estudar, combine o arquivo comum e a cópia do outro dispositivo. Revise o resultado antes de restaurar nos dois. As configurações locais prevalecem. O procedimento é para bases compatíveis e registros identificáveis. Não serve para juntar diretamente os dois backups antigos. Sem serviço de nuvem ativo. Não foi criada sincronização contínua.
7. Testes locais com Node 24, DOM e armazenamento simulados. Incluem duas bases antigas, agenda, vínculos manuais, combinação, conflitos, exclusões, normas, anexos, contagem e substituição. PDF da Receita com 57 páginas, amostra de leitura nas primeiras cinco. Teste DOCX com XML sintético em duas modalidades.

## Ainda conferir em ambiente real

- Android e Chrome no computador, layout, fechar e reabrir, duas abas e falha de salvamento.
- Verificar permissões de pasta, edição durante gravação, instalação da PWA e modo avião.
- Testar o servidor HTTPS privado com dados fictícios, incluindo conflito de versão.
- Conferir cronogramas com disponibilidade variável, vínculos ambíguos e todos os concursos. Avaliar desempenho com cinco ou mais editais.
- Conferir o histórico de estudos antes e depois da restauração. O pacote não inclui backups pessoais, credenciais nem PDFs do usuário.
