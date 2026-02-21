function validOtp(otp) {
    // You have to write your code here
    if(typeof otp !="string"){
        return "Invalid";
    }
    if(otp.length===8 && otp.startsWith("ph-")){
        return true;
    }    
    else{
        return false;
    }
}

// let output=validOtp(12345678);
// console.log(output);