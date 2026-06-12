import { Chamado } from "./models/Chamado";

import { ValidadorBasico } from "./validators/ValidadorBasico";
import { ValidadorDescricao } from "./validators/ValidadorDescricao";
import { ValidadorPrioridade } from "./validators/ValidadorPrioridade";

console.log("===== SISTEMA DE CHAMADOS =====\n");

const chamado = new Chamado(
  "Erro no Login",
  "Usuário não consegue acessar o sistema",
  "Alta"
);

const validador =
  new ValidadorPrioridade(
    new ValidadorDescricao(
      new ValidadorBasico()
    )
  );

if (validador.validar(chamado)) {
  console.log("Chamado aberto com sucesso!\n");

  console.log("Título:", chamado.titulo);
  console.log("Descrição:", chamado.descricao);
  console.log("Prioridade:", chamado.prioridade);

  console.log("\nEstado atual:", chamado.getEstadoNome());

  chamado.avancarEstado();
  console.log("Estado atual:", chamado.getEstadoNome());

  chamado.avancarEstado();
  console.log("Estado atual:", chamado.getEstadoNome());

  console.log("\nHistórico:");

  chamado.historico.forEach(item => {
    console.log("-", item);
  });

} else {
  console.log("Dados inválidos.");
}