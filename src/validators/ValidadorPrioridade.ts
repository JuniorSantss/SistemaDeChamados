import { Chamado } from "../models/Chamado";
import { ValidadorDecorator } from "./ValidadorDecorator";

export class ValidadorPrioridade extends ValidadorDecorator {
  validar(chamado: Chamado): boolean {
    return (
      super.validar(chamado) &&
      chamado.prioridade.trim().length > 0
    );
  }
}