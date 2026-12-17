# Haiti Connect • Central de reunião familiar
Abra index.html em navegador com JavaScript. O arquivo reúne os dados e todos os índices. As seis pastas contêm entradas alternativas. A consulta é local, os atalhos externos exigem internet. Não há armazenamento de cadastros nem credenciais. Cada troca de perfil ou recarga limpa a marcação. Pesquisa pública de 17/12/2026, sem inspeção da área privada. Confirme qualquer ato, valor ou canal antes de executar. Simulações são fictícias. Relatos públicos DPU e ACNUR ficam em Dificuldades.

## Manutenção
Edite estrutura.html e dados.json. Rode python build.py. Somente para reimportar as fichas do laboratório completo na pasta fontes, use python prepare.py antes do build. Isso substitui dados.json. Revise fontes e estados de leitura manualmente a cada atualização. Última revisão conferiu links públicos pela busca web, sem testar submissões. Acesso a confirmar inclui páginas dinâmicas e barreiras de verificação. Os guias ou artigos de apoio são rotas alternativas.
Teste com python run.py (Python 3.12.14, Playwright 1.62.0, Chromium local 156 em /usr/bin/chromium, porta local 8741). Sem publicação ou conexão remota.

## Edição guiada • 17/12/2026
O menu Como fazer dá acesso a 103 guias, cada um com preparo, etapas marcáveis, correção e fontes. A entrada anterior Links diretos tem 51 opções, incluindo caminhos diferentes para o mesmo órgão. A seção Conferir arquivos funciona localmente com o navegador. Não mede dpi, não lê o texto e não certifica conformidade. O modo temporário zera as marcações ao mudar perfil ou recarregar. Antes de outro atendimento recarregue.

Conteúdo adicional em haiti.json, brasil.json, portais.json e servicos.txt. Estes arquivos usam a sequência preparo, etapas separadas por barra vertical, erro e solução, fonte (nos serviços a fonte é resolvida pela chave). guia.js implementa a navegação detalhada e a checagem local. O build.py combina os arquivos. O JSON dados.json sozinho representa a edição de base. Teste completo com python run.py. Servidor de teste local e temporário. Biblioteca de pesquisa pública sem login, Playwright, Chromium, Python e Git local. Sem plugins externos novos ou pagamento. Consulte META.md para o protocolo de evolução.

## Uso e manutenção no repositório MIGRA-O-

Baixe o ZIP pelo menu Code no GitHub e extraia. Abra index.html com JavaScript habilitado. Para servir localmente, execute `python -m http.server 8080 --bind 127.0.0.1` na pasta extraída e abra http://127.0.0.1:8080/. Não é necessário instalar bibliotecas para consultar os guias. A versão para impressão de cada ficha está no botão Imprimir ficha.

- Para recriar a base a partir dos quatro CSV incluídos em fontes, execute `python prepare.py` e depois `python build.py`.
- Para testes e exportação use Python 3.12, Playwright 1.62.0 e Chromium em /usr/bin/chromium. Execute `python run.py` e `python exportar.py` para gerar o manual Guias-Haiti-Connect.pdf.
- Leia [os critérios de revisão](META.md) antes de editar. Confira a vigência da Portaria 55 antes de orientar qualquer requerente.

Repositório público. Não anexe documentos pessoais, credenciais, protocolos individuais, fotos ou links de convite em commits, issues ou solicitações de alteração. Contas e formulários oficiais permanecem nos sites de cada órgão.
