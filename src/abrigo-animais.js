import { ANIMAIS_DATA } from './data/AnimaisData.js';
import { Pessoa } from './models/Pessoa.js';
import { InputValidator } from './validators/InputValidator.js';
import { AdocaoService } from './services/AdocaoService.js';

class AbrigoAnimais {
  constructor() {
    this.validator = new InputValidator(ANIMAIS_DATA);
    this.adocaoService = new AdocaoService();
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const nomesAnimais = ordemAnimais.split(',');
    const brinquedos1 = brinquedosPessoa1.split(',');
    const brinquedos2 = brinquedosPessoa2.split(',');

    if (!this.validator.validarAnimais(nomesAnimais)) {
      return { erro: 'Animal inválido' };
    }

    if (!this.validator.validarBrinquedos(brinquedos1) || 
        !this.validator.validarBrinquedos(brinquedos2)) {
      return { erro: 'Brinquedo inválido' };
    }

    const animaisSelecionados = this.selecionarAnimais(nomesAnimais);
    const pessoas = this.criarPessoas(brinquedos1, brinquedos2);

    const lista = this.adocaoService.processar(animaisSelecionados, pessoas);

    return { lista };
  }

  selecionarAnimais(nomesAnimais) {
    return nomesAnimais.map(nome => 
      ANIMAIS_DATA.find(animal => animal.nome === nome)
    );
  }

  criarPessoas(brinquedos1, brinquedos2) {
    return [
      new Pessoa(brinquedos1, 1),
      new Pessoa(brinquedos2, 2)
    ];
  }
}

export { AbrigoAnimais as AbrigoAnimais };
