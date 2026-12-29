class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
         const timeMap = new Map();
    const n = position.length;

    if(n===1)
    return 1;

    for (let i = 0; i < n; i++) {
        let time = (target - position[i]) / speed[i];
        timeMap.set(position[i], time);
    }

    const sorted = [...timeMap.entries()].sort((a, b) => b[0] - a[0])
    console.log(sorted)

    const arrivalTime = [];
    let fleet = 1;
    arrivalTime.push(sorted[0][1]);
    for (let i = 1; i < sorted.length; i++) {
        let currTime = sorted[i][1];
        let prevTime = arrivalTime[arrivalTime.length - 1];

        if (currTime > prevTime) {
            fleet++;
            arrivalTime.push(currTime)

        }
    }

    return fleet;
    }
}
