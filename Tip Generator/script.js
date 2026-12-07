const billamt=document.getElementById('billAmount');
const btns=document.querySelectorAll('.tipButton');
const ppl=document.getElementById('numPeople');
const custom=document.getElementById('customTip');

const tipamt=document.getElementById('tipamt');
const totalamt=document.getElementById('totalamt');
const tipperperson=document.getElementById('perpersonamt');

const calculate=document.getElementById('calculate');

let tip=0;
btns.forEach((btn)=>{
    btn.addEventListener('click',()=>{
        tip=btn.value;
    })
});

custom.addEventListener('input',()=>{
    tip=custom.value;
});


calculate.addEventListener('click',()=>{
    const ppl1=Number(ppl.value);
    const billamt1=Number(billamt.value);

    if(ppl1<=0 || billamt1<=0 || tip<0){
        alert("Please enter valid values for all fields.");
        return;
    }

    const tipamt1=(billamt1*tip)/100;
    const totalamt1=billamt1+tipamt1;
    const tipperperson1=totalamt1/ppl1;

    tipamt.textContent=`₹${tipamt1.toFixed(2)}`;
    totalamt.textContent=`₹${totalamt1.toFixed(2)}`;
    tipperperson.textContent=`₹${tipperperson1.toFixed(2)}`;
});
