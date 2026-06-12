import { Chamado } from "../models/Chamado";
import { EstadoChamado } from "./EstadoChamado";
import { EmAtendimentoState } from "./EmAtendimentoState";

export class AbertoState implements EstadoChamado {
  avancar(chamado: Chamado): void {
    chamado.setEstado(new EmAtendimentoState());
    chamado.historico.push("Alterado para Em Atendimento");
  }

  getNome(): string {
    return "Aberto";
  }
}