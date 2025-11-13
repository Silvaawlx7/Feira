function criptografar() {
  let texto = prompt("Digite uma mensagem para criptografar:");
  let chave = 3; // número de casas que as letras vão andar
  let resultado = "";

  for (let i = 0; i < texto.length; i++) {
    let char = texto[i];
    let codigo = texto.charCodeAt(i);

    // letras maiúsculas (A-Z)
    if (codigo >= 65 && codigo <= 90) {
      char = String.fromCharCode(((codigo - 65 + chave) % 26) + 65);
    }
    // letras minúsculas (a-z)
    else if (codigo >= 97 && codigo <= 122) {
      char = String.fromCharCode(((codigo - 97 + chave) % 26) + 97);
    }

    resultado += char;
  }

  alert("Mensagem criptografada: " + resultado);
}

function descriptografar() {
  let texto = prompt("Digite a mensagem criptografada:");
  let chave = 3;
  let resultado = "";

  for (let i = 0; i < texto.length; i++) {
    let char = texto[i];
    let codigo = texto.charCodeAt(i);

    // letras maiúsculas (A-Z)
    if (codigo >= 65 && codigo <= 90) {
      char = String.fromCharCode(((codigo - 65 - chave + 26) % 26) + 65);
    }
    // letras minúsculas (a-z)
    else if (codigo >= 97 && codigo <= 122) {
      char = String.fromCharCode(((codigo - 97 - chave + 26) % 26) + 97);
    }

    resultado += char;
  }

  alert("Mensagem original: " + resultado);
}

