function createCountdown(seconds,onTick,onComplete) {
    let remaining = seconds;
    let timer=null;
    let paused = false;
    let startTime = Date.now();
    function tick() {
        if(paused) return;
        const now = Date.now();
        const elapsed = Math.floor((now - startTime) / 1000);
        remaining = seconds - elapsed;
        if(remaining <= 0) {
            onComplete();
            return;
        }
        onTick(remaining);
        timer = setTimeout(tick, 1000);
    }
    function pause() {
        paused = true;
        clearTimeout(timer);
        seconds = remaining;
    }
    function resume() {
        paused = false;
        startTime = Date.now();
        tick();
    }
    tick();
    return { pause, resume };

}

const countdown = createCountdown(5,
    (t)=>console.log("Remaining:",t),
    ()=>console.log("Countdown complete!")
);
setTimeout(() => countdown.pause(),2000);
setTimeout(() => countdown.resume(),4000);
