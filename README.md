# PedeAí — sistema de operação para restaurantes

Aplicação web para organizar pedidos e acompanhar a operação de um restaurante em telas diferentes.

## Funcionalidades presentes no projeto

- Operação por mesas e quadro Kanban de pedidos
- Painel de produção para cozinha e bar
- Painel de acompanhamento para TV
- Check-in, conversas, acesso administrativo e login
- Dashboard e analytics
- Atalhos de teclado, notificações e suporte a rotinas offline e backup

## Tecnologias

React, TypeScript, Vite, React Router, Supabase, Tailwind CSS, shadcn/ui e Vitest.

## Executar localmente

1. Instale as dependências com `npm install`.
2. Configure as variáveis do Supabase para o Vite em seu ambiente local. Consulte `src/integrations/supabase/client.ts`.
3. Inicie com `npm run dev`.

## Verificações disponíveis

- `npm test` executa a suíte Vitest.
- `npm run lint` executa o ESLint.
- `npm run build` gera a versão de produção.

> Configure seu próprio projeto Supabase e revise as políticas de acesso antes de usar. Não coloque chaves privadas nem dados de clientes no repositório.
