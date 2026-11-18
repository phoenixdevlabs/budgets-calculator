# Supabase commands and stuff

Listagem dos processos com conexões abertas.

```sql
SELECT pid, application_name, state, query
FROM pg_stat_activity
WHERE datname = 'postgres';
```

- PostgREST (PIDs 11224, 11225): É a API automática que o Supabase cria para as suas tabelas.
- application_name: "" (PID 11277): Repare na query pgbouncer.get_auth. Esse é o gerenciador de conexões interno do Supabase fazendo a autenticação do tráfego.supabase/
- dashboard-query-editor (PID 11865): É você mesmo! Essa é a aba do SQL Editor que você usou para rodar a query agora há pouco.
- Supabase Storage API (PID 11285): Serviço responsável por gerenciar o upload e download de arquivos (Buckets).
- postgres_exporter (PID 11285): O robozinho que coleta dados do banco para desenhar aqueles gráficos de uso de CPU e conexões que você vê no painel.
- pg_net e pg_cron (PIDs 11221, 11222): Extensões nativas do Postgres que o Supabase usa para disparar Webhooks e agendar tarefas automáticas.

## Atualizar o Supabase após mudanças do schema

Para atualizar o banco de dados na nuvem (Supabase) com as mudanças que você fez no seu schema local do Drizzle, você precisa usar o Drizzle Kit para gerar arquivos de migração (scripts SQL) e depois aplicá-los no seu banco de dados de produção/nuvem. [1] (<https://translate.google.com/translate?u=https://orm.drizzle.team/docs/tutorials/drizzle-with-supabase&hl=pt&sl=en&tl=pt&client=sge>)
O fluxo padrão e recomendado é o seguinte:

### 1. Garantir que as variáveis de ambiente estão corretas

No seu arquivo .env (ou .env.local), você precisa da URL de conexão direta do seu projeto Supabase. [1] (<https://marcelo-albuquerque.medium.com/conex%C3%A3o-direta-e-por-pool-nas-configura%C3%A7%C3%B5es-do-drizzle-orm-d60ccd3b1672>)

• Vá até o painel do Supabase → Configurações do Projeto → Database.

• Procure por Connection String e escolha a opção URI.

• Use a Direct Connection (geralmente na porta 5432) para rodar migrações, em vez do Pooler (porta 6543), para evitar problemas de timeout ou travas. [1] (<https://marcelo-albuquerque.medium.com/conex%C3%A3o-direta-e-por-pool-nas-configura%C3%A7%C3%B5es-do-drizzle-orm-d60ccd3b1672>)

### 2. Gerar o arquivo de migração

O Drizzle Kit vai comparar o seu arquivo atual de schema.ts com o histórico anterior e criar um arquivo .sql. Rode o comando abaixo no seu terminal:

```bash
npx drizzle-kit generate
```

(Se você configurou scripts no seu package.json, pode ser algo como npm run db:generate ou pnpm db:generate). Isso criará um novo arquivo dentro da sua pasta de migrações (geralmente chamada drizzle/ ou supabase/migrations/).

### 3. Aplicar as mudanças na nuvem

Existem duas maneiras principais de enviar essas alterações para o Supabase:

Opção A: Usando o comando Migrate do Drizzle (Mais comum)

Você pode aplicar diretamente as migrações geradas rodando o comando:

```bash
npx drizzle-kit migrate
```

Este comando lê a string de conexão do seu banco de dados configurada no arquivo drizzle.config.ts, conecta-se ao Supabase na nuvem e executa os arquivos SQL pendentes.

Opção B: Usando o comando Push do Drizzle (Para prototipagem rápida)

Se você está em um ambiente de desenvolvimento inicial e não quer ficar criando arquivos de migração históricos, você pode forçar o Drizzle a sincronizar o schema local diretamente com a nuvem sem gerar arquivos .sql:

```bash
npx drizzle-kit push
```

⚠️ Aviso: Não use o push em bancos de dados de produção com dados reais e sensíveis, pois dependendo da alteração (como deletar uma coluna), ele pode causar perda de dados se você confirmar o aviso no terminal.

Resumo dos comandos para o dia a dia:

Sempre que mudar o seu schema.ts:

## 1. npx drizzle-kit generate (Gera o arquivo de alteração)

## 2. npx drizzle-kit migrate (Aplica a alteração na nuvem)

Se você encontrar algum erro durante o processo, me informe:
• Qual é o erro exato exibido no terminal?
• Como está estruturado o seu arquivo drizzle.config.ts?
• Você está utilizando o Supabase CLI localmente ou fazendo tudo direto pelo Drizzle?

## Em caso de erros

O erro PostgresError: relation "budget_item_configurations_id_seq" already exists acontece porque o Drizzle está tentando criar a tabela budget_item_configurations do zero, mas essa tabela (ou a sequência do ID dela) já existe no seu banco de dados do Supabase.
Isso costuma ocorrer por dois motivos comuns:

## 1. Você criou a tabela manualmente pelo painel do Supabase antes de rodar a migração

## 2. O histórico de migrações local foi deletado ou perdeu o sincronismo com a tabela interna __drizzle_migrations na nuvem, fazendo o Drizzle achar que precisa criar tudo do início

Para resolver, escolha a estratégia que melhor se encaixa no seu cenário atual:

Opção 1: Sincronizar sem arquivos de migração (Recomendado para Dev Inicial)

Se você está desenvolvendo o app localmente e o banco da nuvem ainda é para testes/desenvolvimento próprio, o jeito mais rápido e limpo de resolver esse conflito de schemas é usar o comando push.

## 1. Delete a pasta drizzle/ que contém os arquivos .sql gerados localmente

## 2. Rode o comando abaixo no terminal

```bash
npx drizzle-kit push
```

O push vai olhar diretamente o estado atual do banco no Supabase e aplicar apenas as diferenças, sem tentar recriar tabelas que já existem.

Opção 2: Pular a criação da tabela mantendo o histórico (Se já tem dados importantes)

Se você já tem dados no banco de produção e não quer arriscar perder nada, você precisa dizer ao Drizzle que essa tabela já existe.

## 1. Abra o arquivo gerado

```bash
drizzle/20261008135038_salty_kulan_gath/migration.sql
```

## 2. Comente ou remova o bloco

```sql
CREATE TABLE "budget_item_configurations" (...);
```

que está falhando. Deixe no arquivo apenas as colunas novas ou alterações reais que você fez recentemente

## 3. Salve o arquivo e rode o comando de migração novamente

```bash
npx drizzle-kit migrate
```

Opção 3: Limpar o banco da nuvem (Se puder resetar os dados)

Se você quer que seu histórico de migrações em arquivos .sql seja a "verdade absoluta" e não se importa em apagar os dados atuais do banco:

## 1. Vá no painel do Supabase -> SQL Editor

## 2. Rode o comando para apagar a tabela conflitante (e outras se necessário)

```sql
DROP TABLE IF EXISTS "budget_item_configurations" CASCADE;
```

## 3. Volte ao terminal e execute novamente

```bash
npx drizzle-kit migrate
```
