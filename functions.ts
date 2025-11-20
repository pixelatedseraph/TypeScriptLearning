function greet(name?: String) {
    console.log(`hey ${name ?? "stranger"}!`);
}

function game(message: string , level?: number ){
    console.log(level ? `[${level}] , ${message}` : message);
}

greet("ace");
game("hello");
game("hello",1);


let str: string = "ace";
console.log(`"string is ${str}`);


let nums: number[] = [1,2,3,4,5];
console.log(nums);

const foldr = (arr: number[]): number => {
    let sum: number = 0;
    for (const n of arr){
        sum += n;
    }
    return sum;
}
const doublearray = (arr: number[]) => arr.map(n => n *2);

console.log(foldr(nums));
console.log(doublearray(nums));
console.log(nums);

//lets write some arrow functions now


const add = (a: number , b: number ): number => a+b;

console.log(add(13,12));


