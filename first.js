let moodBtn =document.querySelector("#mood");
let body =document.querySelector("body");
let currMood ="Light"
moodBtn.addEventListener("click",()=>{
    if(currMood==="Light"){
        currMood ="dark";
      body.classList.add("dark");
      body.classList.remove("light");
    } else{
        currMood ="Light"
       body.classList.add("light");
       body.classList.remove("dark");
    }

    console.log(currMood);
});


