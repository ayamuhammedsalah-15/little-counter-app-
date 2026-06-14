
let count= 0 
let countEl=document.getElementById("count-el")
let resultEl = document.getElementById("result-el")

function increment() {
    count =count+1
    countEl.textContent =count
}

function save() {
    let result = count + " - "
    resultEl.textContent += result
    countEl.innerText = 0 
    count=0
}



