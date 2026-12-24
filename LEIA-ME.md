# APROVA+ 21.11 | Versão de teste
Ver também VALIDACAO.md para escopo, limites e combinação entre aparelhos.

## Primeira abertura

Mantenha as versões 20.14 e 21.07 e exporte um backup do computador com os três concursos. Guarde também o backup do celular. O arquivo 21.11 usa outro armazenamento. Abrir sem concursos pela primeira vez é esperado.

No HTML novo, use Conferir backup na tela inicial ou Metas e configurações → Backup e segurança. Selecione o JSON recente do computador. Verifique a lista, as horas, o total de registros e o Caderno de Erros antes de confirmar. Para uma primeira carga na base de teste vazia, use Substituir a base da V21. Não substitua a cópia do computador com o backup menor do celular. Os dois históricos precisam ser conciliados separadamente.

A substituição recarrega o aplicativo com o arquivo inteiro. Ao abrir, o aplicativo continua aplicando as migrações internas de conteúdo e de Português. A mesclagem bloqueia cadastros incompatíveis e preserva os registros locais com o mesmo identificador. Não substitui uma reconciliação de cópias divergentes.

## Proteção dos registros

O armazenamento IndexedDB da edição 21.11 está separado da base antiga. A persistência depende da permissão do navegador. Os anexos ficam em outra tabela e o JSON exportado continua completo. O histórico local tem limite de cinco versões anteriores por navegador. Há uma cópia antes da troca e, se houver mudanças, a cada 30 minutos de gravações. Limpar os dados do navegador pode remover todas elas. No modo alternativo localStorage não há histórico nem separação de anexos.

Quando disponível, Escolher pasta cria uma cópia diária por sessão, atualizada após alterações, enquanto a aba permanece aberta. Fechar antes da gravação pode interromper o processo. Faça sempre uma exportação manual antes de trocar de aparelho.

## Estado das oito etapas

1. Dados. Restauração por substituição integral, conferência, versão do formato, histórico, proteção contra gravações concorrentes e identificação adicional das disciplinas. A conversão de todas as referências numéricas históricas para identificadores permanentes ainda não terminou.
2. Consolidação. Uma entrada para cada função de exibição, análise, classificação, backup, restauração e formulário de concurso. A sequência das extensões existentes permanece relevante. A limpeza de rotinas antigas e dos eventos inline é parcial.
3. Organização. Fontes de armazenamento, backup, transferência e infraestrutura separados. Os demais arquivos numerados preservam a ordem dos módulos legados. O comando de construção gera a versão de arquivo único e a PWA.
4. Editais. Sete catálogos JSON separados das regras principais no projeto, incorporados no HTML final. Ainda há regras específicas de concursos. Os dados originais da Receita foram mantidos sem revalidar o edital.
5. Testes. Ver orientações abaixo. Não há cobertura integral de todos os editais e aparelhos.
6. Transferência. Desligada por padrão. A versão experimental exige um recurso JSON HTTPS privado fornecido pelo usuário, token Bearer, operações GET e PUT condicionais, ETag forte e CORS compatível. O token fica apenas na tela. A conferência manual precede o envio. Para receber, use a prévia e confirme a restauração. O servidor precisa respeitar If-Match e If-None-Match. Não há conta criada, servidor contratado nem sincronização automática. Não use os dados reais sem verificar permissões e testar com dados fictícios.
7. PWA. A pasta app contém a versão para hospedagem HTTPS privada. O HTML local não instala o service worker. O cache cobre o aplicativo após a primeira abertura pela hospedagem. PDF.js e as fontes estão incorporados. OCR de páginas escaneadas e importação por links ainda podem exigir rede. Nenhuma publicação foi feita.
8. Uso diário. Mantido o Meu Dia e o visual da versão anterior. Os pesos de outros concursos passam a acompanhar disciplinas adicionadas. O Caderno de Erros oferece um controle opcional para revisão progressiva nos itens com revisão ativada. Mantém a primeira data e aplica 1, 3, 7, 15 e depois 30 dias após as revisões concluídas. Evita prova e descanso integral. Não redistribui automaticamente as horas do dia.

## Construção e testes

Na pasta deste arquivo, com Python 3 e Node 24, execute os comandos a seguir. Os três últimos requerem arquivos locais que não estão incluídos no pacote.

```
python3 build.py
node tests/storage.cjs
node tests/app.cjs
node tests/pdf.mjs "Edital - Receita Federal.pdf"
node tests/app.cjs celular.json
node tests/app.cjs computador.json celular.json
```

O teste do cronograma usa a amostra de dezembro de 2026 com os três concursos e data inicial de 20/12/2026. Requer relógio de teste anterior a esse início. A simulação de armazenamento não substitui testes reais do IndexedDB. O teste de PDF verifica extração de texto, não a classificação completa de todas as páginas.

Conferências adicionais antes de adotar a versão: testar o arquivo no Chrome de computador e Android, reabrir após salvar, conferir anexos, verificar os concursos, comparar indicadores, simular cancelamento de uma restauração e conferir permissões de armazenamento. Testar a PWA e a transferência com dados fictícios em ambiente privado.

As dependências incorporadas incluem PDF.js 5.6.205, Poppins e Manrope. Licenças na pasta vendor.
