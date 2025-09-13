const bars=document.getElementById('bars');
const tagul=document.getElementById('headul');
const closer=document.getElementById('close');
const backg=document.getElementById('backg');

bars.addEventListener('click',()=> {
    tagul.style.display='flex';
    backg.style.display='flex';
    closer.style.display='flex';
    bars.style.opacity='0';
})

closer.addEventListener('click',()=>{
    tagul.style.display='none';
    backg.style.display='none';
    closer.style.display='none';
    bars.style.opacity='1';
})
// backg.addEventListener('click',()=>{
//     tagul.style.display='none';
//     backg.style.display='none';
//     closer.style.display='none';
//     bars.style.display='flex';

// })