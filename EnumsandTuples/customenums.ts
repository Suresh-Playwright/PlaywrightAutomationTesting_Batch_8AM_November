// A Const enum is declared   the const modifier.
//  Const enums are inlined at compile time, meaning that their values are replaced with the actual values in the generated JavaScript code. This can lead to more optimized code and smaller bundle sizes.

const enum Directions {
    UP,
    DOWN,
    LEFT,
    RIGHT
}

let playerDirection= Directions.UP;
console.log(playerDirection); // Output: 0