
import {auth_username_input,auth_pin_input} from '../public.js'
import { accounts } from "../accounts.js";
import updateUI from '../movements/updateUI.js';
import loans from './loans.js';
import delete_user from './delete.js';


export default function login(e){
    e.preventDefault();
    const get_user_name = auth_username_input.value.trim();
    const get_user_pin = Number(auth_pin_input.value);

    if(!get_user_name){
        alert("the user_name input is required !");
        return;
    }
    if(get_user_pin === 0){
        alert("the pin  input is required !");
        return;
    }

    const selected_user = accounts.find(function(user){
        return get_user_name === user.owner && get_user_pin === user.pin;
    });

    if(selected_user){
         updateUI(selected_user);
         loans(selected_user);
         delete_user(selected_user);
    }
    else{
        alert("user not found");
    }


    
}