let body = document.querySelector("body") 
let btn = document.querySelectorAll(".btn")
let box = document.querySelectorAll(".tab-box")
for(let i = 0; i < btn.length; i++){
    btn[i].onclick = function(){
        let thisBtn = btn[i]

        for(let y = 0; y<btn.length; y++){
            btn[y].classList.remove("active")

        }

        thisBtn.classList.add("active")



        let tabID = thisBtn.getAttribute("data-tabs")
        let thisTab = document.querySelector(tabID)
        for (let j = 0; j < box.length; j++){
            box[j].classList.remove("active")
        }

        thisTab.classList.add("active")
    }
}

document.querySelector(".btn:nth-child(1)").click()



let akardeon = document.querySelectorAll(".akardion")
let info = document.querySelector(".info")
let block = document.querySelectorAll(".blok")

for(let f = 0; f< akardeon.length; f++){
    akardeon[f].onclick = function(){
        let area = akardeon[f].lastElementChild
        area.classList.toggle("hidden")
       
        if(!area.classList.contains("hidden")){
           
            block[f].style.borderBottom = "none"
            block[f].style.borderBottomLeftRadius = "0"
            block[f].style.borderBottomRightRadius = "0"
        }
        if(area.classList.contains("hidden")){
            
            block[f].style.borderBottom = "2px solid #0051FF"
            block[f].style.borderBottomLeftRadius = "10px"
            block[f].style.borderBottomRightRadius = "10px"
        }

        //  for(let k=0; k<akardeon.length; k++){
        //     if(akardeon[f] !== akardeon[k]){
        //        akardeon[k].lastElementChild.classList.add("hidden")
        //     }

        // }
    }
}

// ================
let cardAdd = document.querySelectorAll(".card_add")
for(let l = 0 ; l< cardAdd.length; l++){
    cardAdd[l].onclick = function(){
        let overlay = document.createElement("div") 
        overlay.classList.add("overlay")
        body.append(overlay)

        overlay.innerHTML = 
        `
        <div class="modal">
        <button class = "btn-close">X</button>
        <h1 class="h1-add">Виставте свій автомобіль</h1>
        <input class="input-add" type="text" placeholder="Вставте адресу зображення">
        <input class="input-add" type="text" placeholder="Впешіть ціну">
        <button class ="btn-add">Готово</button>
        </div>
        `


        let btnClose = document.querySelector(".btn-close")
        btnClose.onclick = function(){
            overlay.remove()
        }

        let modal = document.querySelector('.modal')
        let btnAdd = document.querySelector('.btn-add')
        btnAdd.onclick = function(){
            overlay.remove()
            let inputAdd = modal.querySelectorAll('.input-add')
            cardAdd[l].className = 'card'
            cardAdd[l].innerHTML =`
            <img class="card-img" src="${inputAdd[0].value}">
            <p class="cena">${inputAdd[1].value} $</p>
            <button class="card-btn">Купити</button>
            `
        }
    }
}
