

// console.log('Work in 8');

// alert('Hello world');
// confirm('Are you sure?');
// prompt('What is your name?');

// console.log(promt('Work'));


// var variable = 'in var';
// let variable2 = 'in let';
// const variable3 = 'in const';

// console.log(variable);
// console.log(variable2);
// console.log(variable3);

// const userMessage = prompt('What is your name?');

// console.log(userMessage);

// const userAge = 23;

// ТИПЫ ДАННЫХ

const str = "string";
const num = 23;
const bool = true;
const nul = null;
const undef = undefined;
const arr = [1, 2, 3];
// console.log(arr);

const arr2 = ['a', 'b', 'c'];
const obj = {
    name: 'Erkebulan',
    age: 23,
    isStudent: true
};

const empty = null
const empty2 = undefined

console.log(typeof str);       // string
console.log(typeof num);       // number
console.log(typeof bool);      // boolean
console.log(typeof nul);       // object
console.log(typeof undef);     // undefined
console.log(typeof arr);       // object
console.log(typeof arr2);      // object
console.log(typeof obj);       // object
console.log(typeof empty);     // object
console.log(typeof empty2);    // undefined

console.log(Array.isArray(arr2));     // true
console.log(Array.isArray(obj));     // false



const user = {
    name: 'Erkebulan',
    lastname: 'Sarsenov',
    age: 23,
    address: {
        city: 'Almaty',
        street: 'Abay',
        house: 23
    }
}
// console.log(user);
// console.log(user.address.city);


const user2 = {
    name: 'Erkebulan2',
    lastname: 'Sarsenov2',
    age: 26
}


const users = [user, user2]

// console.log(users);
// console.log(users[1]);

const user3 = null;

console.log(user2.address?.city);


console.log(2 == 2);        // true
console.log(2 === 2);       // true
console.log(2 == '2');      // true
console.log(2 === '2');     // false
console.log(2 < 2);         // false
console.log(2 > 2);         // false
console.log(2 <= 2);        // true
console.log(2 >= 2);        // true
console.log(2 != 2);        // false
console.log(2 !== 2);      // false
console.log(2 != '2');    // false

console.log(!true);   // false
console.log(!false);  // true
console.log(!!true);    // true
console.log(!!false);   // false

const myStr = '5.5';

console.log(myStr);                 // '5.5'
console.log(Number(myStr));         // 5.5
console.log(+myStr);                // 5.5
console.log(parseFloat(myStr));     // 5.5
console.log(parseInt(myStr));       // 5

const myNum = '5';
console.log(isNaN(+myNum));        // false


console.log(String(2));
console.log("" + 2);
console.log(`${2}`);


const condition = {
    name: 'Erkebulan',
}

if (condition.name.length > 5) {
    console.log('Сработало if');        // сработает
} else if (condition.name.length === 5) {
    console.log('Сработало else if');   // не сработает
}

else {
    console.log('Сработало else');      // не сработает
}
