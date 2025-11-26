function updateCartCount(){
    let cart = getCart();
    let totalItems = 0;
    cart.forEach(item=>{
        totalItems += item.quantity;
    });

    const countElement = document.getElementById('cart-item-count');
    if (countElement){
        countElement.textContent = totalItems;
        countElement.style.display = totalItems = totalItems > 0 ? 'inline-block' : 'none';
    }
}


document.addEventListener('DOMContentLoaded',()=>{

    const cartButton = document.querySelectorAll('#cart-btn');


         updateCartCount();
            cartButton.forEach(cart=>{
                cart.addEventListener('click', ()=>{
                    const productContainer = event.target.closest('[data-product-id]');
                    if(productContainer){
                        const product = {
                            id:parseInt(productContainer.dataset.productId),
                            name:productContainer.dataset.productName,
                            price:parseFloat(productContainer.dataset.productPrice),
                            quantity:1
                        };
                        addToCart(product);
                        //alert('${product.name} ajouté au panier! Total:${document.getElementById('cart-item-count').textContent}');//
                    }
                })
            })
})