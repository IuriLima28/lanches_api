const Pedido = require('../models/pedido');
const Cardapio = require('../models/cardapio');

class PedidoController {

    static async index(req, res) {
        let pedidos = await Pedido.findAll();
        res.status(200).json(pedidos);
    }

    static async show(req, res) {
        const { id } = req.params;

        let pedido = await Pedido.findByPk(id);

        res.status(200).json(pedido);
    }

    static async create(req, res) {
        const { observacoes, status, itens } = req.body;

        // 1. Buscar itens do cardápio
        const cardapioItems = await Cardapio.findAll({
            where: {
                id: itens
            }
        });

        // 2. Calcular total
        const precototal = cardapioItems.reduce((total, item) => {
            return total + Number(item.preco);
        }, 0);

        // 3. Criar pedido
        const pedido = await Pedido.create({
            observacoes,
            status,
            precototal
        });

        res.status(201).json({
            pedido,
            itens: cardapioItems
        });
    }
}

module.exports = PedidoController;