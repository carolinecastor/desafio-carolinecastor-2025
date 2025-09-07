export class InputValidator {
  constructor(animaisDisponiveis) {
    this.animaisDisponiveis = animaisDisponiveis;
    this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
  }

  validarAnimais(nomesAnimais) {
    const nomesValidos = this.animaisDisponiveis.map(animal => animal.nome);
    
    if (this.temDuplicatas(nomesAnimais)) {
      return false;
    }

    return nomesAnimais.every(nome => nomesValidos.includes(nome));
  }

  validarBrinquedos(brinquedos) {
    if (this.temDuplicatas(brinquedos)) {
      return false;
    }

    return brinquedos.every(brinquedo => 
      this.brinquedosValidos.includes(brinquedo)
    );
  }

  temDuplicatas(array) {
    return new Set(array).size !== array.length;
  }
}