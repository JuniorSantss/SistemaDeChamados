import { Chamado } from "../models/Chamado";
import { ValidadorDecorator } from "./ValidadorDecorator";

export class ValidadorDescricao extends ValidadorDecorator {
  validar(chamado: Chamado): boolean {
    return (
      super.validar(chamado) &&
      chamado.descricao.trim().length > 0
    );
  }
}