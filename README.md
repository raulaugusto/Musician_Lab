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
- Piano e guitarra elétrica limpa com amostras locais (ver CREDITS.md).
- Seleção de intervalos, feedback e estatísticas da sessão.

## Limitações desta versão
- Os cartões mostram a sessão atual. As respostas ficam salvas em IndexedDB, e a tela Progresso permite exportar e importar o histórico (preferências não entram no backup).
- O histórico é separado por endereço: use sempre http://localhost:5173.
- O modo harmônico apresenta as duas notas simultaneamente.
- A resposta correta é mostrada após a tentativa.

## Próximas etapas
1. Reconhecimento de acordes (a tela Progresso também permite limpar o histórico).
2. Adicionar reconhecimento de acordes.
3. Adicionar treino de notas no braço da guitarra.
4. Criar sessões adaptativas com base nos erros recorrentes.

## Testes
```bash
npm test
```
