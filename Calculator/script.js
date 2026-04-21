const getValues = () => {
    return {
        val1: Number(document.getElementById("value1").value),
        val2: Number(document.getElementById("value2").value)
    };
};

const calculate = (operator) => {
    let { val1, val2 } = getValues();
    let result;

    if (isNaN(val1) || isNaN(val2)) {
        result = "Please enter valid numbers";
    } else {
        switch (operator) {
            case '+': result = val1 + val2; break;
            case '-': result = val1 - val2; break;
            case '*': result = val1 * val2; break;
            case '/': result = val2 !== 0 ? val1 / val2 : "Cannot divide by 0"; break;
            case '%': result = val1 % val2; break;
            case '**': result = val1 ** val2; break;
            default: result = "Invalid operation";
        }
    }

    document.getElementById("display").innerText = `Result: ${result}`;
};