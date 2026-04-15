let choice = document.querySelectorAll(".menu")
let point = document.querySelector(".point")
let pointc = document.querySelector(".point-c")
let n = document.querySelector(".name")
let msg = document.querySelector(".messege")
let reset = document.querySelector(".reset")

reset.addEventListener("click",()=>{
    location.reload();
})


let namee = prompt("Enter your name")
let upp = namee;

if (upp != null){
n.innerText = upp.toUpperCase();

}
else{
    n.innerText = "YOU";
    upp = n.innerText
}

sessionStorage.setItem = {
   
    nam : "upp"
 }

let us = 0;
let cs = 0;

let showwinn = (uw , uc , gc)=>{
    
    
    if (uw){
        msg.innerText = (`you won, because ${upp} choose ${uc} and comp choose ${gc}`);
        msg.style.backgroundColor = "green";
us++
point.innerText = us;
        // console.log("you win")
    } else{
        msg.innerText = (`you lose, because ${upp} choose ${uc} and comp choose ${gc}`);
        cs++
pointc.innerText = cs;
        msg.style.backgroundColor = "red";
// msg.innerText = (`you lose`);
        // console.log("you lose")
    }
}

let ccc =()=> {
    let ra = ["rock", "paper", "scissor"]
    let cc =  Math.floor(Math.random() * 3)
 return ra[cc];
}

let ran = (uc)=>{
    let gc = ccc()
    // console.log (uc )
    // console.log (gc )

if (uc === gc){
msg.innerText = (`Match Draw because both choose ${uc}`);
msg.style.backgroundColor = "rgba(37, 36, 36, 0.49)";
}
else{
    let uw = true;
    if(uc === "rock"){
        uw = gc === "paper" ? false : true ;
    } else if (uc === "paper"){
   uw =  gc === "scissor" ? false :true;
    } else {
        uw = gc === "rock" ? false : true ;
    }
    showwinn(uw , uc, gc)
} 
    


} 

choice.forEach((c)=>{
    c.addEventListener("click", (d)=>{
        // console.log(d.target.id)
let uc = c.getAttribute.id
        ran(uc);
        // winn.forEach((w)=>{
        //     console.log(w[0].id ,w[1].id)
        //     if (d.target.id === w[0].id ,w[1].id){
        //         console.log("jai")
        //     }
        // })

    });
});


//    console.log(p.childNodes[1].childNodes[1]) // point user

//    let un = p.childNodes[1].childNodes[3]
//   console.log(un)
//   if (upp != undefined){
//    un.innerText = upp.toUpperCase()
// }
// else{
//     un.innerText = ("ME")
//    }



//    console.log(p.childNodes[1].childNodes[3]) // innertext user
//    console.log(p.childNodes[3].childNodes[1]) // point computer
//    console.log(p.childNodes[3].childNodes[3]) // name computer  




// messege








