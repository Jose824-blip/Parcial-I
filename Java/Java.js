document.getElementById("btnConvertir").addEventListener("click", function () {
  const temp = parseFloat(document.getElementById("temp").value);
  const tipo = document.getElementById("tipo").value;

  if (isNaN(temp)) {
    alert("Ingrese una temperatura válida.");
    return;
  }

  let resultado = "";
  if (tipo === "c") {

    resultado = ((temp - 32) * 5 / 9).toFixed(2) + " °C";
  } else {

    resultado = ((temp * 9 / 5) + 32).toFixed(2) + " °F";
  }

  alert("El resultado es: " + resultado);
});

document.getElementById("btnCalcular").addEventListener("click", function () {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = parseInt(document.getElementById("edad").value);
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const sexo = document.getElementById("sexo").value;

  if (!nombre || isNaN(edad) || isNaN(peso) || isNaN(altura)) {
    alert("Complete todos los campos correctamente.");
    return;
  }

  let tmb = 0;
  if (sexo === "hombre") {
    tmb = 10 * peso + 6.25 * altura - 5 * edad + 5;
  } else {
    tmb = 10 * peso + 6.25 * altura - 5 * edad - 161;
  }

  alert(nombre + ", tu Tasa Metabolica Basal (TMB) es: " + tmb.toFixed(2) + " calorías al día");
});
