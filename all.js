//Problem-01: New Price for Eid Sale
function newPrice(currentPrice , discount ) {
    // You have to write your code here
    if((discount<=0 || discount>=100) || typeof currentPrice!=="number" || typeof discount !=="number"){
        return "Invalid";
    }
    let discountPrice=(currentPrice * discount) / 100;
    let finalPrice=currentPrice-discountPrice;
    return finalPrice.toFixed(3);
}


//Problem-02: OTP Validation for Zapshift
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

//Problem-03: BCS Final Score Calculator
function finalScore (omr) {
    //write your code here
    if(typeof omr !=="object" || omr.right+omr.wrong+omr.skip!==100){
        return "Invalid";
    }
    else{
        let rightAnswer=omr.right;
        let wrongnswer=omr.wrong*0.5;
        let finalResult=rightAnswer-wrongnswer;
        return Math.round(finalResult);
    }
}

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    //write your code here
    if(!Array.isArray(array)){
        return "Invalid";
    }
    else{
        let haVote=0;
        let naVote=0;
        for(let vote of array){
            if(vote==="ha"){
                haVote++;
            }
            else if(vote==="na"){
                naVote++
            }
        }
        if(haVote>naVote){
            return true;
        }
        else if(haVote===naVote){
            return "equal"
        }
        else{
            return false;
        }
    }
}


//Problem-05: Text Analyzer for an AI Company
function  analyzeText(str) {
    // You have to write your code here
    if(typeof str!="string"){
        return "Invalid";
    }
    if(str.trim() ===""){
        return "Invalid"
    }
    else{
        let words=str.split(" ");
        let longwords=words[0];
        for(let word of words){
            if(word.length>longwords.length){
                longwords=word;
            }
        }
        let token=words.join("").length;
        return{
            longwords,
            token
        }
    }
}


