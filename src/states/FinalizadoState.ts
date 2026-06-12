import { EstadoChamado } from "./EstadoChamado";

export class FinalizadoState implements EstadoChamado {
  avancar(): void {
    console.log("O chamado já está finalizado.");
  }

  getNome(): string {
    return "Finalizado";
  }
}