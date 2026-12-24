module.exports = function semAcentos(lunr) {
  const original = lunr.tokenizer; // função que separa o texto em palavras
  lunr.tokenizer = (texto, metadados) =>
    original(texto, metadados).map((palavra) =>
      palavra.update((p) => p.normalize('NFD').replace(/[\u0300-\u036f]/g, '')),
    );
  lunr.tokenizer.separator = original.separator;
};
