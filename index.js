let firstNumber="";
let secondNumber="";
let operator="";

function append(number){
    playsound();
    if(operator===""){
        firstNumber+=number;
        document.getElementById('res').value=firstNumber;
    }
    else{
        secondNumber+=number;
        document.getElementById('res').value=firstNumber+operator+secondNumber;
    }
}
function operate(op){
    operator=op;
    document.getElementById('res').value=firstNumber+operator;
}
 function calculate(){
    playsound();
     let result;
     switch(operator){
         case '+':
             result=parseInt(firstNumber)+parseInt(secondNumber);
             break;
             case '-':
             result=parseInt(firstNumber)-parseInt(secondNumber);
             break;
             case '*':
             result=parseInt(firstNumber)*parseInt(secondNumber);
             break;
             case '/':
             result=parseInt(firstNumber)/parseInt(secondNumber);
             break;
                     
     }
     document.getElementById('res').value=result;
    
 }
 function clearresult(){
    playsound();
     firstNumber="";
     secondNumber="";
     operator="";
     document.getElementById('res').value="";
 }

 let clickSound=new Audio("audio 1.mp3");
 function playsound(){
     clickSound.currentTime=0;
     clickSound.play();
 }

