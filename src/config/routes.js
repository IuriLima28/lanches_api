const PedidoController = require('../controllers/pedido_controller') 
const CardapioController = require('../controllers/cardapio_controller') 

 
 function route(app){
     app.get('/pedidos', (req, res)=>{ PedidoController.index(req, res)});
     app.get('/pedido/:id', (req, res)=>{
        PedidoController.show(req, res);
     });
    app.post('/pedido', (req, res)=>{
        PedidoController.create(req,res);
    });
    app.put('/pedido/:id', (req, res) => {
        PedidoController.update(req, res)
    });
    app.delete('/pedido/:id', (req, res) => {
        PedidoController.delete(req, res)

    });
    app.get('/cardapios', (req, res)=>{ CardapioController.index(req, res)});
    app.get('/cardapio/:id', (req, res)=>{
        CardapioController.show(req, res);
     });
    app.post('/cardapio', (req, res)=>{
        CardapioController.create(req,res);
    });
    app.put('/cardapio/:id', (req, res) => {
        CardapioController.update(req, res)
    });
    app.delete('/cardapio/:id', (req, res) => {
        CardapioController.delete(req, res)

    });
 }

 

 module.exports = route