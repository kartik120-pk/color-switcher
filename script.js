const buttons = document.querySelectorAll(".button");
const body = document.querySelector("body");

buttons.forEach((button)=>{
    //one color switch
    button.addEventListener("click", (e) =>{
        if(e.target.id==="grey"){
            body.style.backgroundColor = e.target.id;
        }
    })

    //second color switch
    button.addEventListener("click", (e) =>{
        if(e.target.id==="white"){
            body.style.backgroundColor = e.target.id;
        }
    })

    //third color switch
    button.addEventListener("click", (e) =>{
        if(e.target.id==="blue"){
            body.style.backgroundColor = e.target.id;
        }
    })

    //fourth color switch
    button.addEventListener("click", (e) =>{
        if(e.target.id==="yellow"){
            body.style.backgroundColor = e.target.id;
        }
    })
})

