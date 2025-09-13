const bar =document.getElementById('bars');
const nav=document.getElementById('ulclass');

let l=0;
bar.addEventListener( 'click',()=>{
    if(l==0){
        nav.style.right='0';
        l=1;
    }
    else{
        nav.style.right='-220px';
        l=0;
    }

})