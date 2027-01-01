class Solution {
    /**
     * @param {number[]} flowerbed
     * @param {number} n
     * @return {boolean}
     */
    canPlaceFlowers(flowerbed, n) {
        
        for (let i = 0; i < flowerbed.length; i++) {
            const spotEmpty = flowerbed[i] === 0;
            const leftEmpty = i === 0 || flowerbed[i - 1] === 0;
            const rightEmpty = i === flowerbed.length - 1 || flowerbed[i + 1] === 0;

            if (spotEmpty && leftEmpty && rightEmpty) {
                flowerbed[i] = 1;
                n--;
            }
        }

        return n <= 0
    }
}

