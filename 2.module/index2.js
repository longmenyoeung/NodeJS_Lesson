const userInfo = require('./greet')
const { user1,user2, user3 } = require('./user');

// user1
userInfo(
    user1.name,
    user1.age,
    user1.gender
);
// user1
userInfo(
    user2.name,
    user2.age,
    user2.gender
);
// user3
userInfo(
    user3.name,
    user3.age,
    user3.gender
);