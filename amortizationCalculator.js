function calculate() {
    const principal=parseFloat(document.getElementById("amount").value);
    const annualRate=parseFloat(document.getElementById("rate").value)/100;
    const years =parseFloat(document.getElementById("term").value);
    const month=annualRate/12;
    const payments=years*12;

    const math = Math.pow(1 + month, payments);
    const payment = (principal*math*month) / (math-1);

    let remainingbalance = principal;

    const thetable = document.getElementById("body");
    thetable.innerHTML = "";

    for (let i = 1; i<=payments; 1++) {
            const interestPayment = remainingbalance*month;
            const principalpayment = payment-interestPayment;
            remainingbalance = remainingbalance-principalpayment;
            const row = "<tr> <td>${i}</td> <td>${payment}</td> <td>${principalpayment}</td> <td>${interestPayment}</td> <td>${Math.max(0, remainingbalance)}</td></tr>";
            thetable.innerHTML+=row;
    }
}