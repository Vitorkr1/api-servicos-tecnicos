const model = require('../models/model');
const {validarId,validarTextos,validarStatus,validarValor}  = require('../utils/validacoes')

async function servicos(req, res) {
    try{
        const {id} = req.params
        const {cliente,status} = req.query

        if(id){
            const idNumerico = Number(id)

            
            if(!validarId(id)){
                return res.status(400).json({message:"id invalido!"})
            }
            const servico = await model.buscarPeloId(idNumerico)

            if(!servico){
                return res.status(404).json({message:"servico nao encontrado"})
            }
            return res.status(200).json(servico)
        }

        if(cliente !== undefined && !validarTextos(cliente)){
            return res.status(400).json({message:"filtro de cliente Invalido!!"})
        }
        if(status !== undefined && !validarStatus(status)){
            return res.status(400).json({message:"filtro de status inválido!!"})
        }


        const servicos = await model.listar(cliente,status);
        return res.status(200).json(servicos);


    } catch (error){
        console.log(error);
        
       return res.status(500).json({message:"Error interno"});
    }
}



async function cadastrar(req,res) {
    try{
        const {cliente,descricao,valor,status} = req.body

        if(!validarTextos(cliente)){
            return res.status(400).json({message:"Nome do cliente invalido!"})
        }

        if(!validarTextos(descricao)){
            return res.status(400).json({message:"descrição invalida!"})

        }

        if(!validarValor(valor)){
            return res.status(400).json({message:"valor invalido!"})
        }
        if(!validarStatus(status)){
            return res.status(400).json({message:"status invalido!"})
        }


        const resultado = await model.cadastrar(
            cliente.trim(),
            descricao.trim(),
            valor,
            status
        );
        return res.status(201).json({message:"Serviço cadastrado com sucesso", id: resultado.insertId})



      }catch (error){
        console.error(error);
        return res.status(500).json({message:"erro ao cadaastrar"})
        
      }
    
    
}

async function atualizar(req,res) {
    try{
       const {id} = req.params
       const idNumerico = Number(id)
       if(!validarId(id)){
        return res.status(400).json({message:"Id invalido"})

       }
       const {cliente,descricao,valor,status} = req.body

       if(!validarTextos(cliente) || !validarTextos(descricao)){
        return res.status(400).json({message:"cliente ou descrição invalidos!"})
       }

       if(!validarStatus(status)){
        return res.status(400).json({message:"status invalido!"})
       }
       
       if(!validarValor(valor)){
        return res.status(400).json({message:"valor invalido!"})
       }


       const result = await model.atualizar(idNumerico,cliente.trim(),descricao.trim(),valor,status)
       if(result.affectedRows === 0){
        return res.status(404).json({message:"serviço nao encontrado / id inexistente"})
       }
       return res.status(200).json({message:"dados foram atualizados", id: Number(id)})
    
    }catch(error){
        res.status(500).json({message:"error no servidor!"})
    }
}

async function excluir(req,res) {
    try{
    const {id} = req.params;

    const idNumerico = Number(id);

    if(!validarId(id)){
        return res.status(400).json({message:"Id invalido!"})

    }

    const result = await model.excluir(idNumerico);
    if(result.affectedRows === 0){
        return res.status(404).json({message:`O serviço pelo id: ${id} não foi encontrado!`})
    }
    res.status(200).json({message:"serviço excluido!"})
    
    }catch(error){
        res.status(500).json({message:"error no servidor"})
    }

}



module.exports = { servicos , cadastrar,atualizar,excluir};
