var btn  = document.querySelector('button')
var h1 = document.querySelector('h1')
var inner = document.querySelector('#innerbar')




btn.addEventListener('click',function(){
    btn.style.pointerEvents = 'none';
    btn.style.opacity = 0.7;
    let num =  Math.floor(Math.random()*100)+20;
    let process= 0;

    let start=  setInterval(()=>{
        process++;
        h1.innerHTML = process +'%';
        inner.style.width = process+'%';
        if(process>=100){
            clearInterval(start);
            btn.innerHTML = 'Downloaded'
            btn.style.opacity = 0.5
        }

    },num)
    
})


