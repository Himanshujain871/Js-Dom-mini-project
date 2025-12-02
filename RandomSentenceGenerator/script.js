let btn = document.querySelector("button");
btn.addEventListener("click", generateSentence);
let main=document.querySelector("main");

function generateSentence() {
  let lines=["Hello my name is Himanshu jain","I love programming","I love to travel","I love to play Basketball","I love play chess","I am a web developer","I know HTML CSS and JavaScript","I love to learn new things","I know java and python","I love to read books"];
  let randomIndex = Math.floor(Math.random() * lines.length);
  let sentence = lines[randomIndex];
  let line=document.createElement("p");
  line.innerHTML=sentence;
  let c1=Math.floor(Math.random()*256);
  let c2=Math.floor(Math.random()*256);
  let c3=Math.floor(Math.random()*256);
  let r =Math.floor(Math.random()*360);
  let top=Math.floor(Math.random()*80);
  let left=Math.floor(Math.random()*80);
  line.style.top=`${top}%`;
  line.style.left=`${left}%`;
  line.style.color=`rgb(${c1},${c2},${c3})`;  
  line.style.rotate=`${r}deg`;
  line.style.position="absolute";
  line.style.whiteSpace="nowrap";
  line.style.fontSize=`${Math.floor(Math.random()*30+20)}px`;
  main.appendChild(line);
} 

    