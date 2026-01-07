const counter = document.getElementById("counter");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
const resetButton = document.getElementById("reset");

let count = 0;

function updateCounter() {
    counter.textContent = count;
}

incrementButton.addEventListener("click", function () {
    count++;
    updateCounter();
});

decrementButton.addEventListener("click", function () {
    count--;
    updateCounter();
});

resetButton.addEventListener("click", function () {
    count = 0;
    updateCounter();
});

/* Show / Hide Password */
const eyeicon = document.getElementById("eyeicon");
const password = document.getElementById("password");

eyeicon.onclick = function () {
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
};








function checkNumber() {
    let n = Number(document.getElementById("num").value);
    let result = "";

    // Even / Odd
    if (n % 2 === 0) {
        result += "Even Number<br>";
    } else {
        result += "Odd Number<br>";
    }

    // Prime check
    if (n <= 1) {
        result += "Not a Prime Number";
    } else {
        let isPrime = true;
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                isPrime = false;
                break;
            }
        }
        result += isPrime ? "Prime Number" : "Not a Prime Number";
    }

    document.getElementById("result").innerHTML = result;
}