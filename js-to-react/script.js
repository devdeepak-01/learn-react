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
// root.append(header1);
//root.append(header2);



/** 
1. so i want to here make two dynamic header then append it into the div
2. Then give so styling property to the header like kinda using ```h1```  tag
3.Lets Do it
*/
const root = document.getElementById("root");



const react= {
    createElement: function(tag,styles,children){
        const element=document.createElement(tag);
        if(typeof children === 'object'){
            for (const child of children) {
                element.append(child)
            }
        }else
        element.innerText=children
        for(let key in styles){
            element.style[key]=styles[key]
        }
        return element
    }
}

//DOM Manipulation
const reactDom={ 
    render: function(element,root){
        root.append(element)
    }

}
//
const header1=react.createElement('h1',{fontColor:'blue',backgroundColor:'purple',fontSize:'26px'},'Hello')

//rendering function
reactDom.render(header1,root)

//Now working with the unordered List


//Creating the list elements
const li1= react.createElement('li',{fontColor:'blue',backgroundColor:'green',fontSize:'19px'},'HTML')
const li2= react.createElement('li',{fontColor:'blue',backgroundColor:'green',fontSize:'19px'},'CSS')
const li3= react.createElement('li',{fontColor:'blue',backgroundColor:'green',fontSize:'19px'},'CSS')

const UL=react.createElement('ul',{backgroundColor:'#204034'},[li1,li2,li3])

reactDom.render(UL,root)
