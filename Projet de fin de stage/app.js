const express = require('express');
const app = express()
const port = 3000;

app.use(express.urlencoded({extended:true}));

app.use(express.static('public'));

app.listen(3001,()=>{
    console.log('Serveur démarré sur https://localhost:${port}');
    
})

app.get('app.js',(req,res)=>{
    const productId = req.body.productId;
    const quantity = parseInt(req.body.quantity, 10);
    const customerName = req.body.customerName;
    const customerSurname = req.body.customerSurname;
    const customerMail = req.body.customerMail;
    const customerMobile = req.body.customerMobile;

    if(!productId || quantity <=0 || !customerName){
        return res.status(400).send('Données de commande invalides.');
    }
    const dbProducts = {
        
    };
    const product = dbProducts[productId];
    if(!product){
        return res.status(404).send('Produit non trouvé.');
    }

    const finalPrice = product.price;
    const totalAmount = finalPrice*quantity;

    res.send('<h1>Commande Réussie 🎉</h1>');
})