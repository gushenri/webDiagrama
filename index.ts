import { Endereco } from "./Endereco";
import { Telefone } from "./Telefone";
import { Cliente } from "./Cliente";
import { Produto } from "./Produto";
import { Venda } from "./Venda";

const endereco = new Endereco("Rua das Flores", 123, "Guarapuava", "PR");

const telefone1 = new Telefone("42", 999999999, "Celular");
const telefone2 = new Telefone("42", 333333333, "Residencial");

const cliente = new Cliente(
  "Danilo Monticuco Perusso",
  12345678900,
  20000101,
  "Masculino",
  endereco,
  [telefone1, telefone2]
);

const produto1 = new Produto(1, "Notebook", 3500);
const produto2 = new Produto(2, "Mouse", 150);
const produto3 = new Produto(3, "Teclado", 250);

const venda = new Venda(1001, 20260323, cliente, [produto1, produto2, produto3]);

console.log("Cliente:", venda.cliente.nome);
console.log("Total da venda: R$", venda.calcularTotal());