/**
 * @param {number[][]} rectangles
 * @return {number}
 */
var countGoodRectangles = function(rectangles) {
    

     let maxSide = 0;
    let count = 0;

    for (let i = 0; i < rectangles.length; i++) {
        let side = Math.min(rectangles[i][0], rectangles[i][1]);

        if (side > maxSide) {
            maxSide = side;
            count = 1;
        } 
        else if (side === maxSide) {
            count++;
        }
    }

    return count;
};