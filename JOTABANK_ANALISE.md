# JotaBank — Documento de Análise e Planejamento

> Banco digital inspirado em Nubank e PicPay, construído com Java (Spring Boot) e Angular.

---

## 1. Visão Geral do Produto

O **JotaBank** é um banco digital completo que oferece conta de pagamento, cartão de crédito virtual/físico, transferências, investimentos e funcionalidades de pagamento social (similar ao PicPay). O objetivo é cobrir o ciclo financeiro do usuário dentro de um único app.

### Proposta de Valor
- Conta digital sem tarifas
- Cartão de crédito sem anuidade
- Interface simples e moderna
- Pagamentos instantâneos via Pix
- Cashback em compras
- Rendimento automático do saldo

---

## 2. Módulos e Funcionalidades

### 2.1 Autenticação e Segurança
| Funcionalidade | Descrição |
|---|---|
| Cadastro (onboarding) | CPF, nome, e-mail, telefone, selfie + documento |
| Login | E-mail/senha + MFA (OTP por SMS ou app autenticador) |
| Senha de 4/6 dígitos | PIN numérico para transações |
| Biometria | Suporte a FaceID/TouchID (mobile, fase 2) |
| Bloqueio de conta | Bloqueio temporário ou definitivo pelo usuário |
| Notificações de acesso | Alerta por e-mail/push a cada novo login |

### 2.2 Conta Digital
| Funcionalidade | Descrição |
|---|---|
| Dashboard de saldo | Saldo disponível, reservado e investido |
| Extrato | Histórico paginado com filtros (data, tipo, valor) |
| Rendimento automático | Saldo rende 100% do CDI automaticamente |
| Número de conta / agência | Dados bancários para recebimento de transferências |
| Comprovantes | Download de PDF de transações |
| Saldo oculto | Toggle para esconder valores na tela |

### 2.3 Transferências
| Funcionalidade | Descrição |
|---|---|
| Pix | Envio/recebimento via chave Pix (CPF, e-mail, telefone, aleatória) |
| TED / DOC | Transferência para outros bancos (TED instantânea) |
| Transferência interna | Entre contas JotaBank (instantânea) |
| Agendamento | Agendar transferências futuras |
| Transferência por contato | Lista de contatos frequentes |
| Limites | Configuração de limite diário/noturno para Pix |

### 2.4 Pix
| Funcionalidade | Descrição |
|---|---|
| Cadastro de chaves Pix | Até 5 chaves por conta (CPF, e-mail, telefone, aleatória) |
| QR Code Pix | Gerar e ler QR Code estático e dinâmico |
| Pix Copia e Cola | Leitura de payload Pix |
| Devolução Pix | Devolver transação recebida |
| Comprovante Pix | PDF do comprovante |
| Histórico Pix | Separado no extrato |

### 2.5 Cartão de Crédito
| Funcionalidade | Descrição |
|---|---|
| Cartão virtual | Gerado instantaneamente para compras online |
| Cartão físico | Solicitação com entrega em domicílio |
| Limite de crédito | Análise de crédito e exibição de limite disponível |
| Fatura | Fatura detalhada com data de vencimento |
| Pagamento de fatura | Via saldo JotaBank ou boleto bancário |
| Parcelamento de fatura | Parcelar o valor em aberto |
| Bloqueio/desbloqueio | Bloquear cartão temporariamente |
| Cartão adicional | Gerar cartão virtual com limite próprio |
| Ajuste de limite | Solicitar aumento/redução de limite |
| Categorias de gastos | Classificação automática por categoria (alimentação, transporte, etc.) |
| Cashback | % de volta em compras selecionadas |

### 2.6 Pagamentos
| Funcionalidade | Descrição |
|---|---|
| Boleto bancário | Pagar boleto digitando código ou escaneando |
| Contas de consumo | Água, luz, gás, internet, telefone |
| Recarga de celular | Recarregar qualquer operadora |
| Pagamento entre amigos | Cobrar e pagar amigos (social, estilo PicPay) |
| Dividir conta | Criar cobrança dividida entre múltiplos usuários |
| Link de pagamento | Gerar link para receber pagamento |

### 2.7 Investimentos
| Funcionalidade | Descrição |
|---|---|
| Cofrinhos (Reservas) | Criar "cofrinhos" com objetivo e meta de valor |
| CDB | Investimento em CDB com liquidez diária |
| Tesouro Direto | Acesso simplificado ao Tesouro Nacional |
| Rendimento da conta | Saldo da conta rende 100% CDI automaticamente |
| Histórico de rendimentos | Acompanhar evolução dos investimentos |

