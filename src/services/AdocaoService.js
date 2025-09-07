export class AdocaoService {
  constructor() {
    this.resultados = [];
  }

  processar(animais, pessoas) {
    this.resultados = [];

    for (const animal of animais) {
      const pessoasAptas = this.encontrarPessoasAptas(animal, pessoas);
      const destino = this.determinarDestino(animal, pessoasAptas, pessoas);
      
      this.resultados.push({
        nome: animal.nome,
        destino: destino
      });
    }

    return this.formatarResultados();
  }

  encontrarPessoasAptas(animal, pessoas) {
    return pessoas.filter(pessoa => pessoa.podeAdotarAnimal(animal));
  }

  determinarDestino(animal, pessoasAptas) {
    if (pessoasAptas.length === 0) {
      return 'abrigo';
    }

    if (pessoasAptas.length > 1) {
      return 'abrigo';
    }

    const pessoa = pessoasAptas[0];
    
    if (animal.isLoco()) {
      if (pessoa.animaisAdotados.length === 0) {
        return 'abrigo';
      }
    }

    if (pessoa.animaisAdotados.length >= 3) {
      return 'abrigo';
    }

    pessoa.adotarAnimal(animal);
    return pessoa.getId();
  }

  formatarResultados() {
    return this.resultados
      .sort((a, b) => a.nome.localeCompare(b.nome))
      .map(resultado => `${resultado.nome} - ${resultado.destino}`);
  }
}