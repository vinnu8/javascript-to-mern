const ques=document.getElementById("ques");
const options=document.querySelectorAll(".option");
const nextBtn=document.getElementById("next");
const progress=document.getElementById("progress");
const cur=document.getElementById("cur");

const questions=[
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyperlinking Text Marking Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        answer: "Pacific Ocean"
    }
]

let index=0;
let score=0;
let ans=null;

function loadQuestion(){
    const i=questions[index];
    ques.innerText=i.question;
    options.forEach((btn, index)=>{
        btn.innerText=i.options[index];
    })
    cur.innerText=index+1;
    let prog=((index+1)/(questions.length))*100;
    progress.style.width=prog+"%";
}

loadQuestion();

options.forEach((btn)=>{
    btn.addEventListener('click',()=>{
        if(ans===null){
            ans=btn.textContent;
        }
        if(ans===questions[index].answer){
            btn.style.backgroundColor="#deffd5";
            btn.style.borderColor="#489f30";
        }
        else{
            btn.style.backgroundColor="#ffe3e0";
            btn.style.borderColor="#c84f42";
        }
        options.forEach((b)=>{
            b.disabled=true;
        })
    })
})

function check(index){
    if(questions[index].answer===ans){
        score++;
    }
}

nextBtn.addEventListener('click',()=>{
    if(index<questions.length-1){
        check(index);
        index++;
        loadQuestion();
    }
    else{
        alert(`Quiz completed! Your score is ${score+1}/${questions.length}`);
    }
    ans = null;
    options.forEach((btn) => {
        btn.style.backgroundColor = "";
        btn.style.borderColor = "";
        btn.disabled = false;
    });
});