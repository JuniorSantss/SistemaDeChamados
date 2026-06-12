import { EstadoChamado } from "../states/EstadoChamado";
import { AbertoState } from "../states/AbertoState";

export class Chamado {
  public historico: string[] = [];
  private estado: EstadoChamado;

  constructor(
    public titulo: string,
    public descricao: string,
    public prioridade: string
  ) {
    this.estado = new AbertoState();
    this.historico.push("Chamado criado");
  }

  public avancarEstado(): void {
    this.estado.avancar(this);
  }

  public setEstado(estado: EstadoChamado): void {
    this.estado = estado;
  }

  public getEstadoNome(): string {
    return this.estado.getNome();
  }
}