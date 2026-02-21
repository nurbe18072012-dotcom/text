var text = prompt("So'z kiriting:");

if (text.includes(",")) {

    var words = text.split(",");

    for (var i = 0; i < words.length; i++) {
        console.log(words[i].trim());
    }

    console.log("Jami so'zlar soni: " + words.length);

}