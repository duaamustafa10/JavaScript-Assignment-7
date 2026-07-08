let display = document.getElementById("display");

function press(value){
    display.value += value;
}
function calculate(){
     display.value = eval(display.value); 
    } 
function clearDisplay(){
     display.value = ""; 
    }
 function deleteLast(){
   display.value = display.value.slice(0, -1);
} 
    
    
//  Keyboard Support
document.addEventListener("keydown", function(k){

    const allowedKeys = "0123456789+-*/.%";
    
    k.preventDefault();
    // numbers & operators
    if(allowedKeys.includes(k.key)){
      press(k.key);
    }

    // Enter = calculate
    if(k.key === "Enter"){
        calculate();
    }

    // Backspace = delete last
    if(k.key === "Backspace"){
        deleteLast();
    }

    // Escape = clear
    if(k.key === "Delete"){
        clearDisplay();
    }

    });