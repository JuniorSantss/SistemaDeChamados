import { Chamado } from "../models/Chamado";

export interface EstadoChamado {
  avancar(chamado: Chamado): void;
  getNome(): string;
}