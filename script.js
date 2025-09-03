let random = Math.random()
let a = prompt ("Enter first number")
let b = prompt ("Enter operation")
let c = prompt ("Enter second number")

let obj = {
    "+" : "-",
    "*" : "+",
    "-" : "/",
    "/" : "*",  
}
console.log(random);
if (random > 0.1){
    alert(`Your answer is: ${eval(`${a} ${b} ${c}`)}`)
}
else {
    b = obj[b]
     alert(`Your answer is: ${eval(`${a} ${b} ${c}`)}`)

}








