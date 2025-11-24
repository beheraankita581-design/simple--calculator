


let buttons = document.querySelectorAll(".bt1");
let result = document.querySelector("#result");

let currentInput = "";

buttons.forEach(btn => {
    btn.addEventListener('click', () => {

        let value = btn.textContent;

        if (value === "C") {
            currentInput = "";
            result.value = "";
        }
        else if (value === "Del") {
            currentInput = currentInput.slice(0, -1);
            result.value = currentInput;
        }
        else if (value === "=") {
            try {
                currentInput = eval(currentInput);
                result.value = currentInput;
            } catch {
                result.value = "Error";
                currentInput = "";
            }
        }
        else {
            currentInput += value;
            result.value = currentInput;
        }

    });
});



