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

// let output=gonoVote(["ha", "na", "ha"]);
// console.log(output);
