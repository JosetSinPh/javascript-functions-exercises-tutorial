const rapid = (str) => {
  let resultado = "";
  const vocales = "aeiou";
  for (let char of str) {
    if (!vocales.includes(char.toLowerCase())) {
      resultado += char.toUpperCase();
    }
  }
  return resultado;
};


// Work above this line; do not change code below
let str = "John";
console.log(rapid(str));
