const timeout=setInterval(()=>{
    const div=document.querySelector('[data-mj="footer-bottom"]');
             console.log(div);
    if(!!div){
         clearInterval(timeout)
         console.log(div);
         
        }
},0)