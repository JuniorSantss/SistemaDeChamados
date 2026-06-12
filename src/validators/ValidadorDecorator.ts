import { Chamado } from "../models/Chamado";
import { Validador } from "./Validador";

export abstract class ValidadorDecorator implements Validador {
  constructor(protected validador: Validador) {}

  validar(chamado: Chamado): boolean {
    return this.validador.validar(chamado);
  }
}