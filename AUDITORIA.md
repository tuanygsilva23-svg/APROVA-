# 21.11 experimental

Download opcional na substituição, mesclagem, reparo, recuperação, limpeza e troca da cópia remota. O histórico interno e a pasta externa autorizada são independentes dos downloads. Execute node tests/downloads.cjs para testar a escolha simulada. Base aprova-21-11 separada. As referências abaixo a download obrigatório são históricas.

# 21.10 experimental

Sugestão para cabeçalhos de lei complementar quando a identificação, o assunto e o conjunto de artigos coincidem. Use backup atualizado da 21.09 ou 21.08 após as correções. Banco separado. Notas anteriores abaixo.

# Versão 21.09

A central agora agrupa os assuntos por disciplina. Comandos de expansão e seleção independentes. A base aprova-21-09 é separada. Importe o backup mais recente após aplicar os vínculos da 21.08. Execute também node tests/integrity.cjs para conferir os controles simulados. Abaixo segue o histórico da 21.08.

# Aprova+ 21.08 experimental

## Usar no computador

O banco aprova-21-08 é separado. Guarde o HTML anterior e o JSON original. Abra o HTML novo, clique em Conferir backup, escolha o arquivo completo da 21.07 e confira os totais. Somente na base inicial vazia escolha Substituir a base da V21. Verifique o download de segurança antes de confirmar.

Em Metas e configurações → Backup e segurança → Conferir integridade, abra Revisar vínculos. Confira a hierarquia e os artigos sugeridos. A seleção inicial é vazia. Desmarque qualquer caso duvidoso. O botão Aplicar selecionados solicita confirmação e baixa uma cópia antes de substituir a base local. Após a reabertura, confira a integridade e exporte o resultado. A troca envia o estado anterior ao histórico do IndexedDB. A recuperação via histórico substitui a base inteira. Não há desfazer individual.

Preparar cópia sem testes gera outro JSON. Remove todos os registros de sessão, todos os blocos de calendário e o progresso dos tópicos. Use antes de começar estudos reais. Não distingue atividades reais de testes. As notas e respectivas configurações de revisão permanecem. Não substitui a base aberta. O comando antigo Limpar selecionados continua separado e pode excluir anotações se essa categoria for marcada.

## Para reproduzir sem dados pessoais

Com Python 3 e Node 24, execute na raiz do projeto

    python build.py
    node tests/storage.cjs
    node tests/app.cjs
    node tests/integrity.cjs

A última suíte contém exemplos sintéticos de remoção, títulos duplicados e legislação diferente. O teste com argumento real depende de um arquivo privado específico, ausente do pacote. Nenhum teste requer envio à nuvem. Os testes usam DOM e armazenamento simulados. Verifique separadamente o fluxo visual, a confirmação, as permissões de download, o comportamento após recarga, a acessibilidade e o Android. A data fixa do cenário de cronograma com três concursos depende do relógio de teste.

## Resultados observados em cópias privadas

- Três concursos, 7.521 conteúdos totais, 4.073 no Mestre, oito anotações. A análise inicial encontrou 14 vínculos ausentes e nenhuma anotação com referência ausente.
- A simulação de 13 correções ligou 109 artigos da Lei 8.112. Cinco tópicos concluídos antes e depois da reabertura. O capítulo de remuneração inclui vencimento e exige revisão humana. Uma pendência permaneceu em Auditoria, LC 105/2001, sem norma correspondente identificada no Mestre.
- Cópia sem testes gerada independentemente a partir da base original. Após reabertura, zero registros de estudo, zero blocos, zero tópicos concluídos e oito anotações inalteradas.
- Testes de integração com base vazia, celular, computador e substituição entre cópias. Leitura de amostra das primeiras cinco páginas de um PDF com 57 páginas.

## Limites da versão

A comparação de títulos é heurística. Não certifica a abrangência jurídica ou a atualização da lei. A correção não insere artigos novos. A tela detalha vínculos baseIds ausentes e contabiliza outros problemas. Não cobre todos os tipos possíveis de referência. Há bloqueios em exclusão de tópico, grupo, remoção definitiva de disciplina e substituição de norma vinculada no importador da Receita. Outros fluxos antigos de edição, reimportação e exclusão precisam de revisão independente. A combinação de aparelhos é manual. OCR depende de internet. Ainda não houve validação em navegador real nesta entrega.
