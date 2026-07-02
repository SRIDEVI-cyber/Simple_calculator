let inp=document.getElementsByTagName("input")[0]

let one=document.getElementById("one")
let two=document.getElementById("two")
let three=document.getElementById("three")
let multiply=document.getElementById("multiply")

let ac=document.getElementById("ac")
let del=document.getElementById("del")
let modulo=document.getElementById("modulo")
let equal=document.getElementById("equal")

let seven=document.getElementById("seven")
let eight=document.getElementById("eight")
let nine=document.getElementById("nine")
let plus=document.getElementById("plus")

let four=document.getElementById("four")
let five=document.getElementById("five")
let six=document.getElementById("six")
let minus=document.getElementById("minus")

let zero=document.getElementById("zero")
let dzero=document.getElementById("dzero")
let space=document.getElementById("space")
let ash=document.getElementById("ash")


// 1st
one.addEventListener("click",()=>{
    inp.value+=1
    // console.log("1")
})

two.addEventListener("click",()=>{
    inp.value+=2
    // console.log("1")
})

three.addEventListener("click",()=>{
    inp.value+=3
    // console.log("1")
})

multiply.addEventListener("click",()=>{
    inp.value+='*'
})


// 2nd
zero.addEventListener("click",()=>{
    inp.value+=0
    // console.log("1")
})

divide.addEventListener("click",()=>{
    inp.value+='/'
    // console.log("1")
})

space.addEventListener("click",()=>{
    inp.value+=' '
    // console.log("1")
})

ash.addEventListener("click",()=>{
    inp.value+='#'
})

// 3rd
four.addEventListener("click",()=>{
    inp.value+=4
    // console.log("1")
})

five.addEventListener("click",()=>{
    inp.value+=5
    // console.log("1")
})

six.addEventListener("click",()=>{
    inp.value+=6
    // console.log("1")
})

minus.addEventListener("click",()=>{
    inp.value+='-'
})

// 4th
seven.addEventListener("click",()=>{
    inp.value+=7
    // console.log("1")
})

eight.addEventListener("click",()=>{
    inp.value+=8
    // console.log("1")
})

nine.addEventListener("click",()=>{
    inp.value+=9
    // console.log("1")
})

plus.addEventListener("click",()=>{
    inp.value+='+'
})

// 5th
ac.addEventListener("click",()=>{
    inp.value=""
    // console.log("1")
})

del.addEventListener("click",()=>{
    inp.value=inp.value.toString().slice(0,-1)
    // console.log("1")
})

equal.addEventListener("click",()=>{
    // inp.value+="%"
    inp.value=eval(inp.value)
    // console.log("1")
})

plus.addEventListener("click",()=>{
})