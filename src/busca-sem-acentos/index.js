const lunr = require('lunr');
const semAcentos = require('./semAcentos');

module.exports = function () {
  semAcentos(lunr);
  return {
    name: 'busca-sem-acentos',
    getClientModules: () => [require.resolve('./cliente')],
  };
};

