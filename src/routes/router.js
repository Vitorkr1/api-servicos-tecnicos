const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');

router.get('/', controller.servicos);
router.get('/:id',controller.servicos)
router.post('/',controller.cadastrar)
router.put('/:id', controller.atualizar)
router.delete('/:id',controller.excluir);

module.exports = router;
