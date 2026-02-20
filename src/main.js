import iziToast from "izitoast";
import { getImagesByQuery } from "./js/filmApi";
import { createMarkup } from "./js/functions";
import { hideLoad, showLoad } from "./js/functions";
const form = document.querySelector('.form')
import 'izitoast/dist/css/iziToast.min.css';


form.addEventListener('submit', handleSubmbit)

hideLoad() 
function handleSubmbit(event) {
    event.preventDefault()

    
    const inputValue = event.target.elements.filmName.value

    
    if (inputValue.trim().length === 0) {
        return
    }
showLoad()
    getImagesByQuery(inputValue)
        .then(data => {
            createMarkup(data)
        })
        .catch(() => {
            iziToast.error({
            message:"Не можливо знайти данний фільм"
        });
        
        })
        .finally(() => {
        hideLoad()
    })
}
