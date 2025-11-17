import { userInfo,greet } from "./greet.js";
import { p1,p2,p3, user} from "./people.js";

greet(p1);
greet(p2);
greet(p3);
userInfo(
    user.name,
    user.age,
    user.gender,
    user.major,
    user.postion,
    user.salary
)

console.log(p1, p2, p3);
console.log(user)