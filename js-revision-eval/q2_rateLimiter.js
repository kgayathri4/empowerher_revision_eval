function createRateLimiter(limit,interval) {
    let count = 0;
    let lastReset= Date.now();
    return function() {
        const now = Date.now();
        if (now - lastReset > interval) {
            count = 0;
            lastReset = now;
        }
        if(count >= limit) {
            return "Blocked: Too many calls"
        };
        count++;
        return "Call allowed"
    };
}

const limiter=createRateLimiter(2,3000);
console.log(limiter()); 
console.log(limiter());
console.log(limiter());