# Amor Técnico — versão 11E.3

Extraia o ZIP inteiro. Abra a pasta amor-tecnico no VS Code e execute index.html com Live Server. Não precisa instalar bibliotecas. Exporte seu save antigo antes de mudar de pasta ou porta e importe pelo menu Gerenciar progresso.

## Conteúdo
30 personagens, 180 sprites PNG (original e cinco expressões por personagem), 16 fundos escolares e 60 arquivos de cenas exclusivas associados a nove fundos adicionais reutilizados. Os três interlocutores da introdução não possuem retrato próprio e aparecem com identificação textual.

## Revisão final
Catálogo com miniaturas, melhorias de contraste e movimento reduzido, correções de repetição de encontros especiais no mesmo horário, botões de festival indisponíveis quando já houve conversa, validação adicional de saves e limpeza de temporizadores da introdução. Identificadores, arte e valores de afinidade preservados.

## Verificação
Na raiz, execute `node tests/logica.cjs` e `node tests/assets.cjs`. Os 158 testes de lógica e 256 referências de imagens passaram; os 17 arquivos JS foram verificados com node --check. Os PNG foram decodificados e verificados quanto ao canal alfa, e os JPG foram verificados com Pillow. O Chromium bloqueou a navegação por política administrativa (ERR_BLOCKED_BY_ADMINISTRATOR), inclusive por file://. Não foi possível validar uma partida interativa completa nem o layout renderizado. As ilustrações recortadas podem apresentar diferenças de pose e traços entre expressões.

## Teste manual sugerido
1. Novo jogo: preencher nome, gênero e turno; concluir introdução.
2. Entrar na rotina, selecionar um local e conversar com um personagem; conferir sprite, expressão e afinidade.
3. Abrir catálogo, relacionamentos e vida social; avançar horários e dias.
4. Conferir eventos, festival e finais ao progredir pelos capítulos.
5. Exportar o save, recarregar a página, continuar e importar o backup.
