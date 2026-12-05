//חלק א
function square(n)
{
    return n*n;
}
console.log(square(5));

function greet(name, greeting="שלום")
{
    return greeting+"  "+name;
}
console.log(greet("לבנה"));

const calculate=(a, b, operation)=>operation(a,b);


console.log(calculate(a,b,(a,b)=>a+b));
console.log(calculate(a,b,(a,b)=>a-b));
console.log(calculate(a,b,(a,b)=>a*b));
