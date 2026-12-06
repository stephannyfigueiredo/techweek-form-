export function enviarInscricao(dados) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (dados.email.endsWith('@erro.com')) {
        reject(new Error('Falha no servidor. Tente novamente.'));
      } else {
        resolve(dados);
      }
    }, 2000);
  });
}
