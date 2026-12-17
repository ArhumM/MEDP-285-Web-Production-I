// javascript decrypt button

const button = document.getElementById("decryptButton");
const classified = document.getElementById("classified");

if (button && classified) {
    button.addEventListener("click", function() {
        classified.hidden = false;
        button.textContent = "[ FILE DECRYPTED ]";
        button.disabled = true;
    });
}



// p5.js background animation

let dots = [];

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.id("networkCanvas");

    for (let i = 0; i < 30; i++) {
        dots.push({
            x: random(width),
            y: random(height)
        });
    }
}

function draw() {
    clear();

    fill(90, 160, 110, 120);
    noStroke();

    for (let dot of dots) {
        circle(dot.x, dot.y, 4);

        dot.y -= 0.5;

        if (dot.y < 0) {
            dot.y = height;
            dot.x = random(width);
        }
    }
}


// jquery collapsible database

$(document).ready(function() {

    $(".databaseTitle").click(function() {

        $(this).next(".databaseContent").slideToggle(500);

        if ($(this).find("span").text() === "+") {
            $(this).find("span").text("-");
        } else {
            $(this).find("span").text("+");
        }

    });

});