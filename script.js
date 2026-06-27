const audio=document.getElementById("musica");
const aviso=document.getElementById("click");

audio.volume=1;

audio.play().then(()=>{
    aviso.style.display="none";
}).catch(()=>{

});

document.body.addEventListener("click",()=>{

audio.play();

aviso.style.display="none";

});