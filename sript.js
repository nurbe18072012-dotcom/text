var text = prompt("Matn yozing:");
var teskari = "";

for (var i = text.length - 1; i >= 0; i--) {
    teskari += text[i];
}

alert(teskari);