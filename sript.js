/*var  number = prompt("Son kiriting")

for (var i = 1; i <= number; i++){
    alert(i)
}*/




var text = prompt("Matn kiriting:");
var letter = prompt("Qaysi harfni sanaymiz?");

var count = 0;

for (var i = 0; i < text.length; i++) {
    if (text[i] === letter) {
        count++;
    }
}

console.log("Harf soni:", count);