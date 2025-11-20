let num: number = 42;
let name: string = "ace";
let res: boolean = true;
let nothing: null = null;
let maybe: undefined = undefined;


//array
let nums: number[] = [1,2,3,4,5,6,7];
let names: string[] = ["ace","nakamura"];

//tuple

let coord:[number , number] = [13,15];


const double = (x: number ): number => x * 2; // anonymous function
console.log(nums);
console.log(coord);
console.log(names);
console.log(double(10));