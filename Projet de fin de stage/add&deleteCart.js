function addToCart(product){
    let cart = getCart();
    const existingProduct = cart.find(item=>item.id===product.id);
    if(existingProduct){
        existingProduct.quantity+=product.quantity;
    }else{
        cart.push(product);
    }
    saveCart(cart);
    updateCartCount();
}

function removeItemFromCart(productId){
    let cart = getCart();
    cart = cart.filter(item=>item.id !== productId);

    saveCart(cart);
    updateCartCount();
}