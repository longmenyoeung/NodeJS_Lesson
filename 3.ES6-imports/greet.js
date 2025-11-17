function greet(username){
    console.log('Hello', username);
}
function userInfo(name, age, gender, postion, salary){
    console.log(
        `
        ${name}
        ${age}
        ${gender}
        ${postion}
        ${salary}
        `
    )
}

// Tell ohter files can use this function
export {greet, userInfo};