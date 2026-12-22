
var MyCalendarTwo = function() {
    this.bookings = [];
    this.overlaps = [];
};

/** 
 * @param {number} startTime 
 * @param {number} endTime
 * @return {boolean}
 */
MyCalendarTwo.prototype.book = function(startTime, endTime) {
    for (const [start, end] of this.overlaps) {
        if (startTime < end && endTime > start) {
            return false;
        }
    }

    for (const [start, end] of this.bookings) {
        const overlapStart = Math.max(startTime, start);
        const overlapEnd = Math.min(endTime, end);

        if (overlapStart < overlapEnd) {
            this.overlaps.push([overlapStart, overlapEnd]);
        }
    }

    this.bookings.push([startTime, endTime]);

    return true;
};

/** 
 * Your MyCalendarTwo object will be instantiated and called as such:
 * var obj = new MyCalendarTwo()
 * var param_1 = obj.book(startTime,endTime)
 */
