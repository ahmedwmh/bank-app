import login from "./auth/login.js";
import { login_form } from "./public.js";




let arr = [0,0,0];


arr.reduce(function(first,second){
    return first + second;
},0);


login_form.addEventListener('submit', login);

