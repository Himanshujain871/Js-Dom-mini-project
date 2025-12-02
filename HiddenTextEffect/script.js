let line=document.querySelector('h1');
let letter='ABCDEFGHIJKLMNOPQRSTUVWXYZabxcqwertyuiopghjklzmnv1234567890!@#$%^&*';
let text=line.innerText;
let itr=0;
function randomText(){
  let str=text.split('').map((char,idx)=>{
    if(idx<itr){
      return char;
    }
    return letter.split('')[Math.floor(Math.random()*letter.length)]
  }).join('');
  line.innerText=str;
  itr+=0.25;
}
setInterval(randomText,30);
