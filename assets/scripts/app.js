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
    const colorName = document.getElementById("colorSelect").value;
    const bigBox = document.getElementById("big-box");
    const btn = document.getElementById("btn");

    if(shapesArray.length >= 20){
        btn.textContent = "Reset";
        btn.removeEventListener("click", createShape);
        btn.addEventListener("click", reset);
        return;
    }

    const newShape = new Shape(shapeName, colorName);
    shapesArray.push(newShape);

    const shapeDiv = document.createElement("div");
    shapeDiv.classList.add('square');
    if(shapeName === 'circle'){
        shapeDiv.classList.add('circle');
    }
    shapeDiv.style.backgroundColor = colorName;

    bigBox.appendChild(shapeDiv);

}

function reset() {
    const bigBox = document.getElementById("big-box");
    const btn = document.getElementById("btn");

    shapesArray.length = 0; 

    bigBox.innerHTML = "";

    btn.textContent = "Create";
    btn.removeEventListener("click", reset);
    btn.addEventListener("click", createShape);  
}

document.getElementById("btn").addEventListener("click", createShape);



