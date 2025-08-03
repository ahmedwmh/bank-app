import { total_withdraw_label } from "../public.js";

export default function withdraw(user){

    let total_withdraw = user.movements.map((value)=>{
          return value;
     })
     
     .filter((value)=> {
          return value < 0;
     })

     .reduce((first,second)=>{
          return first + second;
     },0);


     total_withdraw_label.textContent = Math.abs(total_withdraw);
}