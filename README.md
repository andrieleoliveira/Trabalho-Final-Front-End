# OpenBoard

Grupo: Andriele Alves de Oliveira e Gustavo Freitas Belegante

## Melhorias de design

- Redesenho da listagem de vagas com cards que destacam a empresa, o cargo, a faixa salarial, o tipo de vaga, a área de atuação e a localização.
- Organização dos filtros em um painel lateral, com um controle deslizante de dois seletores para a faixa salarial.
- Criação de um avatar com as iniciais da empresa em cada card.
- Redesenho da página de detalhes da vaga, com a descrição em destaque, um painel de resumo e um botão de voltar à página inicial no estilo da Home.
- Adaptação da listagem e da página de detalhes para telas menores, com os painéis organizados em uma coluna.

## Melhorias de funcionalidade

- Ampliação e padronização da base de dados com 40 vagas fictícias e descrições individuais.
- Implementação de filtros combináveis por tipo de vaga, área de atuação, localização e faixa salarial, com opção para limpar a seleção.
- Atualização do contador de resultados conforme os filtros selecionados e exibição da mensagem “Nenhuma vaga encontrada” quando a busca retorna zero vagas.
- Implementação de paginação com cinco vagas por página, integrada aos filtros.
- Exibição dos detalhes de cada vaga em uma rota individual (`/vaga/:id`), acessível pelo card da oportunidade.
- Implementação de candidatura simulada no front-end, com mensagem de confirmação e desativação do botão após o clique.
- Navegação por rolagem suave na Home, com os links “Explorar vagas” e “Início” levando à listagem e ao topo da página.
