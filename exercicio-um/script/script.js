class Funcionario {
  #salario = 0

  constructor(nome, cargo, salario){
    this.nome = nome; // this = proprio objeto
    this.cargo = cargo;
    this.#salario = salario;}

    apresentar(){
      alert('Ola meu nome é ' + this.nome + ' e eu sou ' + this.cargo )
    }
     calcularBonus(){
      let bonus = parseFloat(prompt('Digite o valor do bonus'))
      let calcular = bonus + this.#salario
  }     
    versalario(){
      alert('O seu salario atual é de' + this.#salario)
    }

    aumentarSalario(){
      let valor = parseFloat(prompt('Digite o valor de aumento'))
      this.#salario += valor 
    }
}

class Desenvolvedor extends Funcionario{
  constructor(nome, cargo, salario, linguagem){
    super(nome, cargo, salario);
    this.linguagem = linguagem;
  }
}

class Designer extends Funcionario{
  constructor(nome, cargo, salario, linguagem){
    super(nome, cargo, salario);
    this.ferramenta = this.ferramenta;
  }
}

const dev = new Desenvolvedor ('Felipe' , 'Desenvolvedor', 5000, 'JavaScript' )

const desi = new Designer ('Julia' , 'Designer', 6000, 'Figma' )
