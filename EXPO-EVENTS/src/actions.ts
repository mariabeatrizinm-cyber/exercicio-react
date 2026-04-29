// src/actions.ts

// Recebemos o nome e a função de atualizar o estado (callback)
export const helloDarthVader = (
  nomeUsuario: string, 
  setResposta: (msg: string) => void
) => {
  const mensagem = nomeUsuario 
    ? `A força é poderosa em você, ${nomeUsuario}...` 
    : "Eu acho sua falta de nome perturbadora.";

  // Em vez de Alert.alert, usamos a função que altera o estado no App.tsx
  setResposta(mensagem);
  
  console.log("Resposta enviada para a tela:", mensagem);
};