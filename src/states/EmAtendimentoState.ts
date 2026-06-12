import { Chamado } from "../models/Chamado";
import { EstadoChamado } from "./EstadoChamado";
import { FinalizadoState } from "./FinalizadoState";

export class EmAtendimentoState implements EstadoChamado {
  avancar(chamado: Chamado): void {
    chamado.setEstado(new FinalizadoState());
    chamado.historico.push("Alterado para Finalizado");
  }

  getNome(): string {
    return "Em Atendimento";
  }
}