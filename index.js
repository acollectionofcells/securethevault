let code1;
code1 = 7 + 3;

let code2;
code2 = (100 - 20) / 2;

let code3;
code3 = (133 % 4) * 39;

const message = "The vault has been secured. The combination is: ";
console.log(message);
const codeA = code1 + "-" + code2 + "-" + code3;
console.log(codeA);

const codeb = '${}'

console.log(
    `Hello. The Vault has been secured. The combination is:` + `${code1} + ${code2}`+ ${code3}`
  );