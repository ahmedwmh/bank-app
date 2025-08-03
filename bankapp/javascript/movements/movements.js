import { movements_container } from "../public.js";

export default function movements(user){

    

    user.movements.forEach(function(value){

    const label_text = value > 0 ? 'deposit' : 'withdraw';  
    const label = value > 0 ? 'pos' : 'neg';  


        const htmlCode  = 
    `
         <div class="box">
                <div class="${label}-label">
                    ${label_text}
                </div>
                <p class="mov">
                $${value}
                </p>
            </div>
    `;

    movements_container.insertAdjacentHTML('afterbegin',htmlCode);

    })
}