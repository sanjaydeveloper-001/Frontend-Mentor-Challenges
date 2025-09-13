const box1 = document.getElementById('box1');
const box2 = document.getElementById('box2');
const box3 = document.getElementById('box3');
const pak1 = document.getElementById('pk1');
const pak2 = document.getElementById('pk2');
const pak3 = document.getElementById('pk3');
const remote = document.getElementById('remote');

remote.addEventListener('click', () => {

    if( box1.classList.contains('dobor')){
        box1.className="box debor"
        box2.className="box dobor"
        box3.className="box debor"

        pak1.className="pakkam none"
        pak2.className="pakkam block"
        pak3.className="pakkam none"
    }
    else if(box2.classList.contains('dobor')){
        box1.className="box debor"
        box2.className="box debor"
        box3.className="box dobor"

        pak1.className="pakkam none"
        pak2.className="pakkam none"
        pak3.className="pakkam block"
    }
    else if(box3.classList.contains('dobor')){
        box1.className="box dobor"
        box2.className="box debor"
        box3.className="box debor"

        pak1.className="pakkam block"
        pak2.className="pakkam none"
        pak3.className="pakkam none"
    }
})

//Down arraow 

const dp1 = document.getElementById('dp1');
const dp2 = document.getElementById('dp2');
const dp3 = document.getElementById('dp3');
const dp4 = document.getElementById('dp4');
const db1 = document.getElementById('db1');
const db2 = document.getElementById('db2');
const db3 = document.getElementById('db3');
const db4 = document.getElementById('db4');
const arrow1 = document.getElementById('arrow1');
const arrow2 = document.getElementById('arrow2');
const arrow3 = document.getElementById('arrow3');
const arrow4 = document.getElementById('arrow4');

const remote2=document.getElementById('remote2');

let currentBoxIndex = 1;

dp1.addEventListener('click', () => {

    currentBoxIndex = 1;

    if(db1.classList.contains('pnone')){
        db1.className="downbrief pblock"
        db2.className="downbrief pnone"
        db3.className="downbrief pnone"
        db4.className="downbrief pnone"
        arrow1.style.transform="rotate(180deg)"
        arrow2.style.transform="rotate(0deg)"
        arrow3.style.transform="rotate(0deg)"
        arrow4.style.transform="rotate(0deg)"

        arrow1.style.color="hsl(0, 94%, 66%)"
        arrow2.style.color="hsl(231, 69%, 60%)"
        arrow3.style.color="hsl(231, 69%, 60%)"
        arrow4.style.color="hsl(231, 69%, 60%)"

    }
    else{
        db1.className="downbrief pnone"
        arrow1.style.transform="rotate(0deg)"
        arrow1.style.color="hsl(231, 69%, 60%)"
    }

    currentBoxIndex = (currentBoxIndex % 4) + 1;
})

dp2.addEventListener('click', () => {

    currentBoxIndex=2;

    if(db2.classList.contains('pnone')){
        db1.className="downbrief pnone"
        db2.className="downbrief pblock"
        db3.className="downbrief pnone"
        db4.className="downbrief pnone"
        arrow1.style.transform="rotate(0deg)"
        arrow2.style.transform="rotate(180deg)"
        arrow3.style.transform="rotate(0deg)"
        arrow4.style.transform="rotate(0deg)"

        arrow1.style.color="hsl(231, 69%, 60%)"
        arrow2.style.color="hsl(0, 94%, 66%)"
        arrow3.style.color="hsl(231, 69%, 60%)"
        arrow4.style.color="hsl(231, 69%, 60%)"
    }
    else{
        db2.className="downbrief pnone"
        arrow2.style.transform="rotate(0deg)"
        arrow2.style.color="hsl(231, 69%, 60%)"
    }

    currentBoxIndex = (currentBoxIndex % 4) + 1;
})

dp3.addEventListener('click', () => {

    currentBoxIndex=3;

    if(db3.classList.contains('pnone')){
        db1.className="downbrief pnone"
        db2.className="downbrief pnone"
        db3.className="downbrief pblock"
        db4.className="downbrief pnone"
        arrow1.style.transform="rotate(0deg)"
        arrow2.style.transform="rotate(0deg)"
        arrow3.style.transform="rotate(180deg)"
        arrow4.style.transform="rotate(0deg)"

        arrow1.style.color="hsl(231, 69%, 60%)"
        arrow2.style.color="hsl(231, 69%, 60%)"
        arrow3.style.color="hsl(0, 94%, 66%)"
        arrow4.style.color="hsl(231, 69%, 60%)"
    }
    else{
        db3.className="downbrief pnone"
        arrow3.style.transform="rotate(0deg)"
        arrow3.style.color="hsl(231, 69%, 60%)"
    }

    currentBoxIndex = (currentBoxIndex % 4) + 1;
})

dp4.addEventListener('click', () => {

    currentBoxIndex=4;

    if(db4.classList.contains('pnone')){
        db1.className="downbrief pnone"
        db2.className="downbrief pnone"
        db3.className="downbrief pnone"
        db4.className="downbrief pblock"
        arrow1.style.transform="rotate(0deg)"
        arrow2.style.transform="rotate(0deg)"
        arrow3.style.transform="rotate(0deg)"
        arrow4.style.transform="rotate(180deg)"

        arrow1.style.color="hsl(231, 69%, 60%)"
        arrow2.style.color="hsl(231, 69%, 60%)"
        arrow3.style.color="hsl(231, 69%, 60%)"
        arrow4.style.color="hsl(0, 94%, 66%)"
    }
    else{
        db4.className="downbrief pnone"
        arrow4.style.transform="rotate(0deg)"
        arrow4.style.color="hsl(231, 69%, 60%)"
    }

    currentBoxIndex = (currentBoxIndex % 4) + 1;
})

remote2.addEventListener('click',() => {
    if(currentBoxIndex==1){
        dp1.click();
    }
    else if(currentBoxIndex==2){
        dp2.click();
    }
    else if(currentBoxIndex==3){
        dp3.click();
    }
    else if(currentBoxIndex==4){
        dp4.click();
    }
})




//Email checking


const email=document.getElementById('email');
const form=document.getElementById('form');
const error=document.getElementById('error');
const error2=document.getElementById('error2');

form.addEventListener('submit', (e) => {
    const emailValue = email.value.trim();
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(emailValue)) {
      e.preventDefault();
      error.style.display = 'flex';
      error2.style.display = 'flex';
      

    } else {
      e.preventDefault();
      error.style.display = 'none';
      error2.style.display = 'none';
      email.value = '';
    }
  });

  email.addEventListener('input', () => {
    error.style.display = 'none';
    error2.style.display = 'none';
  });
