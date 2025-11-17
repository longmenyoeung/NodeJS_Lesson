import EventEmitter from 'events'

// create Instance
const customEmitter = new EventEmitter()

//1. on: listen/register for an event
//2. one: listen/reginster for an event
//3. emit emit/call an event

// customEmitter.on('respone', (name, id) => {
//     console.log(`user: ${name} id:${id}`)
// });
customEmitter.once('respone', (name, id) => {
    console.log(`user: ${name} id:${id}`)
});

customEmitter.emit('respone', 'Men Yeoung', 18)
customEmitter.emit('respone', 'MaMa', 19)
