export class Animal {
  constructor(nome, tipo, brinquedos) {
    this.nome = nome;
    this.tipo = tipo;
    this.brinquedos = brinquedos;
  }

  isGato() {
    return this.tipo === 'gato';
  }

  isLoco() {
    return this.nome === 'Loco';
  }

  temBrinquedosNaOrdem(brinquedosPessoa) {
    let indexBrinquedo = 0;
    
    for (const brinquedo of brinquedosPessoa) {
      if (indexBrinquedo < this.brinquedos.length && 
          this.brinquedos[indexBrinquedo] === brinquedo) {
        indexBrinquedo++;
      }
    }
    
    return indexBrinquedo === this.brinquedos.length;
  }

  temBrinquedos(brinquedosPessoa) {
    return this.brinquedos.every(brinquedo => 
      brinquedosPessoa.includes(brinquedo)
    );
  }
}