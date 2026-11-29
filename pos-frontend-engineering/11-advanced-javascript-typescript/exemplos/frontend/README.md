# Exemplo de frontend com TypeScript (projeto Vite)

O arquivo `main.ts` demonstra **DOM tipado**, **AbortController**, **tratamento HTTP**, **debounce** e **renderização com textContent**.

Para executar em uma aplicação Vite nova:

```bash
npm create vite@latest browser-demo -- --template vanilla-ts
cd browser-demo
npm install
```

Substitua `index.html` pelo desta pasta e copie `main.ts` para `src/main.ts`. Então execute `npm run dev`.

A API pública utilizada para o exercício é `https://jsonplaceholder.typicode.com/todos`; disponibilidade de rede e restrições de acesso podem variar. Experimente digitar vários termos em sequência e observar a aba Network. Este exemplo não foi empacotado com `node_modules`, de propósito.
