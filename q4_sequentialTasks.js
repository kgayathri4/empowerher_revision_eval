async function Sequential(tasks,delay) {
    let results = [];
    for(let task of tasks) {
        try{
            const result = await task();
            results.push(result);
            await new Promise(res => setTimeout(res, delay));
        }catch(err){
            console.log("Task failed:", err);
            break;
        }
    }
    return results;
}

const tasks = [
    () => Promise.resolve("Task 1 completed"),
    () => Promise.resolve("Task 2 completed"),
    () => Promise.reject("Task 3 failed"),
    () => Promise.resolve("Task 4 completed")
]

Sequential(tasks,1000).then(console.log);