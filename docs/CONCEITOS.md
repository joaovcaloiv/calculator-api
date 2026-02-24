# Guia Completo de Conceitos - Calculator API

> Este documento organiza TODOS os conceitos discutidos, seguindo uma ordem lógica de aprendizado:
> do mais fundamental ao mais avançado. Cada conceito é explicado em 3 níveis de profundidade.
>
> **Legenda dos níveis:**
> - **Crianca**: Analogia simples que qualquer pessoa entende
> - **Junior**: Terminologia real com exemplos de código
> - **Senior**: Nuances, trade-offs, referências a livros e artigos

---

## Sumário

1. [Fundamentos](#1-fundamentos)
   - 1.1 [Git](#11-git)
   - 1.2 [GitHub](#12-github)
   - 1.3 [Versionamento (SemVer)](#13-versionamento-semver)
2. [O que é uma API](#2-o-que-é-uma-api)
   - 2.1 [API e Protocolo HTTP](#21-api-e-protocolo-http)
   - 2.2 [Endpoints](#22-endpoints)
   - 2.3 [Códigos de Status HTTP](#23-códigos-de-status-http)
3. [Frameworks](#3-frameworks)
4. [Princípios SOLID](#4-princípios-solid)
   - 4.1 [S - Single Responsibility](#41-s---single-responsibility)
   - 4.2 [O - Open/Closed](#42-o---openclosed)
   - 4.3 [L - Liskov Substitution](#43-l---liskov-substitution)
   - 4.4 [I - Interface Segregation](#44-i---interface-segregation)
   - 4.5 [D - Dependency Inversion](#45-d---dependency-inversion)
5. [Padrões Arquiteturais](#5-padrões-arquiteturais)
   - 5.1 [Clean Architecture](#51-clean-architecture)
   - 5.2 [DDD - Domain-Driven Design](#52-ddd---domain-driven-design)
   - 5.3 [Hexagonal Architecture (Ports & Adapters)](#53-hexagonal-architecture-ports--adapters)
   - 5.4 [Como os 3 se complementam](#54-como-os-3-se-complementam)
6. [Design Patterns](#6-design-patterns)
   - 6.1 [Strategy Pattern](#61-strategy-pattern)
   - 6.2 [Factory Pattern](#62-factory-pattern)
   - 6.3 [Dependency Injection (DI)](#63-dependency-injection-di)
7. [Padrões Avançados](#7-padrões-avançados)
   - 7.1 [CQRS](#71-cqrs---command-query-responsibility-segregation)
   - 7.2 [Saga Pattern](#72-saga-pattern)
8. [Tratamento de Erros](#8-tratamento-de-erros)
9. [Testes](#9-testes)
   - 9.1 [Pirâmide de Testes](#91-pirâmide-de-testes)
   - 9.2 [Testes Unitários](#92-testes-unitários)
   - 9.3 [Testes de Integração](#93-testes-de-integração)
   - 9.4 [Testes E2E](#94-testes-e2e-end-to-end)
10. [Documentação da API](#10-documentação-da-api---swaggeropenapi)
11. [Camada de Dados](#11-camada-de-dados)
    - 11.1 [ORM](#111-orm---object-relational-mapping)
    - 11.2 [PostgreSQL e CloudSQL](#112-postgresql-e-cloudsql)
    - 11.3 [BigQuery](#113-bigquery)
    - 11.4 [JDM - JSON Decision Model](#114-jdm---json-decision-model)
12. [Observabilidade (OTEL)](#12-observabilidade---opentelemetry-otel)
    - 12.1 [Logs](#121-logs)
    - 12.2 [Traces](#122-traces)
    - 12.3 [Metrics](#123-metrics)
    - 12.4 [Alerts](#124-alerts)
13. [Infraestrutura](#13-infraestrutura)
    - 13.1 [Docker](#131-docker)
    - 13.2 [Google Cloud Run](#132-google-cloud-run)
    - 13.3 [CI/CD](#133-cicd---continuous-integration--continuous-deployment)
14. [Configuração do Claude Code](#14-configuração-do-claude-code)
15. [Estrutura Final do Projeto](#15-estrutura-final-do-projeto)
16. [Fontes e Referências](#16-fontes-e-referências-bíblias)

---

# 1. FUNDAMENTOS

Antes de construir qualquer coisa, precisamos entender as ferramentas básicas que todo desenvolvedor usa no dia a dia.

## 1.1 Git

### Crianca
Imagina que você está desenhando e quer poder apertar "CTRL+Z" infinitas vezes. O Git é como um **caderno mágico** que guarda TODAS as versões do seu desenho. Se você estragar, volta para qualquer versão anterior.

### Junior
Git é um **sistema de controle de versão distribuído** criado por Linus Torvalds (o mesmo criador do Linux) em 2005. Ele rastreia todas as mudanças feitas nos arquivos do projeto.

**Conceitos-chave:**
- **Repository (repo)**: a pasta do projeto com todo o histórico
- **Commit**: um "snapshot" (foto) do projeto num momento específico
- **Branch**: uma linha paralela de desenvolvimento
- **Merge**: juntar duas branches
- **Stage (add)**: preparar arquivos para o próximo commit
- **HEAD**: ponteiro para o commit atual

**Fluxo básico:**
```bash
git init                          # Cria repositório
git add Sum.ts                    # Prepara arquivo para commit
git commit -m "feat: add sum"     # Salva snapshot com mensagem
git log --oneline                 # Vê histórico resumido
git branch feature/divide         # Cria nova branch
git checkout feature/divide       # Muda para a branch
git merge feature/divide          # Junta branch no branch atual
```

### Senior
Git é um **DAG (Directed Acyclic Graph)** de commits. Cada commit é um objeto identificado por um hash SHA-1 que referencia:
- Seu(s) commit(s) pai(s)
- Uma **tree** (snapshot do sistema de arquivos)
- Metadados (autor, data, mensagem)

O modelo de dados armazena **4 tipos de objetos**: blobs (conteúdo), trees (diretórios), commits e tags. Tudo é content-addressable (endereçado pelo hash do conteúdo). Branches são simplesmente ponteiros móveis para commits.

**Estratégias de branching:**

| Estratégia | Quando usar | Complexidade |
|-----------|------------|--------------|
| **Trunk-Based** | CI/CD, times ágeis, SaaS | Baixa |
| **GitHub Flow** | Open source, projetos simples | Baixa |
| **GitFlow** | Releases planejadas, compliance | Alta |

**Referência**: Pro Git (Scott Chacon) - https://git-scm.com/book

---

## 1.2 GitHub

### Crianca
Se o Git é o caderno mágico, o **GitHub é a estante na nuvem** onde você guarda o caderno para que outras pessoas possam ver, copiar, e ajudar no seu desenho.

### Junior
GitHub é uma **plataforma online** que hospeda repositórios Git e adiciona funcionalidades colaborativas:

| Funcionalidade | O que faz |
|---------------|-----------|
| **Pull Request (PR)** | "Fiz essas mudanças, podem revisar?" |
| **Issues** | Lista de tarefas, bugs, features |
| **Actions** | Automação de CI/CD |
| **Code Review** | Revisão de código com comentários |
| **Projects** | Kanban para gerenciamento |

### Senior
GitHub é uma plataforma completa de **DevOps**: hosting Git, CI/CD (Actions), segurança (Dependabot, secret scanning, code scanning), registry de pacotes/containers (Packages, GHCR), dev environments (Codespaces), e AI (Copilot). Para nosso projeto, usaremos principalmente **Actions** para CI/CD e **Pull Requests** para code review.

---

## 1.3 Versionamento (SemVer)

### Crianca
Quando você faz a versão 1 do desenho, depois a versão 2 com mais cores, e a versão 3 com purpurina... isso é versionamento! Cada versão tem um número que conta a história das mudanças.

### Junior
**Semantic Versioning (SemVer)** usa o formato `MAJOR.MINOR.PATCH`:

```
v1.2.3
 │ │ └── PATCH: correção de bug (não quebra nada)
 │ └──── MINOR: nova funcionalidade (não quebra nada)
 └────── MAJOR: mudança que QUEBRA compatibilidade
```

Exemplos:
- `1.0.0` → `1.0.1`: corrigiu um bug na divisão
- `1.0.1` → `1.1.0`: adicionou operação de potência
- `1.1.0` → `2.0.0`: mudou o formato da resposta da API (quebra clientes existentes)

### Senior
SemVer combina com **Conventional Commits** para automação total:

```
feat: add power operation          → incrementa MINOR (1.1.0 → 1.2.0)
fix: handle negative zero          → incrementa PATCH (1.2.0 → 1.2.1)
feat!: change API response format  → incrementa MAJOR (1.2.1 → 2.0.0)
```

Ferramentas como `semantic-release` automatizam: leem commits → calculam versão → geram changelog → criam tag/release. Os tipos de commit seguem a especificação **Conventional Commits**:

| Tipo | Significado | Impacto SemVer |
|------|------------|----------------|
| `feat` | Nova funcionalidade | MINOR |
| `fix` | Correção de bug | PATCH |
| `docs` | Documentação | Nenhum |
| `refactor` | Reestruturação sem mudar comportamento | Nenhum |
| `test` | Adição/correção de testes | Nenhum |
| `ci` | Configuração de CI/CD | Nenhum |
| `chore` | Manutenção | Nenhum |
| `feat!` ou `BREAKING CHANGE:` | Mudança que quebra | MAJOR |

**Referência**: https://semver.org/ e https://www.conventionalcommits.org/

---

# 2. O QUE É UMA API

## 2.1 API e Protocolo HTTP

### Crianca
Imagina que você está num restaurante. Você (cliente) quer comida, mas não pode entrar na cozinha. Então o **garçom** leva seu pedido para a cozinha e traz a comida de volta. A **API é o garçom**. Ela é a ponte entre quem pede e quem faz.

### Junior
API significa **Application Programming Interface** — um **contrato** que define:
- **O que você pode pedir** (quais operações estão disponíveis)
- **Como deve pedir** (formato dos dados de entrada)
- **O que vai receber** (formato da resposta)

Vamos criar uma **API REST** (Representational State Transfer), que usa o protocolo **HTTP** — o mesmo que seu navegador usa. O HTTP tem **métodos (verbos)**:

| Verbo | Significado | Analogia | Nosso projeto |
|-------|-----------|----------|---------------|
| `GET` | Buscar dados | "Mostra o cardápio" | Buscar histórico |
| `POST` | Enviar/criar dados | "Quero esse prato" | Calcular operação |
| `PUT` | Atualizar tudo | "Troca todo o pedido" | — |
| `PATCH` | Atualizar parte | "Troca só a bebida" | — |
| `DELETE` | Remover | "Cancela o pedido" | — |

### Senior
REST é um **estilo arquitetural** definido por Roy Fielding em sua tese de doutorado (2000). Não é um protocolo, é um conjunto de **constraints**: client-server, stateless, cacheable, layered system, uniform interface, e code-on-demand (opcional).

Na prática, uma API REST bem feita segue o **Richardson Maturity Model**:
- **Nível 0**: Um endpoint para tudo (XML-RPC style)
- **Nível 1**: Múltiplos recursos (endpoints distintos)
- **Nível 2**: Verbos HTTP corretos + status codes
- **Nível 3**: HATEOAS (links de navegação nas respostas)

Nosso projeto operará no Nível 2, que é o padrão da indústria.

---

## 2.2 Endpoints

### Crianca
Se a API é o garçom, o **endpoint** é o **balcão específico** onde você faz o pedido. Tem o balcão de pizza, o balcão de suco, o balcão de sobremesa. Cada um atende um tipo de pedido.

### Junior
Um endpoint é um **endereço (URL) + método HTTP** que executa uma operação específica:

```
POST /api/v1/calculator/sum         → Soma
POST /api/v1/calculator/subtract    → Subtração
POST /api/v1/calculator/multiply    → Multiplicação
POST /api/v1/calculator/divide      → Divisão
GET  /health                        → Verificação de saúde do servidor
```

Quando o usuário faz uma requisição:
```
POST /api/v1/calculator/sum
Content-Type: application/json

{ "a": 10, "b": 5 }
```

O servidor responde:
```json
{
  "status": "success",
  "data": {
    "operation": "sum",
    "a": 10,
    "b": 5,
    "result": 15
  }
}
```

### Senior
A convenção de URL segue: `/api/v{versão}/{recurso}/{ação}`. O versionamento na URL (`v1`) permite evoluir a API sem quebrar clientes existentes. Cada endpoint da calculadora é um `POST` porque estamos **enviando dados** para processamento (não estamos criando um recurso persistente, mas a semântica de "enviar dados para processamento" se encaixa melhor no POST que no GET, onde dados iriam na query string).

---

## 2.3 Códigos de Status HTTP

### Crianca
Quando você pede algo no restaurante, o garçom pode dizer: "Aqui está!" (tudo certo), "Não entendi seu pedido" (pedido errado), ou "A cozinha pegou fogo" (problema no servidor). Os códigos de status são essas respostas padronizadas.

### Junior

| Faixa | Significado | Exemplos |
|-------|-----------|----------|
| **2xx** | Sucesso | `200 OK`, `201 Created` |
| **4xx** | Erro do cliente | `400 Bad Request`, `404 Not Found`, `422 Unprocessable Entity` |
| **5xx** | Erro do servidor | `500 Internal Server Error`, `503 Service Unavailable` |

**Na nossa calculadora:**

| Situação | Código | Quando |
|----------|--------|--------|
| Cálculo deu certo | `200` | `5 + 3 = 8` |
| Input inválido | `400` | Enviou `"abc"` em vez de número |
| Regra de negócio violada | `422` | Dividiu por zero |
| Bug no servidor | `500` | Erro inesperado |

### Senior
A escolha entre `400` e `422` é intencional: `400 Bad Request` indica que o **formato** da requisição é inválido (não é JSON, campo faltando, tipo errado). `422 Unprocessable Entity` indica que o formato é válido mas o **conteúdo** viola uma regra de negócio (divisão por zero — os dados são números válidos, mas a operação é impossível). Essa distinção ajuda o cliente a entender SE o erro é de formatação (corrija o formato) ou de lógica (corrija os valores).

---

# 3. FRAMEWORKS

### Crianca
Imagina que você quer construir uma casa. Você pode juntar tijolo por tijolo do zero... OU pode usar uma **estrutura de metal pronta** e só preencher com as paredes. O framework é essa estrutura pronta que facilita a construção.

### Junior
Um framework é um **conjunto de ferramentas e convenções** que facilita o desenvolvimento. No nosso projeto, usaremos **Express.js** como framework HTTP:

```typescript
import express from 'express';

const app = express();
app.use(express.json()); // Middleware que parseia JSON

// Rota (endpoint)
app.post('/api/v1/calculator/sum', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: a + b });
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
```

O Express cuida de: receber requisições HTTP, rotear para o handler correto, processar middlewares (validação, logs, erros), e enviar respostas.

### Senior
**Framework vs Library**: um framework chama SEU código (Inversion of Control — o framework controla o fluxo); uma library é chamada PELO seu código (você controla). Express é **minimalista/unopinionated** — não impõe estrutura de pastas nem padrões. Isso é ideal para DDD, pois nós definimos a arquitetura. Frameworks mais opinados como **NestJS** impõem decorators e DI automática, o que pode conflitar com a pureza do DDD.

Alternativas ao Express:
- **Fastify**: ~2x mais rápido, schema-based validation, excelente para APIs
- **Hono**: ultra-leve, edge-ready, excelente para serverless
- **NestJS**: framework full-featured com DI automática (usa Express ou Fastify por baixo)

Escolhemos Express pela simplicidade e ubiquidade para fins educacionais.

---

# 4. PRINCÍPIOS SOLID

SOLID são 5 princípios de design orientado a objetos que, quando seguidos, produzem código fácil de manter, testar e estender. Foram compilados por **Robert C. Martin (Uncle Bob)**.

## 4.1 S - Single Responsibility

> *"Uma classe deve ter apenas um motivo para mudar."*

### Crianca
Cada pessoa na família tem UMA tarefa. Mamãe cozinha, papai limpa, você estuda. Ninguém faz tudo sozinho.

### Junior
Cada classe/módulo faz UMA coisa:

```typescript
// RUIM: faz cálculo, log e persistência
class BadCalculator {
  calculate(a: number, b: number): number {
    const result = a + b;
    console.log(`${a} + ${b} = ${result}`);           // log
    fs.writeFileSync('history.txt', `${result}\n`);    // persistência
    return result;
  }
}

// BOM: cada um com sua responsabilidade
class SumOperation {
  execute(a: number, b: number): number { return a + b; }
}

class Logger {
  info(message: string): void { console.log(message); }
}

class HistoryRepository {
  save(entry: string): void { /* salva no banco */ }
}
```

### Senior
**Aplicado na calculadora:**
- `SumOperation`: só executa a matemática (regra de negócio)
- `SumUseCase`: só orquestra o fluxo (aplicação)
- `CalculatorController`: só traduz HTTP ↔ dados (apresentação)
- `ErrorHandler`: só formata erros para o cliente (apresentação)
- `Logger`: só registra eventos (infraestrutura)

Se a forma de logar mudar (de console para Pino), só `Logger` muda. Se a fórmula mudar, só `SumOperation` muda. **Um motivo para mudar** = uma responsabilidade.

---

## 4.2 O - Open/Closed

> *"Entidades de software devem ser abertas para extensão, mas fechadas para modificação."*

### Crianca
Imagina um controle de TV que você pode adicionar novos botões SEM desmontar ele. Nunca precisa abrir o controle — só encaixa um botão novo.

### Junior
Para adicionar potência (^) à calculadora, **não precisamos modificar nenhum código existente**:

```typescript
// Interface comum (fechada para modificação)
interface IOperationStrategy {
  execute(a: number, b: number): number;
}

// Implementações existentes (não mudam!)
class SumOperation implements IOperationStrategy { /* ... */ }
class DivideOperation implements IOperationStrategy { /* ... */ }

// EXTENSÃO: só cria uma nova classe!
class PowerOperation implements IOperationStrategy {
  execute(a: number, b: number): number { return Math.pow(a, b); }
}
```

### Senior
O mecanismo que habilita OCP aqui é o **Strategy Pattern** combinado com **Factory Pattern**. A `OperationStrategyFactory` mantém um `Map<string, IOperationStrategy>` e oferece `register()` para adicionar novas strategies. Nenhuma classe existente é aberta ou modificada. Isso é o que Uncle Bob chama de "o objetivo da arquitetura orientada a objetos".

---

## 4.3 L - Liskov Substitution

> *"Subtipos devem ser substituíveis por seus tipos base sem quebrar o comportamento."*

### Crianca
Se você pede um animal de estimação e ganha um gato, ele deve fazer tudo que "animal" faz: comer, dormir, fazer barulho. Se ganha um peixe que não caminha, e alguém espera que ele caminhe, temos um problema.

### Junior
Toda strategy de operação deve ser intercambiável:

```typescript
function calculate(strategy: IOperationStrategy, a: number, b: number): number {
  return strategy.execute(a, b);  // Funciona com QUALQUER strategy
}

calculate(new SumOperation(), 5, 3);     // ✅ 8
calculate(new DivideOperation(), 10, 2); // ✅ 5
calculate(new PowerOperation(), 2, 3);   // ✅ 8
```

Se `SqrtOperation` só aceita 1 argumento mas a interface exige 2, ela **viola Liskov** — não pode substituir as outras.

### Senior
LSP se manifesta em contratos implícitos: pré-condições não devem ser fortalecidas, pós-condições não devem ser enfraquecidas, e invariantes devem ser mantidas. No nosso caso, toda `IOperationStrategy` aceita dois números finitos e retorna um número finito (ou lança um `DomainError` documentado). Qualquer implementação que viole esse contrato quebra LSP.

---

## 4.4 I - Interface Segregation

> *"Nenhum cliente deve ser forçado a depender de interfaces que não usa."*

### Crianca
Um controle de TV para criança não precisa ter botão de configurações avançadas. Só os botões que ela precisa.

### Junior
```typescript
// RUIM: interface "gorda"
interface IBadCalculator {
  sum(a: number, b: number): number;
  divide(a: number, b: number): number;
  saveHistory(calc: object): void;     // Nem todo mundo precisa disso
  exportToCsv(): string;               // Nem todo mundo precisa disso
}

// BOM: interfaces focadas
interface IOperationStrategy {
  execute(a: number, b: number): number;
}

interface ICalculationRepository {
  save(calc: Calculation): Promise<void>;
  findAll(): Promise<Calculation[]>;
}
```

### Senior
Cada interface deve representar um **papel** (role interface). Na nossa arquitetura: `IOperationStrategy` tem apenas `execute()` e `validate()`. Se precisarmos de `getSymbol()`, avaliamos se TODAS as implementações precisam — se não, criamos uma interface separada `IDescribableOperation`.

---

## 4.5 D - Dependency Inversion

> *"Módulos de alto nível não devem depender de módulos de baixo nível. Ambos devem depender de abstrações."*

### Crianca
Você não compra uma lâmpada que só funciona em UMA tomada. Você compra uma lâmpada padrão que funciona em QUALQUER tomada.

### Junior
```typescript
// RUIM: depende da implementação concreta
class DivideUseCase {
  private repo = new PostgresRepository(); // Preso ao Postgres!
}

// BOM: depende da abstração (interface)
class DivideUseCase {
  constructor(private repo: ICalculationRepository) {} // Aceita qualquer implementação!
}
```

No `main.ts` (Composition Root) é onde decidimos qual implementação usar:
```typescript
const repo = new InMemoryRepository();   // Para desenvolvimento
// const repo = new PostgresRepository(); // Para produção
const useCase = new DivideUseCase(repo);
```

### Senior
DIP é o princípio que **habilita** Clean Architecture e Hexagonal Architecture. O domínio define interfaces (ports). A infraestrutura implementa (adapters). No `main.ts`, o Composition Root resolve todas as dependências. Isso permite: testar com repositório em memória, desenvolver sem banco real, e trocar PostgreSQL por MongoDB alterando UMA linha.

---

# 5. PADRÕES ARQUITETURAIS

Os três padrões a seguir se complementam. Pense neles como lentes diferentes para o mesmo problema: como organizar código de forma que o domínio (regras de negócio) fique protegido.

## 5.1 Clean Architecture

### Crianca
Imagina uma cebola. Ela tem camadas — a parte mais importante está no **centro** (o coração). As camadas de fora protegem o centro. Clean Architecture é organizar seu código como uma cebola.

### Junior
Criada por **Robert C. Martin (Uncle Bob)**. A regra principal: **dependências sempre apontam para dentro**.

```
┌──────────────────────────────────────────────┐
│  Frameworks & Drivers (Express, Drizzle)     │  ← Camada mais EXTERNA
│  ┌──────────────────────────────────────┐    │
│  │  Interface Adapters (Controllers)     │    │
│  │  ┌──────────────────────────────┐     │    │
│  │  │  Use Cases (Casos de Uso)    │     │    │
│  │  │  ┌──────────────────────┐    │     │    │
│  │  │  │  Entities (Domínio)  │    │     │    │  ← Camada mais INTERNA
│  │  │  └──────────────────────┘    │     │    │
│  │  └──────────────────────────────┘     │    │
│  └──────────────────────────────────────┘    │
└──────────────────────────────────────────────┘
```

As Entities (regras de negócio) **nunca sabem** que Express existe. Se amanhã trocarmos Express por Fastify, o domínio não muda.

### Senior
Clean Architecture define 4 camadas concêntricas:
1. **Entities**: regras de negócio independentes da aplicação
2. **Use Cases**: orquestração específica da aplicação
3. **Interface Adapters**: controllers, presenters, gateways
4. **Frameworks & Drivers**: Express, Drizzle, etc.

A **Dependency Rule** é absoluta: código interno NUNCA referencia código externo. A comunicação usa **Dependency Inversion**: a camada interna define a interface, a externa implementa.

**Referência**: "Clean Architecture: A Craftsman's Guide to Software Structure and Design" — Robert C. Martin (2017)

---

## 5.2 DDD - Domain-Driven Design

### Crianca
Imagina que você está construindo um jogo. Antes de programar, você primeiro **entende as regras do jogo**: como ganhar pontos, como perder vidas, o que cada personagem faz. DDD é isso: primeiro entender as regras, depois programar.

### Junior
Filosofia criada por **Eric Evans** (livro de 2003). Ideias centrais:

**Linguagem Ubíqua (Ubiquitous Language)**: todos usam os mesmos termos.
Na nossa calculadora: `Operand` (operando), `Operation` (operação), `Result` (resultado), `DivisionByZero` (divisão por zero).

**Padrões Táticos** (blocos de construção):

| Padrão | O que é | Exemplo na calculadora |
|--------|---------|----------------------|
| **Entity** | Objeto com identidade única | `Calculation` (tem ID, criado em data X) |
| **Value Object** | Objeto definido pelo valor, imutável | `Operand` (valida que é número finito) |
| **Domain Error** | Erro que faz parte das regras | `DivisionByZeroError` |
| **Repository** | Interface de acesso a dados | `ICalculationRepository` |
| **Domain Event** | "Algo importante aconteceu" | `CalculationPerformedEvent` |
| **Factory** | Cria objetos complexos | `OperationStrategyFactory` |

### Senior
**Padrões Estratégicos** (para sistemas maiores):
- **Bounded Context**: cada área do sistema tem seu "território" e sua linguagem
- **Context Map**: como os contextos se relacionam (Customer/Supplier, ACL, Conformist)
- **Data Ownership**: cada contexto é dono exclusivo dos seus dados

Na calculadora simples usamos patterns táticos. Em um sistema maior (calculadora + histórico + quotas + billing), cada um seria um Bounded Context com seu próprio modelo de domínio.

**A regra mais importante do DDD**: a camada de domínio **NUNCA** importa de framework, banco de dados, ou qualquer detalhe técnico. Ela é pura lógica de negócio.

**Referência**: "Domain-Driven Design: Tackling Complexity in the Heart of Software" — Eric Evans (2003)

---

## 5.3 Hexagonal Architecture (Ports & Adapters)

### Crianca
Imagina que sua casa tem **tomadas** (ports) na parede. Você pode ligar um ventilador, um computador, ou uma TV — qualquer coisa que tenha o **plugue certo** (adapter). A casa não precisa saber o que está ligado.

### Junior
Criada por **Alistair Cockburn**. O código do negócio fica no centro. Ao redor:
- **Ports** (interfaces): definem O QUE o sistema precisa
- **Adapters** (implementações): definem COMO é feito

```typescript
// PORT (na camada domain): define O QUE
interface ICalculationRepository {
  save(calc: Calculation): Promise<void>;
}

// ADAPTER (na camada infrastructure): define COMO
class InMemoryCalculationRepository implements ICalculationRepository {
  private store: Map<string, Calculation> = new Map();
  async save(calc: Calculation): Promise<void> {
    this.store.set(calc.id, calc);
  }
}

// Outro ADAPTER para o MESMO PORT:
class PostgresCalculationRepository implements ICalculationRepository {
  async save(calc: Calculation): Promise<void> {
    await db.insert(calculations).values(/* ... */);
  }
}
```

### Senior
Ports se dividem em dois tipos:

| Tipo | Direção | Exemplo |
|------|---------|---------|
| **Driving (Primário)** | Mundo externo → Aplicação | Controller chama Use Case |
| **Driven (Secundário)** | Aplicação → Mundo externo | Use Case chama Repository |

A troca de PostgreSQL para MongoDB requer **ZERO** alteração no domínio — apenas um novo adapter que implementa a mesma interface.

**Referência**: "Hexagonal Architecture" — Alistair Cockburn (2005)

---

## 5.4 Como os 3 se complementam

```
Clean Architecture → ESTRUTURA (camadas concêntricas, dependency rule)
DDD                → MODELAGEM (entities, value objects, domain errors)
Hexagonal          → MECANISMO (ports para desacoplar, adapters para implementar)
```

Juntos:
```
┌────────────────────────────────────────────────────────┐
│  PRESENTATION (Driving Adapters)                       │
│  Controllers traduzem HTTP → DTOs                      │
├───────────────────────┬────────────────────────────────┤
│  APPLICATION          │                                │
│  Use Cases orquestram │  Definem Driven Ports          │
├───────────────────────┴────────────────────────────────┤
│  DOMAIN (centro)                                       │
│  Entities, Value Objects, Domain Errors, Strategies    │
│  Repository Interfaces (Ports)                         │
│  *** NÃO DEPENDE DE NADA EXTERNO ***                  │
├────────────────────────────────────────────────────────┤
│  INFRASTRUCTURE (Driven Adapters)                      │
│  Implementa as interfaces do Domain                    │
│  Express config, Drizzle repos, Pino logger            │
└────────────────────────────────────────────────────────┘

Fluxo de dependência:
  Presentation → Application → Domain ← Infrastructure
```

---

# 6. DESIGN PATTERNS

Patterns são soluções comprovadas para problemas recorrentes. Aqui estão os 3 mais importantes para nosso projeto.

## 6.1 Strategy Pattern

### Crianca
Imagina que você pode ir para escola de ônibus, de carro, ou a pé. São **estratégias** diferentes para chegar no mesmo lugar. Você escolhe qual usar dependendo do dia.

### Junior
Define uma família de algoritmos intercambiáveis:

```typescript
// A interface que todas as operações seguem
interface IOperationStrategy {
  execute(a: number, b: number): number;
  validate(a: number, b: number): void;
}

// Cada operação é uma estratégia
class SumOperation implements IOperationStrategy {
  validate(): void { /* soma sempre válida para finitos */ }
  execute(a: number, b: number): number { return a + b; }
}

class DivideOperation implements IOperationStrategy {
  validate(a: number, b: number): void {
    if (b === 0) throw new DivisionByZeroError();
  }
  execute(a: number, b: number): number {
    this.validate(a, b);
    return a / b;
  }
}
```

### Senior
Strategy é o coração do OCP na calculadora. O Context (Use Case) delega para a Strategy sem saber qual implementação está rodando. Adicionar `ModuloOperation`, `PowerOperation`, `SqrtOperation` não altera nenhuma classe existente.

**Referência**: "Design Patterns: Elements of Reusable Object-Oriented Software" — Gang of Four (1994)

---

## 6.2 Factory Pattern

### Crianca
Imagina uma máquina de sorvete. Você aperta "chocolate" e sai sorvete de chocolate. Aperta "morango" e sai de morango. A máquina sabe criar cada tipo — você só pede.

### Junior
```typescript
class OperationStrategyFactory {
  private static strategies = new Map<string, IOperationStrategy>([
    ['sum', new SumOperation()],
    ['subtract', new SubtractOperation()],
    ['multiply', new MultiplyOperation()],
    ['divide', new DivideOperation()],
  ]);

  static create(operation: string): IOperationStrategy {
    const strategy = this.strategies.get(operation);
    if (!strategy) throw new UnsupportedOperationError(operation);
    return strategy;
  }

  // Extensível: registra novas operações sem modificar a factory
  static register(name: string, strategy: IOperationStrategy): void {
    this.strategies.set(name, strategy);
  }
}

// Uso:
const strategy = OperationStrategyFactory.create('divide');
const result = strategy.execute(10, 2); // 5
```

### Senior
A Factory encapsula a lógica de criação, desacopla o cliente (use case) da implementação concreta, e respeita OCP via `register()`. Em sistemas maiores, pode evoluir para **Abstract Factory** (famílias de objetos relacionados).

---

## 6.3 Dependency Injection (DI)

### Crianca
Imagina que você monta um robô. Em vez de colar as peças, você **encaixa**. Assim pode trocar o braço por outro diferente quando quiser. DI é montar o programa com peças encaixáveis.

### Junior
Em vez de uma classe criar suas dependências, ela **recebe de fora**:

```typescript
// SEM DI (ruim — preso à implementação):
class DivideUseCase {
  private repo = new PostgresRepository();  // Acoplado!
}

// COM DI (bom — aceita qualquer implementação):
class DivideUseCase {
  constructor(private repo: ICalculationRepository) {}  // Flexível!
}
```

### Senior
Usaremos o **Composition Root pattern** no `main.ts`:

```typescript
// main.ts — O ÚNICO lugar que conhece TODAS as implementações concretas
function bootstrap() {
  // 1. Infraestrutura
  const repo = new InMemoryCalculationRepository();
  const logger = new PinoLogger();

  // 2. Use Cases (recebem abstrações)
  const sumUseCase = new SumUseCase(repo, logger);
  const divideUseCase = new DivideUseCase(repo, logger);

  // 3. Controllers (recebem use cases)
  const controller = new CalculatorController(sumUseCase, divideUseCase);

  // 4. Servidor
  const app = createServer(controller);
  return app;
}
```

Isso é mais simples e explícito que containers automáticos (tsyringe, InversifyJS). Para projetos educacionais e de tamanho médio, DI manual é preferível.

---

# 7. PADRÕES AVANÇADOS

Esses padrões são mais complexos e se aplicam a sistemas maiores. Na calculadora, usaremos versões simplificadas para fins educacionais.

## 7.1 CQRS - Command Query Responsibility Segregation

### Crianca
Imagina duas filas no correio: uma para **enviar** cartas e outra para **receber** cartas. São separadas porque cada uma funciona melhor assim.

### Junior
- **Command** = operação que **modifica** dados (`POST /calculator/sum` → calcula e salva)
- **Query** = operação que **lê** dados (`GET /calculator/history` → busca histórico)
- CQRS **separa os modelos** de leitura e escrita

```typescript
// Command (escrita)
class PerformCalculationCommand {
  constructor(
    public readonly a: number,
    public readonly operator: string,
    public readonly b: number,
  ) {}
}

// Query (leitura)
class GetCalculationHistoryQuery {
  constructor(
    public readonly page: number = 1,
    public readonly limit: number = 20,
  ) {}
}
```

### Senior
CQRS permite otimizar leitura e escrita independentemente. O write model pode usar PostgreSQL normalizado (otimizado para consistência), enquanto o read model pode usar views materializadas ou cache (otimizado para velocidade). Para a calculadora, usaremos uma versão simplificada — a separação conceitual entre Commands e Queries nos Use Cases, sem bancos separados.

**Referência**: Greg Young — "CQRS Documents" (2010), Martin Fowler — https://martinfowler.com/bliki/CQRS.html

---

## 7.2 Saga Pattern

### Crianca
Imagina que você está fazendo um bolo. Passo 1: mistura. Passo 2: forno. Passo 3: cobertura. Se no passo 3 a cobertura estraga, você precisa **desfazer tudo** — tirar do forno, desmanchar a massa. Saga é ter um plano de "desfazer" para cada passo.

### Junior
Saga gerencia **transações que envolvem múltiplos passos** onde, se um falhar, os anteriores precisam ser desfeitos (compensados):

```
Passo 1: Calcular  ──(ok)──> Passo 2: Salvar no DB  ──(ok)──> Passo 3: Salvar no BigQuery
                                                                         │
                                                                    (FALHOU!)
                                                                         │
                                                              Compensar Passo 2: Apagar do DB
                                                              Compensar Passo 1: (nada a desfazer)
```

Dois tipos:
- **Choreography**: cada serviço reage a eventos (mais desacoplado)
- **Orchestration**: um coordenador central dirige tudo (mais fácil de debugar)

### Senior
Na calculadora simples, Saga seria overkill. Mas se tivéssemos: calcular → salvar no PostgreSQL → enviar para BigQuery → notificar usuário, aí faz sentido. O Orchestrator mantém o estado da saga e executa compensações em ordem reversa se qualquer passo falhar.

**Referência**: Microsoft — https://learn.microsoft.com/en-us/azure/architecture/patterns/saga

---

# 8. TRATAMENTO DE ERROS

### Crianca
Quando você pede um sorvete de chocolate mas a sorveteria só tem morango, o sorveteiro não te ignora — ele **avisa educadamente**: "Não temos chocolate, quer morango?". Tratar erros é avisar o que deu errado.

### Junior
Existem **dois tipos de erro**:

**1. Erros de domínio (esperados)** — fazem parte das regras de negócio:
```typescript
// Hierarquia de erros do domínio
class DomainError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

class DivisionByZeroError extends DomainError {
  constructor() {
    super('DIVISION_BY_ZERO', 'Cannot divide by zero');
  }
}

class InvalidOperandError extends DomainError {
  constructor(value: unknown) {
    super('INVALID_OPERAND', `"${value}" is not a valid number`);
  }
}

class OverflowError extends DomainError {
  constructor() {
    super('OVERFLOW', 'Result exceeds safe number range');
  }
}
```

**2. Erros de infraestrutura (inesperados)** — bugs, servidor caiu, memória esgotou.

**Formato da resposta de erro na API:**
```json
{
  "status": "error",
  "code": "DIVISION_BY_ZERO",
  "message": "Cannot divide by zero",
  "details": {
    "field": "b",
    "value": 0
  }
}
```

### Senior
O **Error Handler Middleware** (na camada de Presentation) é responsável por traduzir erros do domínio em respostas HTTP:

```typescript
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
  if (err instanceof DomainError) {
    // Erro de domínio → resposta estruturada
    const statusCode = err instanceof InvalidOperandError ? 400 : 422;
    res.status(statusCode).json({
      status: 'error',
      code: err.code,
      message: err.message,
    });
  } else {
    // Erro inesperado → log completo + resposta genérica
    logger.error({ err }, 'Unexpected error');
    res.status(500).json({
      status: 'error',
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred',
    });
  }
}
```

**Regras críticas:**
- NUNCA expor stack traces na resposta da API
- NUNCA usar `Error` genérico para regras de negócio
- SEMPRE logar erros inesperados com contexto completo
- SEMPRE retornar erros estruturados, nunca texto puro

---

# 9. TESTES

## 9.1 Pirâmide de Testes

### Crianca
Imagina que você construiu um castelo de LEGO:
1. Primeiro verifica cada **pecinha** separada (unitário)
2. Depois encaixa **grupos de peças** e verifica (integração)
3. Por fim, olha o **castelo inteiro** (E2E)

### Junior
A pirâmide define quantos testes de cada tipo ter:

```
        /\
       /  \       E2E (~10%) — Lentos, caros, poucos
      /----\
     /      \     Integração (~20%) — Médios
    /--------\
   /          \   Unitários (~70%) — Rápidos, baratos, muitos
  /____________\
```

### Senior
Framework escolhido: **Vitest** (3-28x mais rápido que Jest, suporte nativo a TypeScript/ESM, API compatível com Jest). Convenção de arquivos: testes co-localizados com o fonte (`Sum.ts` → `Sum.spec.ts`).

---

## 9.2 Testes Unitários

### Crianca
Você pega UMA peça de LEGO e verifica se ela encaixa certinho. Só aquela peça, isolada.

### Junior
Testa UMA unidade de código de forma **isolada**:

```typescript
describe('DivideOperation', () => {
  const divide = new DivideOperation();

  // Arrange, Act, Assert (AAA pattern)
  it('should divide 10 by 2 and return 5', () => {
    // Arrange
    const a = 10, b = 2;
    // Act
    const result = divide.execute(a, b);
    // Assert
    expect(result).toBe(5);
  });

  it('should throw DivisionByZeroError when b is 0', () => {
    expect(() => divide.execute(10, 0)).toThrow(DivisionByZeroError);
  });

  it('should handle negative numbers', () => {
    expect(divide.execute(-10, 2)).toBe(-5);
  });

  it('should handle decimal results', () => {
    expect(divide.execute(10, 3)).toBeCloseTo(3.333, 3);
  });
});
```

### Senior
Testes unitários devem ser **FIRST**: Fast, Independent, Repeatable, Self-validating, Timely. No DDD, o domínio é testado diretamente (sem mocks). Use cases são testados com repositórios mockados:

```typescript
describe('DivideUseCase', () => {
  it('should execute division and return result', async () => {
    const mockRepo: ICalculationRepository = { save: vi.fn(), /* ... */ };
    const useCase = new DivideUseCase(mockRepo);

    const result = await useCase.execute({ a: 10, b: 2 });

    expect(result.result).toBe(5);
    expect(mockRepo.save).toHaveBeenCalledOnce();
  });
});
```

---

## 9.3 Testes de Integração

### Crianca
Agora você junta VÁRIAS peças de LEGO e verifica se elas funcionam **juntas**.

### Junior
Testa a interação entre componentes — o endpoint HTTP completo:

```typescript
describe('POST /api/v1/calculator/divide', () => {
  it('should return 200 with result', async () => {
    const response = await request(app)
      .post('/api/v1/calculator/divide')
      .send({ a: 10, b: 2 });

    expect(response.status).toBe(200);
    expect(response.body.data.result).toBe(5);
  });

  it('should return 422 for division by zero', async () => {
    const response = await request(app)
      .post('/api/v1/calculator/divide')
      .send({ a: 10, b: 0 });

    expect(response.status).toBe(422);
    expect(response.body.code).toBe('DIVISION_BY_ZERO');
  });

  it('should return 400 for invalid input', async () => {
    const response = await request(app)
      .post('/api/v1/calculator/divide')
      .send({ a: 'abc', b: 2 });

    expect(response.status).toBe(400);
    expect(response.body.code).toBe('INVALID_OPERAND');
  });
});
```

### Senior
Testes de integração verificam que as camadas se comunicam corretamente: Controller → UseCase → Domain → Repository. No CI, usamos containers de serviço (PostgreSQL) para testar com banco real. Usamos **Supertest** para fazer requisições HTTP sem iniciar o servidor em uma porta real.

---

## 9.4 Testes E2E (End-to-End)

### Crianca
Agora você monta o LEGO INTEIRO, liga a bateria, e verifica se o carrinho anda.

### Junior
Testa o sistema COMPLETO, do início ao fim:

```typescript
describe('Calculator API E2E', () => {
  it('should perform calculation, save to history, and retrieve it', async () => {
    // 1. Calcular
    const calcResponse = await request(app)
      .post('/api/v1/calculator/sum')
      .send({ a: 10, b: 5 });
    expect(calcResponse.status).toBe(200);

    // 2. Verificar que foi salvo no histórico
    const historyResponse = await request(app)
      .get('/api/v1/calculator/history');
    expect(historyResponse.body.data).toHaveLength(1);
    expect(historyResponse.body.data[0].result).toBe(15);
  });
});
```

### Senior
E2E são lentos e devem ser **poucos** — focados nos fluxos críticos. Verificam o contrato completo da API. No CI, rodam após unit e integration.

---

# 10. DOCUMENTAÇÃO DA API - Swagger/OpenAPI

### Crianca
Imagina que o restaurante tem um **cardápio interativo** onde você pode ver todos os pratos, os ingredientes, e até **experimentar** antes de pedir de verdade. O Swagger é esse cardápio interativo para a API.

### Junior
**Swagger** (agora **OpenAPI**) gera documentação automática e interativa. Acessando `http://localhost:3000/docs` no navegador, você vê:
- Todas as rotas da API listadas
- O que cada uma espera receber (schema de entrada)
- O que cada uma retorna (schema de resposta + erros)
- Um botão "Try it out" para testar diretamente

Usaremos **swagger-jsdoc** (gera spec a partir de comentários JSDoc) + **swagger-ui-express** (serve a interface visual):

```typescript
/**
 * @openapi
 * /api/v1/calculator/sum:
 *   post:
 *     tags: [Calculator]
 *     summary: Sum two numbers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OperationRequest'
 *     responses:
 *       200:
 *         description: Successful calculation
 *       400:
 *         description: Invalid input
 *       422:
 *         description: Domain rule violation
 */
```

### Senior
OpenAPI 3.0 é o padrão da indústria para documentação de APIs REST. A spec é um arquivo YAML/JSON que descreve todos os endpoints, schemas, autenticação, e exemplos. Ferramentas como Postman, Insomnia e SDKs podem ser gerados automaticamente a partir da spec. Em produção, o Swagger UI deve estar desabilitado ou protegido por autenticação.

---

# 11. CAMADA DE DADOS

## 11.1 ORM - Object-Relational Mapping

### Crianca
Imagina que o banco de dados fala japonês. O ORM é um **tradutor** que traduz do japonês para português e vice-versa, para você não precisar aprender japonês.

### Junior
ORM traduz entre objetos TypeScript e tabelas SQL:

```typescript
// Sem ORM (SQL puro):
const result = await db.query('SELECT * FROM calculations WHERE id = $1', [id]);

// Com ORM (Drizzle):
const result = await db.select().from(calculations).where(eq(calculations.id, id));
```

### Senior
No DDD, o ORM vive na **Infrastructure layer**. Usamos o **Repository Pattern** com **Mappers** para traduzir entre modelos de persistência e entities do domínio, evitando que tipos do ORM "vazem" para o domínio.

**Escolhemos Drizzle por**: tipo-seguro por inferência (sem code generation), SQL-like (transparente), leve (~7.4kb, ideal para Cloud Run serverless), e composição livre (bom para DDD).

| ORM | Abordagem | Ideal para |
|-----|-----------|-----------|
| **Drizzle** | Code-first, SQL-like | Performance, serverless, DDD |
| **Prisma** | Schema-first, DSL própria | DX, migrações, ecossistema |
| **TypeORM** | Decorators, Data Mapper | Projetos legacy, NestJS |

---

## 11.2 PostgreSQL e CloudSQL

### Crianca
Imagina um caderno organizado em tabelas (com linhas e colunas). PostgreSQL é esse caderno super organizado onde o programa guarda informações. CloudSQL é o Google cuidando desse caderno para você.

### Junior
PostgreSQL é um banco de dados **relacional** — dados organizados em tabelas relacionadas. CloudSQL é o PostgreSQL **gerenciado pelo Google**: backup automático, escalabilidade, segurança, tudo cuidado por eles.

### Senior
CloudSQL gerencia HA (failover automático), backups point-in-time, patching, e private IP networking. Conexão do Cloud Run via Unix socket (built-in, recomendado) ou Cloud SQL Connector (IAM-based auth). **Connection pooling é crítico**: Cloud Run pode ter N instâncias, cada uma com pool de 5-10 conexões — monitore o total para não estourar os limites do CloudSQL.

---

## 11.3 BigQuery

### Crianca
Se o PostgreSQL é um caderno de escola, o BigQuery é uma **biblioteca inteira** — consegue guardar e pesquisar BILHÕES de informações em segundos.

### Junior
BigQuery é um **data warehouse** para analytics. Não é para o dia-a-dia da aplicação (isso é o PostgreSQL). É para perguntas como: "Quantas divisões por zero aconteceram no último mês?" ou "Qual operação é mais usada?"

### Senior
BigQuery é columnar, serverless, pay-per-query (por TB scanned). Na arquitetura: Domain Events → streaming inserts para BigQuery → dashboards/analytics em near-real-time.

| | PostgreSQL (CloudSQL) | BigQuery |
|--|----------------------|----------|
| **Uso** | OLTP (transacional) | OLAP (analítico) |
| **Velocidade** | ms (queries indexadas) | segundos (scan de TB) |
| **Escrita** | CRUD individual | Batch/streaming append |
| **Transações** | ACID completo | Limitado |
| **Custo** | Por instância (sempre on) | Por query |

---

## 11.4 JDM - JSON Decision Model

### Crianca
Imagina um livro de "escolha sua aventura". Se o herói tem espada, vai para página 10. Se tem escudo, página 20. JDM é um **livro de regras** que o computador lê para tomar decisões.

### Junior
JDM é o formato de arquivo do **GoRules** (motor de regras de negócio). Permite definir regras como tabelas de decisão em JSON:

```json
{
  "inputs": [{"field": "operator"}, {"field": "b"}],
  "outputs": [{"field": "allowed"}],
  "rules": [
    {"inputs": ["\"divide\"", "0"], "outputs": ["false"]},
    {"inputs": ["\"divide\"", "> 0"], "outputs": ["true"]}
  ]
}
```

### Senior
JDM separa **regras voláteis** do código compilado. No DDD, funciona como Domain Service acessado via interface (port no domínio, adapter GoRules na infra). Útil quando regras mudam sem deploy (pricing, eligibility, fraud detection). O ZEN Engine avalia grafos de decisão com decision tables, expression nodes, e custom functions.

---

# 12. OBSERVABILIDADE - OpenTelemetry (OTEL)

### Crianca
Imagina que seu carro tem um **painel** com velocímetro, marcador de gasolina, e luzinhas que acendem quando algo está errado. OTEL é o painel do seu programa — mostra tudo que está acontecendo por dentro.

### Junior
OpenTelemetry é o padrão da indústria para observabilidade. Tem **3 pilares**:

## 12.1 Logs

**O que é**: Mensagens de texto que o programa escreve.

```typescript
// Com Pino (logger estruturado):
logger.info({ operationId: '123', a: 10, b: 5 }, 'Calculation performed');
// Saída JSON: {"level":"info","operationId":"123","a":10,"b":5,"msg":"Calculation performed"}
```

**Níveis de log:**

| Nível | Quando usar | Exemplo |
|-------|-----------|---------|
| `error` | Operação falhou | "Division by zero attempted" |
| `warn` | Algo inesperado, mas ok | "Very large number input" |
| `info` | Evento de negócio importante | "Calculation performed successfully" |
| `debug` | Info para desenvolvedores | "Strategy factory created DivideOperation" |

### Senior
**Structured logging** (JSON) é obrigatório em produção — permite indexação e busca no Google Cloud Logging. Use **Pino** (5-10x mais rápido que Winston, JSON por padrão, integração nativa com OTel). O **Domain Probe pattern** (Martin Fowler) mantém o domínio limpo: crie uma classe `CalculatorProbe` na infra que fala a linguagem ubíqua do domínio.

---

## 12.2 Traces

**O que é**: Rastreamento do "caminho" que uma requisição faz no sistema.

```
[HTTP Request] ──(2ms)──> [Controller] ──(1ms)──> [UseCase] ──(0.5ms)──> [Operation]
                                                      │
                                                      └──(3ms)──> [Repository.save()]
Total: 6.5ms
```

### Senior
Cada segmento é um **span** com: trace ID, span ID, parent span ID, atributos, eventos e status. Auto-instrumentation do OTel captura Express, HTTP e PG automaticamente. Para lógica custom, crie spans manualmente com `tracer.startActiveSpan()`. Em produção, exporta para Google Cloud Trace.

---

## 12.3 Metrics

**O que é**: Contadores e medidores numéricos.

| Tipo | O que mede | Exemplo |
|------|-----------|---------|
| **Counter** | Total acumulado | Quantas operações foram feitas |
| **Histogram** | Distribuição de valores | Tempo médio de resposta |
| **Gauge** | Valor pontual | Conexões ativas no banco |

### Senior
Siga os métodos **RED** (Rate, Errors, Duration) para APIs e **USE** (Utilization, Saturation, Errors) para infra. Defina métricas como `calculator.operations.total`, `calculator.operations.duration_ms`, `calculator.errors.total{code=DIVISION_BY_ZERO}`.

---

## 12.4 Alerts

**O que é**: "Se algo estiver errado, avisa alguém."

| Alerta | Condição | Ação |
|--------|---------|------|
| Error rate alto | > 5% por 5 min | Email/Slack |
| Latência alta | p99 > 2s por 5 min | Email |
| Serviço caiu | Health check falha | PagerDuty |

### Senior
Alertas são configurados no backend de observabilidade (Google Cloud Monitoring, Grafana). OTel coleta sinais; alertas são regras sobre esses sinais. Evite alert fatigue: alerte apenas sobre condições acionáveis.

---

# 13. INFRAESTRUTURA

## 13.1 Docker

### Crianca
Imagina uma **lancheira**. Tudo que você precisa está dentro: sanduíche, suco, guardanapo. Não importa se está na escola ou no parque — abre a lancheira e está tudo lá. Docker é a lancheira do seu programa.

### Junior
Docker empacota sua aplicação com TUDO (Node.js, dependências, configs) num **container** que roda igual em qualquer lugar.

**Dockerfile** = receita de como montar a lancheira:
```dockerfile
FROM node:20-alpine        # Base: Node.js leve
WORKDIR /app               # Pasta de trabalho
COPY package*.json ./      # Copia dependências
RUN npm ci                 # Instala dependências
COPY . .                   # Copia código
RUN npm run build          # Compila TypeScript
CMD ["node", "dist/main.js"]  # Comando para rodar
```

### Senior
Usamos **multi-stage build** (3 estágios) para otimização:
1. `deps`: instala dependências (camada cacheada se package.json não muda)
2. `build`: compila TypeScript, remove devDependencies
3. `production`: imagem limpa alpine (~150MB vs ~1.2GB), usuário non-root, health check

Práticas de segurança: `USER appuser` (nunca root), `COPY` (nunca `ADD`), tags específicas (`node:20-alpine`, nunca `latest`), scan de vulnerabilidades.

---

## 13.2 Google Cloud Run

### Crianca
Imagina uma barraca de limonada que aparece **magicamente** quando alguém quer limonada e desaparece quando ninguém quer. Você só paga pelos copos que vendeu.

### Junior
Cloud Run pega seu container Docker e roda sem você gerenciar servidor:
- **Scale to zero**: ninguém usando = custo zero
- **Auto-scale**: muita gente = cria mais instâncias
- **HTTPS automático**: certificado TLS grátis
- **Pay-per-use**: paga só pelo tempo de processamento

### Senior
Serverless container platform com revision-based deployments e traffic splitting (canary). Configuração-chave:

| Setting | Dev | Prod |
|---------|-----|------|
| min-instances | 0 (zero-cost) | 1 (sem cold start) |
| max-instances | 3 | 10-100 |
| memory | 256Mi | 512Mi |
| CPU | 1 | 1 |
| concurrency | 80 | 80 |
| startup probe | /health | /health |

Cold start pode ser de 2-5s no primeiro request. `min-instances=1` elimina isso em produção.

---

## 13.3 CI/CD - Continuous Integration / Continuous Deployment

### Crianca
Imagina uma fábrica de brinquedos. Depois que alguém monta um brinquedo, um robô **verifica se está tudo certo** (CI), e se estiver, **coloca na prateleira da loja** automaticamente (CD).

### Junior
```
Push no GitHub
  │
  ▼
┌─────────────┐
│   LINT       │ ← Verifica estilo do código
│ + TYPECHECK  │ ← Verifica tipos TypeScript
└──────┬──────┘
       ▼
┌─────────────┐     ┌──────────────────┐
│ UNIT TESTS  │     │ INTEGRATION TESTS │  ← Rodam em paralelo
└──────┬──────┘     └────────┬─────────┘
       └──────────┬──────────┘
                  ▼
         ┌────────────────┐
         │  BUILD DOCKER  │ ← Constrói imagem
         └───────┬────────┘
                 ▼
         ┌────────────────┐
         │ DEPLOY CLOUD   │ ← Coloca em produção
         │    RUN          │
         └────────────────┘
```

### Senior
Implementado com **GitHub Actions**. Autenticação no GCP via **Workload Identity Federation** (sem chaves de serviço — tokens de curta duração, recomendação oficial do Google). Secrets em runtime via **Google Secret Manager**. Deploy via `google-github-actions/deploy-cloudrun@v2` com startup/liveness probes.

---

# 14. CONFIGURAÇÃO DO CLAUDE CODE

O Claude Code foi configurado com os seguintes componentes:

## CLAUDE.md
Arquivo principal com convenções do projeto: stack, comandos, regras de arquitetura, naming conventions, regras de teste, e checklist de verificação.

## .claude/settings.json
Permissões configuradas: comandos npm/git/docker permitidos automaticamente, leitura de .env bloqueada, comandos destrutivos bloqueados.

## 5 Agentes Especializados (.claude/agents/)

| Agente | Função | Quando usar |
|--------|--------|-------------|
| `ddd-reviewer` | Verifica compliance DDD e dependency rule | Após escrever código de domínio/aplicação |
| `resilience-analyzer` | Analisa erros e edge cases | Após implementar features |
| `solid-checker` | Verifica os 5 princípios SOLID | Após criar/refatorar classes |
| `test-quality-reviewer` | Avalia qualidade dos testes | Após escrever testes |
| `architecture-visualizer` | Gera diagramas ASCII da arquitetura | Quando precisar documentar |

## 7 Skills/Commands (.claude/skills/)

| Comando | Ação |
|---------|------|
| `/review <path>` | Review completo (DDD + SOLID + Resiliência + Testes) |
| `/analyze-ddd <path>` | Análise focada em DDD |
| `/analyze-solid <path>` | Análise focada em SOLID |
| `/explain-concept <conceito>` | Explica conceito em 3 níveis |
| `/test-unit <path>` | Roda testes unitários |
| `/test-integration <path>` | Roda testes de integração |
| `/deploy` | Build e deploy no Cloud Run |

## 4 Regras Modulares (.claude/rules/)
Regras de arquitetura, tratamento de erros, testes, e Swagger — aplicadas automaticamente ao editar arquivos nos paths correspondentes.

---

# 15. ESTRUTURA FINAL DO PROJETO

```
calculator-api/
│
├── CLAUDE.md                          # Convenções do Claude Code
├── package.json                       # Dependências e scripts
├── tsconfig.json                      # Config TypeScript
├── vitest.config.ts                   # Config de testes
├── Dockerfile                         # Container multi-stage
├── .dockerignore                      # Arquivos ignorados pelo Docker
├── .gitignore                         # Arquivos ignorados pelo Git
├── .env.example                       # Template de variáveis de ambiente
│
├── .claude/                           # Config Claude Code
│   ├── settings.json
│   ├── agents/
│   │   ├── ddd-reviewer.md
│   │   ├── resilience-analyzer.md
│   │   ├── solid-checker.md
│   │   ├── test-quality-reviewer.md
│   │   └── architecture-visualizer.md
│   ├── rules/
│   │   ├── architecture.md
│   │   ├── error-handling.md
│   │   ├── testing.md
│   │   └── swagger.md
│   └── skills/
│       ├── review/SKILL.md
│       ├── analyze-ddd/SKILL.md
│       ├── analyze-solid/SKILL.md
│       ├── explain-concept/SKILL.md
│       ├── test-unit/SKILL.md
│       ├── test-integration/SKILL.md
│       └── deploy/SKILL.md
│
├── .github/
│   ├── workflows/
│   │   └── ci-cd.yml                 # Pipeline CI/CD
│   └── pull_request_template.md
│
├── src/
│   ├── main.ts                        # Composition Root (DI)
│   │
│   ├── domain/                        # CAMADA DE DOMÍNIO
│   │   ├── value-objects/             # Valores com validação
│   │   │   └── Operand.ts
│   │   │   └── Operand.spec.ts
│   │   ├── errors/                    # Erros de negócio
│   │   │   ├── DomainError.ts
│   │   │   ├── DivisionByZeroError.ts
│   │   │   ├── InvalidOperandError.ts
│   │   │   ├── OverflowError.ts
│   │   │   └── UnsupportedOperationError.ts
│   │   ├── strategies/                # Operações (Strategy Pattern)
│   │   │   ├── IOperationStrategy.ts
│   │   │   ├── SumOperation.ts
│   │   │   ├── SumOperation.spec.ts
│   │   │   ├── SubtractOperation.ts
│   │   │   ├── MultiplyOperation.ts
│   │   │   ├── DivideOperation.ts
│   │   │   └── DivideOperation.spec.ts
│   │   └── factories/                 # Factory Pattern
│   │       └── OperationStrategyFactory.ts
│   │
│   ├── application/                   # CAMADA DE APLICAÇÃO
│   │   ├── use-cases/                 # Casos de uso
│   │   │   ├── SumUseCase.ts
│   │   │   ├── SumUseCase.spec.ts
│   │   │   ├── SubtractUseCase.ts
│   │   │   ├── MultiplyUseCase.ts
│   │   │   ├── DivideUseCase.ts
│   │   │   └── DivideUseCase.spec.ts
│   │   └── dtos/                      # Data Transfer Objects
│   │       ├── OperationRequestDTO.ts
│   │       └── OperationResponseDTO.ts
│   │
│   ├── presentation/                  # CAMADA DE APRESENTAÇÃO
│   │   ├── controllers/
│   │   │   └── CalculatorController.ts
│   │   ├── routes/
│   │   │   └── calculatorRoutes.ts
│   │   ├── middlewares/
│   │   │   ├── errorHandler.ts
│   │   │   └── validateRequest.ts
│   │   └── validators/
│   │       └── operationValidator.ts
│   │
│   └── infrastructure/                # CAMADA DE INFRAESTRUTURA
│       ├── http/
│       │   ├── server.ts              # Express setup
│       │   └── app.ts                 # Express app (sem listen)
│       ├── swagger/
│       │   └── swaggerConfig.ts
│       └── logger/
│           └── logger.ts              # Pino config
│
├── tests/
│   ├── integration/
│   │   └── calculator.integration.spec.ts
│   └── e2e/
│       └── calculator.e2e.spec.ts
│
└── docs/
    └── CONCEITOS.md                   # ← ESTE ARQUIVO
```

---

# 16. FONTES E REFERÊNCIAS (Bíblias)

## Livros Fundamentais

| Livro | Autor | Sobre |
|-------|-------|-------|
| **Domain-Driven Design** | Eric Evans (2003) | A bíblia do DDD |
| **Clean Architecture** | Robert C. Martin (2017) | Arquitetura limpa |
| **Clean Code** | Robert C. Martin (2008) | Código limpo |
| **Design Patterns** | Gang of Four (1994) | Padrões de projeto |
| **Implementing DDD** | Vaughn Vernon (2013) | DDD na prática |
| **Patterns of Enterprise Application Architecture** | Martin Fowler (2002) | Padrões enterprise |

## Artigos e Blogs

| Recurso | URL |
|---------|-----|
| Martin Fowler - DDD | https://martinfowler.com/bliki/DomainDrivenDesign.html |
| Uncle Bob - Clean Architecture | https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html |
| Alistair Cockburn - Hexagonal | https://alistair.cockburn.us/hexagonal-architecture |
| Conventional Commits | https://www.conventionalcommits.org/ |
| Semantic Versioning | https://semver.org/ |
| OpenTelemetry Node.js | https://opentelemetry.io/docs/languages/js/ |
| Martin Fowler - Domain Probes | https://martinfowler.com/articles/domain-oriented-observability.html |

## Documentação Oficial

| Ferramenta | URL |
|-----------|-----|
| TypeScript | https://www.typescriptlang.org/docs/ |
| Express.js | https://expressjs.com/ |
| Vitest | https://vitest.dev/ |
| Drizzle ORM | https://orm.drizzle.team/ |
| Google Cloud Run | https://cloud.google.com/run/docs/ |
| OpenAPI / Swagger | https://swagger.io/specification/ |
| Docker | https://docs.docker.com/ |
| GitHub Actions | https://docs.github.com/en/actions |
| Pino Logger | https://getpino.io/ |

## Padrões Microsoft (Azure Architecture Center)

| Padrão | URL |
|--------|-----|
| CQRS | https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs |
| Saga | https://learn.microsoft.com/en-us/azure/architecture/patterns/saga |

---

> **Nota**: Este documento é um guia de referência vivo. À medida que o projeto evolui,
> novos conceitos e decisões podem ser adicionados.
