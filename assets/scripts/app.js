'use strict';

const shapesArray = [];


class Shape {
    constructor(name, color){
        this._name = name;
        this._color = color;
    }

    get name(){
        return this._name;
    }

    get color(){
        return this._color;
    }

    getInfo(){
        return `${this._color} ${this._name}`;
    }
}

function createShape (){
    const shapeName = document.getElementById("shapeSelect").value;
    const colorSelect = document.getElementById("colorSelect").value;
    const bigBox = document.getElementById("big-box");
    const btn = document.getElementById("btn");
    const message = document.getElementById("message");

    if(shapesArray.length >= 20){
        message.textContent = "The Box is filled, Click on the reset button"
        btn.textContent = "Reset";
        btn.removeEventListener("click", createShape);
        btn.addEventListener("click", reset);
        return;
    }

    const newShape = new Shape(shapeName, colorSelect);
    shapesArray.push(newShape);

    const shapeDiv = document.createElement("div");
    shapeDiv.classList.add('square');
    if(shapeName === 'circle'){
        shapeDiv.classList.add('circle');
    }
    shapeDiv.style.backgroundColor = colorSelect;

    const boxNumber = shapesArray.length;

    shapeDiv.addEventListener("click", ()=> {
        const blockInfo = document.getElementById("blockInfo");
        blockInfo.textContent =  `Unit ${boxNumber}:${newShape.getInfo()}` ;
    });

    bigBox.appendChild(shapeDiv);

}

function reset() {
    const bigBox = document.getElementById("big-box");
    const btn = document.getElementById("btn");

    shapesArray.length = 0; 
    message.textContent = "";
    blockInfo.textContent = "";
    bigBox.innerHTML = "";

    btn.textContent = "Create";
    btn.removeEventListener("click", reset);
    btn.addEventListener("click", createShape);  
}

document.getElementById("btn").addEventListener("click", createShape);



