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


// let output=finalScore({ right: 30, wrong: 30, skip: 40 });
// console.log(output);