# Resolvendo o problema "Too many open files (os error 24)" com o turbopack

No Linux, o comando ulimit -n 65535 geralmente falha silenciosamente se for executado como usuário comum, pois o sistema operacional impõe um limite máximo rígido de segurança (hard limit) por usuário. Como você está utilizando o Next.js 16.2.9, onde o Turbopack é o bundler padrão, o monitoramento de arquivos nativo do Rust entra em conflito direto com as travas do kernel Linux.
Para resolver isso de forma definitiva no Linux, siga estes passos:

## Desbloquear o Limite de Arquivos no Kernel do Linux

Você precisa dar permissão para o sistema operacional aceitar o valor do ulimit.

### Abra o arquivo de configuração do sistema com privilégios de superusuário

```bash
sudo nano /etc/security/limits.conf
```

Use o código com cuidado.

### Adicione as seguintes linhas ao final do arquivo (substitua seu_usuario pelo seu nome de usuário do Linux, ou use * para aplicar a todos)

```text
*               soft    nofile          65535
*               hard    nofile          65535
```

Use o código com cuidado.

### Salve o arquivo (Ctrl + O, depois Enter) e saia (Ctrl + X)

### Importante: Você precisa fechar o terminal e abrir um novo (ou deslogar e logar na sua sessão Linux) para que o sistema carregue as novas regras. Quando voltar, digite ulimit -n para confirmar se agora exibe 65535
