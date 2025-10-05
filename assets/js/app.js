let increamentBtn = document.querySelector('.increamentBtn')
let decreamentBtn = document.querySelector('.decreamentBtn')
let total = document.querySelector('.total')

increamentBtn.addEventListener('click', ()=>{
   total.value = Number(total.value) + 1
})

decreamentBtn.addEventListener('click', ()=>{
    if(total.value>1){
   total.value = Number(total.value) - 1}
})

total.addEventListener('keyup', ()=>{
    if(total.value<1){
        total.value = 1
    }
})