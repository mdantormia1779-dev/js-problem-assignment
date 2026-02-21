function newPrice(currentPrice , discount ) {
    // You have to write your code here
    if((discount<=0 || discount>=100) || typeof currentPrice!=="number" || typeof discount !=="number"){
        return "Invalid";
    }
    let discountPrice=(currentPrice * discount) / 100;
    let finalPrice=currentPrice-discountPrice;
    return finalPrice.toFixed(3);
}

// let output=newPrice(1500, 20);
// console.log(output);