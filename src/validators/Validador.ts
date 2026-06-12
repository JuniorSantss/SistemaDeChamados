import { Chamado } from "../models/Chamado";

export interface Validador {
  validar(chamado: Chamado): boolean;
}