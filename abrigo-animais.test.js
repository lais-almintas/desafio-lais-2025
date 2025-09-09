import { AbrigoAnimais } from './abrigo-animais.test.js';

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,RATO', 'RATO,BOLA', 'Lulu'
    );
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toEqual([]);
  });

  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,ESPADA', 'RATO,BOLA', 'Rex'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toEqual([]);
  });

  test('Adoção correta de cães', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo'
    );
    // Rex gosta de RATO,BOLA -> pessoa 1
    // Fofo gosta de BOLA,RATO,LASER -> não atende ninguém -> abrigo
    expect(resultado.erro).toBe(false);
    expect(resultado.lista).toEqual(['Fofo - abrigo', 'Rex - pessoa 1']);
  });

  test('Empate com gatos vai para abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER,RATO', 'BOLA,LASER,RATO', 'Mimi,Fofo'
    );
    // Ambos gatos com brinquedos completos -> empate -> abrigo
    expect(resultado.erro).toBe(false);
    expect(resultado.lista).toEqual(['Fofo - abrigo', 'Mimi - abrigo']);
  });

  test('Regra do Loco', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Loco'
    );
    // Loco só quer companhia, qualquer brinquedo serve -> pessoa 1 (primeiro disponível)
    expect(resultado.erro).toBe(false);
    expect(resultado.lista).toEqual(['Loco - pessoa 1']);
  });

  test('Limite de 3 animais por pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,CAIXA', 'RATO,NOVELO,BOLA', 'Rex,Zero,Bebe,Loco'
    );
    // Pessoa 1: Rex, Zero, Bebe -> limite 3
    // Loco -> pessoa 2
    expect(resultado.erro).toBe(false);
    expect(resultado.lista).toEqual([
      'Bebe - pessoa 1',
      'Loco - pessoa 2',
      'Rex - pessoa 1',
      'Zero - pessoa 1'
    ]);
  });

});
