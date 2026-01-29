alert("connected");

const display=document.getElementById("display");
const visible=document.querySelectorAll(".visible");

for(let i=0;i<visible.length;i++){
    visible[i].addEventListener("click",function(){
display.value+=visible[i].innerText;
    });
}
const operators=document.querySelectorAll(".operator");

for(let i=0;i<operators.length;i++){
    operators[i].addEventListener("click",function(){
        display.value+=operators[i].innerText;
    });
}

const clear=document.getElementById("clear");
clear.addEventListener("click",function(){
    display.value=" ";
});

const equal=document.getElementById("equal");

equal.addEventListener("click",function(){
    display.value=eval(display.value);
});
