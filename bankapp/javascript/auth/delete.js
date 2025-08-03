import { delete_account_form,delete_user_name } from "../public.js";
import { accounts } from "../accounts.js";
import updateUI from "../movements/updateUI.js";

export default function delete_user(user){
    delete_account_form.addEventListener('submit', function(){
        delete_account(event,user);
    })
}

function delete_account(event,user){
    event.preventDefault();

    const get_name = delete_user_name.value;
    const index = accounts.findIndex(function(value){
        return value.owner === user.owner;
    });
    if(get_name === user.owner){
         if(index !== -1){
                accounts.splice(index,1);

                const ob = {
                    movements : [0,0,0],
                }
        
        updateUI(ob);

        setTimeout(function(){
            alert("the account deleted successfully");
        },100);
    }

    }



   
   
}