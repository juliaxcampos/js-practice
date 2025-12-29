let operator;
let num1;
let num2;
let numbers = [];

document
  .getElementById("submitCalc")
  .addEventListener("submit", function (event) {
    // Previne o comportamento padrão do evento (o envio do formulário e o recarregamento da página)
    event.preventDefault();
  });

let enter = document.querySelectorAll("button").forEach((button) => {
  button.onclick = function () {
    let floatEnter = parseFloat(this.value);
    if (isNaN(floatEnter)) {
      startCalc();
      if (operator === undefined) {
        operator = this.value;
      }
    } else {
      numbers.push(floatEnter);
      console.log(numbers);
    }
  };
});

function divisao() {
  if (num2 === 0) {
    alert("Operação inválida");
  } else {
    console.log(num1 / num2);
  }
}

function multiplicacao() {
  console.log(num1 * num2);
}

function soma() {
  console.log(num1 + num2);
}

function startCalc() {
  if (num1 === undefined) {
    num1 = parseFloat(numbers.join(""));
    numbers = [];
  } else {
    num2 = parseFloat(numbers.join(""));
    if (operator === "+") {
      soma();
    } else if (operator === "-") {
      subtracao();
    } else if (operator === "x") {
      multiplicacao();
    } else if (operator === "/") {
      divisao();
    } else {
      alert("Operação inválida");
    }
    numbers = [];
    operator = "";
  }
}

function subtracao() {
  console.log(num1 - num2);
}
