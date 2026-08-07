class Veiculo {
  #diaria = 0;

  constructor(marca, modelo, diaria) {
    this.marca = marca; // this = proprio objeto
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  descricao() {
    alert('Este veiculo tem');
  }

  calcularAluguel(valor) {
    let calcular = this.#diaria * valor;
    alert('O aluguel custou ' + calcular)
  }

  getDiaria() {
    alert('Veiculo alugado por ' + this.#diaria + 'dias')
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }
  descricao() {
    alert('Este veiculo tem ' + this.portas);
  }
}

const car = new Carro('Chevrolet', 'Onix', 2 , ' 4 portas');

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }
  descricao() {
    alert('Este veiculo tem ' + this.cilindradas);
  }
}

const mot = new Moto('Honda', 'CG 160', 5, '162,7 cc');

class Locadora {
  
    constructor() {
      this.veiculos = []
  }

  adicionarVeiculo(veiculo) {
    this.veiculos.push(veiculo)
  }

  listarVeiculos() {
    console.log(this.veiculos.forEach((item)=>{
      console.log(item)
    }))
  }
  
  calcularTotal(dias) {
      let total1 = 100 * dias
      let total2 = 50 * dias
      let total3 = total1 + total2
      alert('valor do aluguel de carro por 3 dias é '+ total1)
      alert('valor do aluguel de moto por 3 dias é '+ total2)
      alert('valor total da locadora para 3 dias é ' + total3)
  }

  removerVeiculo(modelo) {
    let buscar = this.veiculos.findIndex((item)=>{
      return item.modelo === modelo
    })
    this.veiculos.splice(buscar)
  }
}

const locadora = new Locadora ()
