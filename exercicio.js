// 1.

for(let i = 11; i <= 10; i++) {  
    if(i > 10, "fim!")
    console.log(i)    
}

// 2.

let numero = Number(prompt("Digite um numero: "))

for(let num = numero ; num <= 50; num+=5) {
        console.log(num)
}

3.

let n = Number(prompt("Digite um numero (n): "))
soma = 0
for(let i = 1; i <= n; i++){
    soma = soma + i
    console.log("A soma de 1 até" + n + "é:" + soma)

    
}


// intermediario 

// 1.

for(let i = 2; i <= 50; i+=2) {
    console.log(i)
}


// 4. 

let senha = ""

while(senha != "1234") {
    senha = prompt("Qual a senha? ")
    console.log("Voce digitou: ", senha)}