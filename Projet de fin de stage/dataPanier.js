const CART_key ='mySiteCart';
function getCart(){
    const cartString = localStorage.getItem(CART_key);
    return cartString ? JSON.parse(cartString):[];
}
function saveCart(cart){
    localStorage.setItem(CART_key,JSON.stringify(cart));
}