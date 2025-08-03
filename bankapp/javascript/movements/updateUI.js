
import balance from './balance.js';
import deposit from './deposit.js';
import movements from './movements.js'
import withdraw from './withdraw.js';


export default function updateUI(user){
    

   balance(user);
   deposit(user);
   movements(user);
   withdraw(user);
   
}