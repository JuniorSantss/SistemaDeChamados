import { Chamado } from "../models/Chamado";
import { Validador } from "./Validador";

export class ValidadorBasico implements Validador {
  validar(chamado: Chamado): boolean {
    return chamado.titulo.trim().length > 0;
  }
}