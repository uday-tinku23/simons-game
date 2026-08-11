let gameseq = [];
let userseq = [];

let btns = ["yellow", "red", "green", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keydown", function () {
    if (started == false) {
        console.log("game started");
        started = true;

        levelup();
    }
});

function btnflash(btn) {
    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 1000);
}

function levelup() {
    userseq = [];
    level++;

    h2.innerText = `Level ${level}`;

    let rndIdx = Math.floor(Math.random() * 4);
    let rndcolor = btns[rndIdx];

    gameseq.push(rndcolor);

    let randbtn = document.querySelector(`.${rndcolor}`);
    btnflash(randbtn);
}

function userflash(btn) {
    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function checkAns(idx) {
    console.log("user:",userseq[idx])
    console.log("game:",gameseq[idx])
    // Wrong answer
    if (userseq[idx] != gameseq[idx]) {
        h2.innerText = `Game Over! Your score was ${level}. Press any key to start`;

        document.querySelector("body").style.backgroundColor = "red";

        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 250);

        reset();

        return;
    }

    // Correct answer and sequence is complete
    if (userseq.length == gameseq.length) {
        setTimeout(function(){
            levelup();
            
        },250);
    }
}

function btnpress() {
    let btn = this;

    userflash(btn);

    let usercolor = btn.getAttribute("id");

    userseq.push(usercolor);

    checkAns(userseq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");

for (let btn of allbtns) {
    btn.addEventListener("click", btnpress);
}

function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}

