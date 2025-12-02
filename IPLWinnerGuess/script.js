let tname = document.querySelector(".tname");
let btn = document.querySelector("#guessButton");
let main = document.querySelector("main");
let teams=[
  {name:"CSK",
    primaryColor:"#FFFF00",
    secondaryColor:"#0000FF"
  },
  {name:"MI",
    primaryColor:"#0000FF",
    secondaryColor:"#FFFF00"
  },
  {name:"RCB",
    primaryColor:"#FF0000",
    secondaryColor:"#000000"
  },
  {name:"KKR",
    primaryColor:"#4B0082",
    secondaryColor:"#FFD700"
  },
  {name:"SRH",
    primaryColor:"#FF8C00",

    secondaryColor:"#000000"
  },
  {name:"DC",
    primaryColor:"#0000FF",
    secondaryColor:"#e2cdcdff"
  },
  {name:"PBKS",
    primaryColor:"#800000",
    secondaryColor:"#d2ceceff"
  },
  {name:"RR",
    primaryColor:"#0000FF",
    secondaryColor:"#FF4500"
  }

];
btn.addEventListener("click",function(){
  let randomIndex = Math.floor(Math.random()*teams.length);
  let selectedTeam = teams[randomIndex];
  tname.innerText = selectedTeam.name;
  main.style.backgroundColor= selectedTeam.primaryColor;
  tname.style.backgroundColor = selectedTeam.secondaryColor;
});