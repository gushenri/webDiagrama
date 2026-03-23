import { Cliente } from "./Cliente";
import { Produto } from "./Produto";

export class Venda {
  codigo: number;
  data: number;
  cliente: Cliente;
  produtos: Produto[];

  constructor(codigo: number, data: number, cliente: Cliente, produtos: Produto[]) {
    this.codigo = codigo;
    this.data = data;
    this.cliente = cliente;
    this.produtos = produtos;
  }

  calcularTotal(): number {
    let total = 0;

    for (const produto of this.produtos) {
      total += produto.valor;
    }

    return total;
  }
}