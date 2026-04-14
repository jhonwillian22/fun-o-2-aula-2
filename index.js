function gerarMensagem(nome) {
  return 'Olá, ' + '! Bem vindo ao curso de Node.js';
}
 let mensagem = gerarMensagem('Jhon');
 console.log(mensagem);

 // exercicio 2

 function criarAluno(nome, iade, curso, serie) {
   return{
     nomeDoAliuno:nome,
     iadeDoAluno:iade,
     cursoDoAluno:curso,
     seririeDoAluno:serie,
   };
 }

 let aluno = criarAluno('Jon', 121, 'TDS', 2);

 console.log(aluno);