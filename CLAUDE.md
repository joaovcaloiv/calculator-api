# Calculator API - DDD Clean Architecture

## Quick Facts
- **Stack**: TypeScript, Node.js 20+, Express
- **Architecture**: DDD + Clean Architecture + Hexagonal (Ports & Adapters)
- **Package manager**: npm
- **Runtime**: Google Cloud Run (serverless containers)
- **Database**: PostgreSQL (CloudSQL) + BigQuery (analytics)
- **ORM**: Drizzle ORM
- **Documentation**: Swagger/OpenAPI 3.0 (swagger-jsdoc + swagger-ui-express)
- **Testing**: Vitest + Supertest
- **Observability**: OpenTelemetry (Logs: Pino, Traces, Metrics)
- **Language**: pt-BR for user communication, English for code/comments

## Commands
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Start: `npm start`
- Test all: `npm test`
- Test unit: `npm run test:unit`
- Test integration: `npm run test:integration`
- Test E2E: `npm run test:e2e`
- Test single: `npx vitest run --testPathPattern=<path>`
- Lint: `npm run lint`
- Lint fix: `npm run lint:fix`
- Typecheck: `npx tsc --noEmit`
- Format: `npx prettier --write .`
- Swagger: available at `http://localhost:3000/docs` when dev server is running

## Architecture Rules (CRITICAL)

### Dependency Rule - NEVER violate this
```
Presentation --> Application --> Domain <-- Infrastructure
```
- **Domain** NEVER imports from Application, Presentation, or Infrastructure
- **Application** NEVER imports from Presentation or Infrastructure
- **Infrastructure** implements interfaces defined in Domain
- **Presentation** calls Application use cases only

### Layer Responsibilities
- **Domain** (`src/domain/`): Pure business rules, entities, value objects, domain errors, repository interfaces (ports), operation strategies
- **Application** (`src/application/`): Use cases, DTOs, orchestration. NO business logic here
- **Presentation** (`src/presentation/`): Controllers, HTTP routes, validators, Swagger docs, error handler middleware
- **Infrastructure** (`src/infrastructure/`): Server setup, database adapters, external services, DI container, OTel config

### Naming Conventions
- Files: `PascalCase.ts` for classes, `camelCase.ts` for utilities
- Classes: `PascalCase` (e.g., `DivideUseCase`, `CalculatorController`)
- Interfaces: prefix with `I` (e.g., `ICalculationRepository`)
- Domain errors: suffix with `Error` (e.g., `DivisionByZeroError`)
- Use cases: suffix with `UseCase` (e.g., `SumUseCase`)
- DTOs: suffix with `DTO` (e.g., `OperationRequestDTO`)
- Test files: `*.spec.ts` next to source files

### Error Handling
- Domain errors extend `DomainError` base class
- EVERY domain error has a unique `code` (e.g., `DIVISION_BY_ZERO`)
- API responses for errors follow structure: `{ status: "error", code: string, message: string, details?: object }`
- HTTP status codes: 400 (bad input), 422 (domain rule violation), 500 (unexpected)
- NEVER return raw Error objects or stack traces to the client

### Testing Strategy
- Unit tests: domain layer and use cases (mock repositories)
- Integration tests: API endpoints with Supertest
- Follow AAA pattern: Arrange, Act, Assert
- Test file location: next to source (`Sum.ts` -> `Sum.spec.ts`)
- Coverage target: 90%+ for domain, 80%+ for application

### Git Conventions
- Commit messages: Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`)
- Branch naming: `feature/<description>`, `fix/<description>`, `refactor/<description>`
- NEVER commit `.env`, credentials, or secrets

## Verification Checklist
After making changes, ALWAYS:
1. Run `npx tsc --noEmit` to verify types
2. Run relevant tests with `npx vitest run --testPathPattern=<changed-file>`
3. Verify the dependency rule is not violated (domain must not import from other layers)

## Key Directories
- `src/domain/` - Business rules (entities, value objects, errors, strategies, ports)
- `src/application/` - Use cases and DTOs
- `src/presentation/` - HTTP controllers, routes, validators, Swagger
- `src/infrastructure/` - Server, database, config, DI container, OTel
- `src/main.ts` - Composition root (wires all dependencies)

## Important Notes
- This is an educational project. ALWAYS explain what you're doing and why
- When creating new files, explain which DDD layer it belongs to and its responsibility
- When handling errors, explain the error flow from domain to HTTP response
- Prefer manual Dependency Injection (Composition Root pattern) over DI containers
- Each calculator operation (sum, subtract, multiply, divide) is a separate Strategy
- Each operation has its own endpoint and its own specific error handling
