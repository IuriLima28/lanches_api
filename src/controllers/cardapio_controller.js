const database = require('../config/database')
const Cardapio = require('../models/cardapio')

class CardapioController{
    static async index(req, res){
        let cardapios = await Cardapio.findAll();

        res.send(JSON.stringify(cardapios)); 
    }

    static async show(req, res){
    const {id} = req.params;
    let cardapio = await Cardapio.findByPk(id);



        res.send(JSON.stringify(cardapio))
    }

    static async create(req, res){
        const {name, categoria, descricao, preco} = req.body;
        let cardapio = await Cardapio.create({
            name: name,
            categoria: categoria,
            descricao: descricao,
            preco: preco
    });
    cardapio.save();
        res.send(JSON.stringify(cardapio));

    }

    static async update(req, res){ 
        const {id} = req.params;
        const {name, categoria, descricao, preco} = req.body;
        let cardapio = await Cardapio.findByPk(id);
        console.log(cardapio)

        if(name !== undefined) cardapio.name = name;
        if(categoria !== undefined) cardapio.categoria = categoria;
        if(descricao !== undefined) cardapio.descricao = descricao;
        if(preco !== undefined) cardapio.preco = preco;

        await cardapio.save();


        res.send(JSON.stringify({success: true}))



    }

    static async delete(req, res){
        const { id } = req.params;
        let cardapio = await Cardapio.findByPk(id);
        cardapio.destroy();

        res.send(JSON.stringify({ success : true }));
    }

}



module.exports = CardapioController;