### 2.8 Gestão de Perfil e Conta
| Funcionalidade | Descrição |
|---|---|
| Dados pessoais | Editar nome, e-mail, telefone, endereço |
| Documentos | Visualizar documentos enviados no cadastro |
| Configurações de segurança | Alterar senha, PIN, gerenciar dispositivos |
| Notificações | Configurar quais notificações receber |
| Limite de operações | Ajustar limites de transferência/Pix |
| Encerrar conta | Solicitar encerramento da conta |

### 2.9 Suporte
| Funcionalidade | Descrição |
|---|---|
| Chat de suporte | Chat em tempo real com atendente |
| FAQ / Central de ajuda | Base de conhecimento pesquisável |
| Registrar reclamação | Formulário de reclamação com protocolo |
| Chatbot | Atendimento inicial automatizado |

### 2.10 Notificações
| Funcionalidade | Descrição |
|---|---|
| E-mail transacional | Confirmação de cada transação |
| Push notification | Alertas em tempo real (mobile - fase 2) |
| Central de notificações | Histórico de todas as notificações dentro do app |

---

## 3. Personas de Usuário

### Pessoa Física (Principal)
- Brasileiro, 18-45 anos
- Usa smartphone como principal meio financeiro
- Quer praticidade e zero burocracia
- Pode ser desbancarizado ou já ter conta em banco tradicional

### Administrador Interno (Back-office)
- Analistas de fraude
- Atendentes de suporte
- Gestores de produtos financeiros
- Compliance / KYC

---

## 4. Arquitetura Técnica

### 4.1 Stack Principal

| Camada | Tecnologia |
|---|---|
| **Frontend Web** | Angular 17+ (standalone components, Signals) |
| **Backend** | Java 21 + Spring Boot 3.x |
| **Banco de Dados** | PostgreSQL (dados transacionais) |
| **Cache** | Redis (sessões, rate limiting, OTP) |
| **Mensageria** | RabbitMQ ou Apache Kafka (eventos financeiros) |
| **Autenticação** | JWT + Spring Security |
| **Documentação API** | OpenAPI 3 / Swagger |
| **Build** | Maven (Java) / Angular CLI |
| **Containerização** | Docker + Docker Compose |

### 4.2 Padrões de Arquitetura

- **Backend:** Arquitetura em camadas (Controller → Service → Repository) com separação por domínio (DDD light)
- **Frontend:** Feature-based folder structure, lazy loading por módulo
- **API:** REST com versionamento (`/api/v1/...`)
- **Segurança:** HTTPS obrigatório, tokens JWT com refresh, CORS configurado
- **Logs:** SLF4J + Logback com correlação por request ID

### 4.3 Domínios do Sistema (Módulos Java)

```
jotabank-backend/
├── auth/           → Autenticação, JWT, MFA, dispositivos
├── account/        → Conta digital, saldo, extrato
├── card/           → Cartão de crédito, fatura, limites
├── pix/            → Chaves Pix, transações Pix, QR Code
├── transfer/       → TED, DOC, transferência interna
├── payment/        → Boleto, contas de consumo, recarga
├── investment/     → Cofrinhos, CDB, rendimento
├── notification/   → E-mail, central de notificações
├── support/        → Chat, FAQ, reclamações
└── admin/          → Back-office, KYC, análise de fraude
```

### 4.4 Estrutura Angular

```
jotabank-frontend/
├── core/           → Guards, interceptors, services globais
├── shared/         → Componentes reutilizáveis, pipes, directives
├── features/
│   ├── auth/       → Login, cadastro, MFA
│   ├── dashboard/  → Home com saldo e atalhos
│   ├── account/    → Extrato, comprovantes
│   ├── card/       → Fatura, bloqueio, configurações
│   ├── pix/        → Chaves, QR Code, transferência
│   ├── payment/    → Boleto, contas, recarga
│   ├── investment/ → Cofrinhos, CDB
│   └── profile/    → Dados pessoais, configurações
└── layout/         → Header, sidebar, footer
```

---

## 5. Entidades de Dados (Modelo Simplificado)

```
Usuario
  └── id, cpf, nome, email, telefone, status, criado_em

Conta
  └── id, usuario_id, numero_conta, agencia, saldo, saldo_reservado, criado_em

CartaoCredito
  └── id, conta_id, numero_ultimos_digitos, limite_total, limite_disponivel, status

Transacao
  └── id, conta_id, tipo (CREDITO/DEBITO), categoria, valor, descricao, status, criado_em

Fatura
  └── id, cartao_id, mes_referencia, valor_total, status (ABERTA/FECHADA/PAGA), vencimento

LancamentoFatura
  └── id, fatura_id, descricao, valor, data_compra, categoria

ChavePix
  └── id, conta_id, tipo (CPF/EMAIL/TELEFONE/ALEATORIA), chave, ativa

TransacaoPix
  └── id, chave_origem, chave_destino, valor, descricao, status, criado_em

CofrinhoPoupanca
  └── id, conta_id, nome, meta, saldo_atual, cor, ativo
```

