var inc=document.querySelector(".inc");
var dec=document.querySelector(".dec");
let count=0;
inc.addEventListener("click",function(){
    count++;
    document.querySelector("#num").innerText=count;
}); 
dec.addEventListener("click",function(){
    count--;
    document.querySelector("#num").innerText=count;
}   
);