# Haiti Connect • Central de reunião familiar

<!-- elonext-badges:start -->
[![EloNext Tech](https://img.shields.io/badge/ELONEXT-TECH-111827?style=for-the-badge&logo=github&logoColor=white)](https://github.com/elonext-tech)
[![Linguagem](https://img.shields.io/github/languages/top/elonext-tech/MIGRA-O-?style=for-the-badge&color=2563EB&label=Linguagem)](https://github.com/elonext-tech/MIGRA-O-/search?type=code)
[![Último commit](https://img.shields.io/github/last-commit/elonext-tech/MIGRA-O-/main?style=for-the-badge&color=EA580C&label=%C3%9Altimo%20commit)](https://github.com/elonext-tech/MIGRA-O-/commits/main/)
[![Tamanho](https://img.shields.io/github/repo-size/elonext-tech/MIGRA-O-?style=for-the-badge&color=111827&label=Tamanho)](https://github.com/elonext-tech/MIGRA-O-)
<!-- elonext-badges:end -->

<!-- elonext-navigation:start -->
[Aplicativo](https://elonext-tech.github.io/MIGRA-O-/) · [Biblioteca](https://elonext-tech.github.io/MIGRA-O-/leitura.html) · [Manutenção](#manutenção)
<!-- elonext-navigation:end -->


[Abrir o aplicativo](https://elonext-tech.github.io/MIGRA-O-/) · [Ler os 127 guias sem JavaScript](https://elonext-tech.github.io/MIGRA-O-/leitura.html)

Use a triagem para identificar o procedimento ou explore as 32 pastas por assunto. A biblioteca em português reúne 433 etapas, com orientações e links para as fontes. A introdução, a navegação e parte da triagem também estão disponíveis em crioulo haitiano e francês.

O guia é independente. Confira as exigências vigentes no órgão responsável antes de pagar ou enviar documentos. Evite digitar dados pessoais na busca. As marcações são temporárias e desaparecem ao recarregar a página.

## Leitura e idiomas

- `leitura.py` gera a introdução em três idiomas e a biblioteca em `leitura.html`.
- `idiomas.js` contém as traduções da interface. As etapas complementares de e-Consular e MigranteWeb ficam em `etapas.json`.
- Depois de editar, execute `python build.py` e `python run.py`. Inclua as duas páginas HTML geradas na publicação.

## Manutenção
Edite estrutura.html e dados.json. Rode python build.py. Somente para reimportar as fichas do laboratório completo na pasta fontes, use python prepare.py antes do build. Isso substitui dados.json. Revise fontes e estados de leitura manualmente a cada atualização. Última revisão conferiu links públicos pela busca web, sem testar submissões. Acesso a confirmar inclui páginas dinâmicas e barreiras de verificação. Os guias ou artigos de apoio são rotas alternativas.
Teste com python run.py (Python 3.12.14, Playwright 1.62.0, Chromium local 156 em /usr/bin/chromium, porta local 8741). Sem publicação ou conexão remota.

## Edição guiada • 17/12/2026
O menu Pastas dá acesso a 127 guias, cada um com preparo, etapas marcáveis, correção e fontes. As 32 pastas reúnem 37 atalhos diretos, 38 orientações e 52 fichas documentais. Edite pastas.js para organizar os assuntos. Edite operacoes.csv para atualizar os 22 novos roteiros e operacoes.js para ajustar os atalhos. A seção Conferir arquivos funciona localmente com o navegador. Não mede dpi, não lê o texto e não certifica conformidade. O modo temporário zera as marcações ao mudar perfil ou recarregar. Antes de outro atendimento recarregue.

Conteúdo adicional em haiti.json, brasil.json, portais.json e servicos.txt. Estes arquivos usam a sequência preparo, etapas separadas por barra vertical, erro e solução, fonte (nos serviços a fonte é resolvida pela chave). guia.js implementa a navegação detalhada e a checagem local. O build.py combina os arquivos. O JSON dados.json sozinho representa a edição de base. Teste completo com python run.py. Servidor de teste local e temporário. Biblioteca de pesquisa pública sem login, Playwright, Chromium, Python e Git local. Sem plugins externos novos ou pagamento. Consulte META.md para o protocolo de evolução.

## Uso e manutenção no repositório MIGRA-O-

Baixe o ZIP pelo menu Code no GitHub e extraia. Abra index.html com JavaScript habilitado. Para servir localmente, execute `python -m http.server 8080 --bind 127.0.0.1` na pasta extraída e abra http://127.0.0.1:8080/. Não é necessário instalar bibliotecas para consultar os guias. A versão para impressão de cada ficha está no botão Imprimir ficha.

- Para recriar a base a partir dos quatro CSV incluídos em fontes, execute `python prepare.py` e depois `python build.py`.
- Para testes e exportação use Python 3.12, Playwright 1.62.0 e Chromium em /usr/bin/chromium. Execute `python run.py` e `python exportar.py` para gerar o manual Guias-Haiti-Connect.pdf.
- Leia [os critérios de revisão](META.md) antes de editar. Confira a vigência da Portaria 55 antes de orientar qualquer requerente.

Repositório público. Não anexe documentos pessoais, credenciais, protocolos individuais, fotos ou links de convite em commits, issues ou solicitações de alteração. Contas e formulários oficiais permanecem nos sites de cada órgão.

## Atualização de triagem e interface

- Referência visual [EloNext AI-LABS](https://elonext-tech.github.io/AI-LABS/). Tokens de tema, botões e superfícies em design.css. Modo escuro grafite e alternativa clara. Marca EloNext conforme o portal de referência.
- triagem.js centraliza as condições antes de abrir a pasta. A falta de respostas, o conflito de idade e os impedimentos previstos interrompem a geração. O bloqueio de preparação é preventivo e não constitui decisão oficial. O prazo da 55 é confrontado com a data UTC do dispositivo. Revalidar a legislação manualmente.
- busca.js combina termos de diferentes campos e sinônimos. A pesquisa é feita somente na base instalada. Nenhuma senha do Haiti Connect. Links oficiais podem pedir autenticação. A base inclui referências de consulta, listas antigas e serviços sem disponibilidade local confirmada.
- validar.js incorpora PDF.js 6.5.438 da Mozilla, distribuição npm pdfjs-dist. Abre e renderiza até 30 páginas e alerta para baixa variação de pixels. Arquivos acima de 25 MB ficam fora da análise estrutural. Páginas brancas, contraste e assinatura de arquivo são indicadores sujeitos a erros. DPI, autenticidade e comparação de dados continuam manuais. O navegador precisa permitir módulos locais blob. Sem upload. Não abra arquivos de origem desconhecida.
- Manrope Latin variável de @fontsource-variable/manrope 5.3.2. Distribuições incorporadas e licenças em vendor. Verificar hashes em vendor/SHA256SUMS. Dependências dos testes em requirements-test.txt. Testes de regressão em regressao.py. As verificações internas não validam o funcionamento de todos os destinos externos.

## VITEM XI · Dados pessoais

Abra #vitem para revisar os 11 campos de dados e os 20 espaços de anexos na ordem das seis capturas fornecidas. A fonte é uma tela específica de Porto Príncipe. A cor dos campos não comprova obrigatoriedade. O texto de Instruções, formatos, taxas e disponibilidade de agenda aguardam confirmação. Não aplicar automaticamente ao procedimento da Portaria 55. Edite vitem.js e rode python build.py e python run.py. Não inclua capturas ou dados pessoais no repositório.

## Auditoria da navegação

- Antes, guias, links e documentos tinham índices sobrepostos. Agora cada ficha pertence a uma pasta. Atalhos contextuais continuam disponíveis na triagem e no checklist. As rotas #links e #documentos abrem o catálogo e #normas abre Legislação.
- A busca pelo nome de uma pasta exibe o conteúdo dela. Para abrir a pasta CPF diretamente, use index.html#pasta-cpf.
- A suíte compara os identificadores das pastas com os 127 guias e verifica URLs repetidas por pasta e por guia. A verificação é local. Não certifica a disponibilidade externa nem a vigência das regras.

Consulte a [revisão dos checklists e dos termos](REVISAO.md) para resultados, fontes e limitações.