---

## 6. Fases de Desenvolvimento

### Fase 1 — MVP Web (2-3 meses)
- [x] Setup do projeto Angular (Angular 19, standalone components, lazy loading, SCSS)
- [x] Design system (CSS variables, dark mode, paleta roxa, componentes base)
- [x] Layout base (sidebar, header, main-layout com router-outlet)
- [x] Roteamento principal com guard de autenticação e lazy loading por feature
- [x] AuthService com Signals, JWT em localStorage e interceptor HTTP
- [x] Tela de Login (formulário reativo com validação)
- [x] Tela de Cadastro (formulário reativo com 5 campos e validação)
- [x] Dashboard com saldo (toggle visível/oculto), atalhos, fatura e extrato mock
- [ ] Setup do backend (Spring Boot + PostgreSQL + Docker Compose)
- [ ] Autenticação backend (JWT, refresh token, MFA básico)
- [ ] Conta digital (saldo e extrato reais via API)
- [ ] Integração frontend ↔ backend no fluxo de login
- [ ] Pix básico (chaves, envio/recebimento entre contas internas)
- [ ] Cartão virtual (geração, exibição de dados)
- [ ] Fatura (visualização, pagamento via saldo)

### Fase 2 — Funcionalidades Financeiras (1-2 meses)
- [ ] TED para outros bancos (simulado)
- [ ] Pagamento de boleto (simulado)
- [ ] Cofrinhos de investimento
- [ ] Rendimento automático do saldo (CDI simulado)
- [ ] Categorização de transações
- [ ] Cashback
- [ ] Notificações por e-mail

### Fase 3 — Social e Pagamentos (1-2 meses)
- [ ] Pagamento entre amigos (dividir conta)
- [ ] Link de pagamento
- [ ] Recarga de celular
- [ ] Suporte via chat
- [ ] Back-office admin

### Fase 4 — Mobile (React Native ou PWA)
- [ ] Versão mobile (PWA primeiro, depois React Native ou capacitor)
- [ ] Biometria
- [ ] Push notifications
- [ ] QR Code scanner nativo

---

## 7. Requisitos Não Funcionais

| Requisito | Meta |
|---|---|
| Disponibilidade | 99.9% uptime |
| Latência de API | < 300ms (p95) |
| Segurança | OWASP Top 10 mitigado |
| Conformidade | LGPD (dados pessoais protegidos) |
| Escalabilidade | Stateless backend (horizontal scaling) |
| Auditoria | Todos os eventos financeiros logados com imutabilidade |

---

## 8. Diferenciais do JotaBank

1. **Transparência total** — extrato sempre em tempo real
2. **Zero tarifas** — conta e cartão sem custos ocultos
3. **Cashback real** — % devolvido diretamente na conta
4. **Cofrinhos** — metas de poupança dentro do app
5. **Pix 24/7** — com confirmação instantânea
6. **Interface clean** — UX minimalista, dark mode nativo

---

## 9. Próximos Passos

### ✅ Concluído
- Repositório `jotabank-frontend` criado e commitado
- Layout base Angular (sidebar, header, design system dark mode)
- Dashboard com saldo, atalhos e extrato mock
- Telas de Login e Cadastro com validação
- AuthService, AuthGuard e interceptor JWT

---

### ⏭️ PRÓXIMO PASSO — Criar o backend

**O que fazer:**

1. Criar a pasta `jotabank-backend` com Spring Boot Initializr:
   - Dependências: Spring Web, Spring Security, Spring Data JPA, PostgreSQL Driver, Spring Boot DevTools, Lombok, Validation
   - Java 21 · Maven · Packaging JAR

2. Criar `docker-compose.yml` na raiz do projeto com:
   - PostgreSQL 16 (porta 5432)
   - Redis 7 (porta 6379)

3. Implementar o módulo `auth/`:
   - `POST /api/v1/auth/signup` — cadastro com CPF, nome, e-mail, senha
   - `POST /api/v1/auth/login` — retorna `accessToken` + `refreshToken` + dados do usuário

4. Testar a integração: rodar o backend + subir o Angular e fazer login de verdade

---

### Backlog (depois do backend)
- Conta digital (saldo e extrato reais via API)
- Pix básico entre contas internas
- Cartão virtual
- Fatura

---

*Documento criado em 2026-06-27 — JotaBank v0.1 | Atualizado em 2026-06-28 — v0.2 (frontend MVP base)*
