const display = document.getElementById("display");

// Number ya operator add karna
function append(value){
    display.value += value;
}

// AC button
function clearDisplay(){
    display.value = "";
}

// DEL button
function deleteLast(){
    display.value = display.value.slice(0,-1);
}

// Equal button
function calculate(){

    try{

        let expression = display.value.replace("%","/100");

        display.value = eval(expression);

    }

    catch{

        display.value = "Error";

        setTimeout(()=>{
            display.value="";
        },1000);

    }

}

// Keyboard Support

document.addEventListener("keydown",function(e){

    const key=e.key;

    if((key>='0' && key<='9') ||
       key=="+" ||
       key=="-" ||
       key=="*" ||
       key=="/" ||
       key=="." ||
       key=="%"){

        append(key);

    }

    else if(key=="Enter"){

        calculate();

    }

    else if(key=="Backspace"){

        deleteLast();

    }

    else if(key=="Escape"){

        clearDisplay();

    }

});