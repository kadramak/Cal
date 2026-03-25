function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    let expression = document.getElementById("display").value;
    fetch("/api/calculate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ expression: expression })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("display").value = data.result;
    });
}

function calculateAge() {
    let birthdate = new Date(document.getElementById("birthdate").value);
    let today = new Date();
    let age = today.getFullYear() - birthdate.getFullYear();
    document.getElementById("ageResult").innerText = "Age: " + age + " years";
}

function calculateEMI() {
    let P = parseFloat(document.getElementById("loanAmount").value);
    let R = parseFloat(document.getElementById("interestRate").value) / 12 / 100;
    let N = parseFloat(document.getElementById("loanTenure").value);

    let EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

    document.getElementById("emiResult").innerText = "Monthly EMI: " + EMI.toFixed(2);
}
