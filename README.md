# Musician Lab

Aplicação pessoal de treinamento musical. MVP inicial: reconhecimento auditivo de intervalos.

## Requisitos
- Node.js 20 LTS ou superior
- npm

## Executar
```bash
npm install
npm run dev
```
Abra o endereço local indicado pelo Vite (normalmente http://localhost:5173).

## Build de produção
```bash
npm run build
npm run preview
```

## O que já funciona
- Exercícios aleatórios de intervalos de 1 a 12 semitons.
- Reprodução melódica ascendente/descendente e harmônica.
- Timbres sintetizados de piano e guitarra.
- Seleção de intervalos, feedback e estatísticas da sessão.

## Limitações desta versão
- As estatísticas ainda são apenas da sessão atual; persistência local será adicionada depois.
- O timbre de piano é uma síntese simples, não uma amostra acústica.
- O modo harmônico apresenta as duas notas simultaneamente.
- A resposta correta é mostrada após a tentativa.

## Próximas etapas
1. Persistir estatísticas e configurações no IndexedDB.
2. Adicionar reconhecimento de acordes.
3. Adicionar treino de notas no braço da guitarra.
4. Criar sessões adaptativas com base nos erros recorrentes.
