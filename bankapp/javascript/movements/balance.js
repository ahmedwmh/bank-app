import { balance_label } from "../public.js";


export default function balance(user){
    
    let total = user.movements.map((value)=>{
        return value;
    }).reduce((first,second)=>{
        return first + second;
    });

    user.total_balance = total;

   

    balance_label.textContent = total;
}