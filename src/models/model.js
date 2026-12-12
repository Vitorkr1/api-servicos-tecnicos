const db = require('../config/db');

async function listar(cliente,status){
  let sql = "SELECT * FROM servicos WHERE 1=1";

  const valores = []

  if(cliente){
    sql += " AND cliente LIKE ?"
    valores.push(`%${cliente}%`)
  }

  if(status){
    sql += " AND status = ?"
    valores.push(status)
  }
  const [rows] = await db.query(sql,valores)
  return rows;

}

async function buscarPeloId(id) {
  const [rows] = await db.query(`SELECT * FROM servicos WHERE id = ?`,[id])
  
  return rows[0];
  
}

async function cadastrar(cliente,descricao,valor,status) {
  const [inserir] = await db.query(`INSERT INTO servicos (cliente,descricao,valor,status) VALUES (?,?,?,?)`,[cliente,descricao,valor,status])
  return inserir
  
}

async function atualizar(id,cliente,descricao,valor,status) {
  const [result] = await db.query(`UPDATE servicos SET cliente = ?,descricao = ? ,valor = ?,status = ? WHERE id = ?`,[cliente,descricao,valor,status,id])
  return result;
  
}
async function excluir(id) {
  const [del] = await db.query(`DELETE FROM servicos WHERE id = ?`, [id])
  return del;
  
}

module.exports = {listar,cadastrar,buscarPeloId, atualizar,excluir};
