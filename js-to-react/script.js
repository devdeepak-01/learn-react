

/** 
1. so i want to here make two dynamic header then append it into the div
2. Then give so styling property to the header like kinda using ```h1```  tag
3.Lets Do it
*/
const root = document.getElementById("root");

//! 1. This is so tiresome process to do everytime creating element for each time
// const header1 = document.createElement('h1');

// header1.innerText = 'SAFFRON';
// header1.style.fontSize = "23px";
// header1.style.color = "white";
// header1.style.backgroundColor = "#F4C430";

// const header2=document.createElement('h1');
// header2.style.fontSize='21px'
// header2.style.backgroundColor = "#000080";
// header2.innerText='White';
// header2.style.backgroundColor='White';

// So lets make an object which will take the tag , style, text as a input

const react= {
    createElement: function(tag,property,children){
        const element=document.createElement(tag);
        element.innerText=children
        return element
    }
}

const header1=react.createElement('h1',{},'Hello')



root.append(header1);
//root.append(header2);
