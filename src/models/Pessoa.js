export class Pessoa {
  constructor(brinquedos, numero) {
    this.brinquedos = brinquedos;
    this.numero = numero;
    this.animaisAdotados = [];
  }

  podeAdotarAnimal(animal) {
    if (animal.isGato() && this.temGato()) {
      return false;
    }

    if (animal.isLoco()) {
      return animal.temBrinquedos(this.brinquedos);
    }

    return animal.temBrinquedosNaOrdem(this.brinquedos);
  }

  adotarAnimal(animal) {
    this.animaisAdotados.push(animal);
  }

  temGato() {
    return this.animaisAdotados.some(animal => animal.isGato());
  }

  temOutroAnimal() {
    return this.animaisAdotados.length > 0;
  }

  getId() {
    return `pessoa ${this.numero}`;
  }
}