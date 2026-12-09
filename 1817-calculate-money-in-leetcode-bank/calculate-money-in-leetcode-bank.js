/**
 * @param {number} n
 * @return {number}
 */
var totalMoney = function(n) {

    let total = 0
    let monday =1

    for(let i =0; i<n; i++){
        let deposit = monday +(i%7)

     total+=deposit

     if(i%7===6){
     monday ++
     }
    }

    return total
    
};