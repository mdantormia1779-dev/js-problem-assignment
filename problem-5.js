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

// let output=analyzeText("Programming is fun");
// console.log(output);