
import { accounts } from '../accounts.js';
import updateUI from '../movements/updateUI.js';
import {loans_user_name_input,loans_amount_input,loans_btn} from '../public.js'

export default function loans(user){
    
   loans_btn.addEventListener('click',function(){
        transfare_amount(event,user)
   })
}

function transfare_amount(event,user){
    console.log(user);
    event.preventDefault();
    
    const get_user = loans_user_name_input.value;
    const get_amount = Number(loans_amount_input.value);
    
    const loans_user = accounts.find((value)=>{
        return value.owner === get_user;
    });

    if(loans_user && loans_user.owner !== user.owner){

         if(user.total_balance >= get_amount){

            user.movements.push(-get_amount);
            loans_user.movements.push(get_amount);
            updateUI(user);

            loans_user_name_input.value = '';
            loans_amount_input.value = '';

           setTimeout(function(){
                 alert("tranfare successfully done ");
           },100);

        }
        else{
            alert("amount ❌" );
        }
    }
    else {
        alert("user name not exsits");
    }
    
        
}