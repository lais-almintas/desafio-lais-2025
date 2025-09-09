// Lista de animais e seus brinquedos favoritos
const animaisValidos = {
  Rex: ["RATO", "BOLA"],
  Mimi: ["BOLA", "LASER"],
  Fofo: ["BOLA", "RATO", "LASER"],
  Zero: ["RATO", "BOLA"],
  Bola: ["CAIXA", "NOVELO"],
  Bebe: ["LASER", "RATO", "BOLA"],
  Loco: ["SKATE", "RATO"]
};

// Lista de brinquedos válidos
const brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];

// Validação de animais
function validarAnimais(animaisEntrada) {
  if (!animaisEntrada) return { erro: "Animal inválido", lista: [] };
  const animais = animaisEntrada.split(",").map(a => a.trim());
  if (new Set(animais).size !== animais.length) return { erro: "Animal inválido", lista: [] };
  for (const a of animais) if (!animaisValidos[a]) return { erro: "Animal inválido", lista: [] };
  return { lista: animais };
}

// Validação de brinquedos
function validarBrinquedos(brinquedosEntrada) {
  if (!brinquedosEntrada) return { erro: "Brinquedo inválido", lista: [] };
  const brinquedos = brinquedosEntrada.split(",").map(b => b.trim());
  if (new Set(brinquedos).size !== brinquedos.length) return { erro: "Brinquedo inválido", lista: [] };
  for (const b of brinquedos) if (!brinquedosValidos.includes(b)) return { erro: "Brinquedo inválido", lista: [] };
  return { lista: brinquedos };
}

// Classe principal
class AbrigoAnimais {
  encontraPessoas(brinquedosP1, brinquedosP2, ordemAnimais) {
    const animaisObj = validarAnimais(ordemAnimais);
    if (animaisObj.erro) return { erro: animaisObj.erro, lista: [] };

    const p1Obj = validarBrinquedos(brinquedosP1);
    if (p1Obj.erro) return { erro: p1Obj.erro, lista: [] };

    const p2Obj = validarBrinquedos(brinquedosP2);
    if (p2Obj.erro) return { erro: p2Obj.erro, lista: [] };

    const animais = animaisObj.lista;
    const p1 = p1Obj.lista;
    const p2 = p2Obj.lista;

    const resultado = [];
    const contagem = { 1: 0, 2: 0 };

    for (const animal of animais) {
      const favoritos = animaisValidos[animal];
      let podeP1 = this.verificaAdocao(p1, favoritos, animal);
      let podeP2 = this.verificaAdocao(p2, favoritos, animal);

      if (contagem[1] >= 3) podeP1 = false;
      if (contagem[2] >= 3) podeP2 = false;

      let dono = "abrigo";
      if (podeP1 && !podeP2) { dono = "pessoa 1"; contagem[1]++; }
      else if (podeP2 && !podeP1) { dono = "pessoa 2"; contagem[2]++; }

      resultado.push(`${animal} - ${dono}`);
    }

    resultado.sort(); // ordena alfabeticamente
    return { erro: false, lista: resultado };
  }

  verificaAdocao(brinquedosPessoa, favoritosAnimal, animal) {
    if (animal === "Loco") return brinquedosPessoa.length > 0;
    if (favoritosAnimal.includes("LASER") || animal.startsWith("Fofo")) {
      return this.sequenciaExata(brinquedosPessoa, favoritosAnimal);
    }
    return this.ordemIntercalada(brinquedosPessoa, favoritosAnimal);
  }

  sequenciaExata(brinquedosPessoa, favoritosAnimal) {
    if (brinquedosPessoa.length !== favoritosAnimal.length) return false;
    return favoritosAnimal.every((b, i) => brinquedosPessoa[i] === b);
  }

  ordemIntercalada(brinquedosPessoa, favoritosAnimal) {
    let i = 0;
    for (const b of brinquedosPessoa) {
      if (b === favoritosAnimal[i]) i++;
      if (i === favoritosAnimal.length) return true;
    }
    return false;
  }
}

export { AbrigoAnimais };

// Testes manuais
console.log(new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo'));
// { lista: ['Fofo - abrigo', 'Rex - pessoa 1'] }

console.log(new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu'));
// { erro: 'Animal inválido', lista: [] }

console.log(new AbrigoAnimais().encontraPessoas('BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola', 'Bola,Fofo,Mimi,Rex'));
// { lista: [...] }
