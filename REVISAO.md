# Haiti Connect • Revisão de 17/12/2026

Base 5a0d4a1. A suíte original passou antes das alterações. O teste local mede comportamento da aplicação, sem preencher portais externos. Uma revisão humana independente ainda não foi realizada.

## Resultado funcional

- 32 pastas, 127 fichas. As 433 etapas puderam ser marcadas e desmarcadas. Conferidos contadores, distribuição das fichas, atalhos internos, navegação, retorno e filtro nas cinco rotas.
- A impressão exibe toda a pasta. A simulação de impressão testa a restauração do filtro. Um PDF local da rota de registro mostrou os seis itens e as orientações de pagamento.
- 13 termos em Termos e dúvidas. Busca verificada para RER, GRU, CRNM, casier judiciaire e deferimento.
- Reiniciar pede confirmação se há marcações. Mudar a triagem ou recarregar continua limpando o progresso. Nenhuma gravação de cadastro.
- A identificação para residência no Brasil passou a apontar para a orientação de residência. A prova de identificação do chamante no registro aponta para a lista da PF.

## Conferência documental

- [Portaria 55, art. 8º](https://bibliotecadigital.mj.gov.br/bitstream/1/15633/2/PRI_GM_2025_55.pdf#page=2). Isenção para beneficiários e ressalva dos serviços pré-consulares por terceiros contratados pelo governo.
- [Portaria 67, arts. 1º e 2º](https://bibliotecadigital.mj.gov.br/bitstream/1/17421/1/PRI_GM_2026_67.html). Prazo indicado até 31/12/2026, sem novos pedidos pela 38. Verificar atos posteriores.
- [Taxas da PF](https://www.gov.br/pf/pt-br/assuntos/imigracao/card/taxas) e [registro de visto temporário](https://www.gov.br/pf/pt-br/assuntos/imigracao/registrar-se-como-estrangeiro-no-brasil/registro-de-imigrante-detentor-de-visto/). Separados análise de residência e emissão da CRNM.
- VITEM XI conforme capturas. Sem confirmação de instruções internas, vagas, formatos e cobrança local. A revisão não certifica a atualidade de cada guia nem a disponibilidade de cada destino.

## Reprodução

Execute python build.py e python run.py no ambiente de testes documentado no README. Resultado da execução final

```
360 OK
1280 OK
390 ok
1280 ok
127 guias, navegação e anexos ok
Triagem, idade, expiração, busca, tema e 4 testes PDF aprovados
127 guias, 433 etapas marcadas e desmarcadas
Revisão das cinco rotas, impressão, retorno, cancelamento e termos OK
```
