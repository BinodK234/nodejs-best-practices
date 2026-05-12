console.log('starting timers...');
setTimeout(() => {
    console.log('timeout after is')

}, 1000);

const interValId = setInterval(() => console.log('interval every 2 seconds'), 2000)

setTimeout(() => {
    clearInterval(interValId);;
    console.log('Interval cleared');
    
}, 7000);

setImmediate(()=> console.log('Immediate fired')
)

console.log('end');
