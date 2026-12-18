console.log('Домашнє завдання 14');

const { getRandomInt } = require('./getRandomInt');
const { greetByName } = require('./greetByName');
const { sumBigIntegers } = require('./sumBigIntegers');

let i = 5;
const postInc = i++;
console.log('i++ повернув:', postInc, '| i =', i);
const preInc = ++i;
console.log('++i повернув:', preInc, '| i =', i);
const postDec = i--;
console.log('i-- повернув:', postDec, '| i =', i);
const preDec = --i;
console.log('--i повернув:', preDec, '| i =', i);

let myTest = 20;
console.log('Початкове значення: myTest =', myTest);
myTest += 5;
console.log('myTest += 5 ->', myTest);
myTest -= 3;
console.log('myTest -= 3 ->', myTest);
myTest *= 2;
console.log('myTest *= 2 ->', myTest);
myTest /= 4;
console.log('myTest /= 4 ->', myTest);
myTest %= 4;
console.log('myTest %= 4 ->', myTest);

const myPi = Math.PI;
const myRound = Math.round(89.279);
const myPow = 3 ** 5;
const myRandom = Math.floor(Math.random() * 11);
console.log('myPi =', myPi, '| дорівнює Math.PI:', myPi === Math.PI);
console.log('myRound =', myRound, '| очікується 89:', myRound === 89);
console.log('myPow =', myPow, '| очікується 243:', myPow === 243);
console.log(
  'myRandom =',
  myRandom,
  '| ціле в межах 0..10:',
  Number.isInteger(myRandom) && myRandom >= 0 && myRandom <= 10
);

const rawName = '  Ноутбук сірий, сірий корпус  ';
const normalizedName = rawName.trim();
const position = normalizedName.indexOf('сірий');
const hasWord = normalizedName.includes('сірий');
const category = normalizedName.slice(0, 7);
const fixedName = normalizedName.replaceAll('сірий', 'чорний');
const description = `Категорія: ${category}. Було: "${normalizedName}". Стало: "${fixedName}".`;
console.log('Початковий рядок:', JSON.stringify(rawName));
console.log('Індекс "сірий":', position);
console.log('Містить "сірий":', hasWord);
console.log('Опис:', description);

const logicalDefault = 0 || 10;
const nullishDefault = 0 ?? 10;
console.log('0 || 10 =', logicalDefault);
console.log('0 ?? 10 =', nullishDefault);

const ranges = [
  [1, 10],
  [40, 50],
  [1, 100],
];
for (const [min, max] of ranges) {
  const samples = Array.from({ length: 5 }, () => getRandomInt(min, max));
  const allInRange = Array.from({ length: 1000 }, () => getRandomInt(min, max)).every(
    (x) => Number.isInteger(x) && x >= min && x <= max
  );
  console.log(`getRandomInt(${min}, ${max}):`, samples.join(', '), '| 1000 викликів у межах:', allInRange);
}
console.log('getRandomInt(5, 5) =', getRandomInt(5, 5), '| очікується: 5');

const greeting = greetByName('Hi', 'John');
console.log('greetByName("Hi", "John") =', greeting, '| очікується "Hi, John":', greeting === 'Hi, John');

const bigSum = sumBigIntegers('9007199254740991', '9007199254740991');
console.log('sumBigIntegers("9007199254740991", "9007199254740991") =', bigSum);
console.log('Очікується 18014398509481982n:', bigSum === 18014398509481982n);
