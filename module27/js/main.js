function showMessage(){
    alert(`this message was in a fuction`);
}

showMessage();

function sum (number1, number2){
    return number1+number2
}
console.log(sum(5, 5))

function toCelius(f){
    return (5/9) *(f-32)
}

console.log("54 farinheit is equal to"+toCelius(54)+"Celsius")

function Dsfunction(){
    localvar="Digital School"
    alert(localvar)
}

Dsfunction()

//alert(localvar)

function twosecondes(minutes) {
return minutes*60
}
console.log(twosecondes(5));

//object
var car={
    name:"Mercedes",
    color:"color",
    model:"cls63amg",
    kilometers:270000,
    year:2007,

    Startengiene:function{
        alert("vrooooooom!!!") 
    },

    getkilomiters(){
     return this.kilometers;
    },

    set setkilomiters(km) {
        this.kilometers = km;
    },
    
    get getcolor(){
        return this.color;
    },

    set setcolor(newcolor){
        this.color =newcolor
    }


}

console.log(car.getkilomiters)

car.setkilomiters= 150000;

console.log(car.getkilomiters)