function validarId(id){
  const idNumerico = Number(id)
  return Number.isInteger(idNumerico) && idNumerico > 0;
}

function validarTextos(texto){
  return typeof texto === "string" && texto.trim() !== "";
}

function validarValor(valor){
  return typeof valor === "number" && 
  Number.isFinite(valor) && 
  valor >= 0;
}

function validarStatus(status){
  const statusPermitidos = [
    "pendente",
    "em atendimento",
    "concluido",
    "cancelado"    
  ];

  return statusPermitidos.includes(status);

}
module.exports = {validarId,validarTextos,validarValor,validarStatus}