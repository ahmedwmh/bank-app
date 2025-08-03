
import { total_deposit_label } from "../public.js";


export default function deposit(user){


     let total_deposit = user.movements.map((value)=>{
          return value;
     })
     
     .filter((value)=> {
          return value > 0;
     })

     .reduce((first,second)=>{
          return first + second;
     },0);

     total_deposit_label.textContent = total_deposit;
}