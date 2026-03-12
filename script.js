function addCard(){

let template = document.getElementById("cardTemplate");

let clone = template.content.cloneNode(true);

document.getElementById("container").appendChild(clone);

}