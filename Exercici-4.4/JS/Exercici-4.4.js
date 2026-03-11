  function calcular(operacio) {
    
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let resultat; 

    switch (operacio) {
      case '+':
        resultat = num1 + num2;
        break;
      case '-':
        resultat = num1 - num2;
        break;
      case '*':
        resultat = num1 * num2;
        break;
      case '/':
        resultat = num1 / num2;
        break;
      }

    document.getElementById("resultat").innerHTML = resultat.toFixed(2);
  }