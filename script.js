
// BUDGET CALCULATOR

const budgetButton = document.querySelector("#budgetButton");

if (budgetButton) {

    budgetButton.addEventListener("click", function() {

        let income = Number(document.querySelector("#income").value);
        let housing = Number(document.querySelector("#housing").value);
        let food = Number(document.querySelector("#food").value);
        let transportation = Number(document.querySelector("#transportation").value);
        let entertainment = Number(document.querySelector("#entertainment").value);
        let savings = Number(document.querySelector("#savings").value);
        let other = Number(document.querySelector("#other").value);

        let result = document.querySelector("#result");

        let expenses = housing + food + transportation +
                       entertainment + savings + other;

        let moneyLeft = income - expenses;

        if (!Number.isFinite(income) || income <= 0) {

            result.textContent = "Please enter your monthly income.";

        } else if (
            !Number.isFinite(housing) || !Number.isFinite(food) ||
            !Number.isFinite(transportation) || !Number.isFinite(entertainment) ||
            !Number.isFinite(savings) || !Number.isFinite(other) ||
            housing < 0 || food < 0 || transportation < 0 ||
            entertainment < 0 || savings < 0 || other < 0
        ) {

            result.textContent = "Please enter valid expense amounts.";

        } else if (moneyLeft > 0) {

            result.textContent = "You have $" +
                                 moneyLeft.toFixed(2) + " left!";

        } else if (moneyLeft === 0) {

            result.textContent = "You used your entire budget.";

        } else {

            result.textContent = "You are over budget by $" +
                                 Math.abs(moneyLeft).toFixed(2);

        }

    });

}

// SAVINGS CALCULATOR

const savingsButton = document.querySelector("#savingsButton");

if (savingsButton) {

    savingsButton.addEventListener("click", function() {

        let goal = Number(document.querySelector("#goal").value);
        let saved = Number(document.querySelector("#saved").value);
        let monthlySave = Number(document.querySelector("#monthlySave").value);

        let result = document.querySelector("#savingsResult");

        if (!Number.isFinite(goal) || goal <= 0) {

            result.textContent = "Please enter a valid savings goal.";

        } else if (
            !Number.isFinite(saved) || !Number.isFinite(monthlySave) ||
            saved < 0 || monthlySave < 0
        ) {

            result.textContent = "Please enter amounts that are not negative.";

        } else if (saved >= goal) {

            result.textContent = "Congratulations! You reached your savings goal!";

        } else if (monthlySave <= 0) {

            result.textContent = "Enter how much you save each month.";

        } else {

            let moneyNeeded = goal - saved;

            let months = Math.ceil(moneyNeeded / monthlySave);

            result.textContent = "You need about " + months +
                                 " months to reach your savings goal!";

        }

    });

}

// CURRENCY CONVERTER

const convertButton = document.querySelector("#convertButton");

if (convertButton) {

    convertButton.addEventListener("click", function() {

        let amount = Number(document.querySelector("#amount").value);
        let fromCurrency = document.querySelector("#fromCurrency").value;
        let toCurrency = document.querySelector("#toCurrency").value;

        let result = document.querySelector("#conversionResult");

        if (amount <= 0 || !Number.isFinite(amount)) {
            result.textContent = "Please enter a valid amount.";
            return;
        }

        result.textContent = "Converting...";

        fetch("https://open.er-api.com/v6/latest/" + fromCurrency)

            .then(function(response) {
                return response.json();
            })

            .then(function(data) {

                if (data.result !== "success") {
                    throw new Error("Exchange rate unavailable.");
                }

                let exchangeRate = data.rates[toCurrency];

                if (!exchangeRate) {
                    throw new Error("Currency not found.");
                }

                let convertedAmount = amount * exchangeRate;

                result.textContent =
                    amount.toFixed(2) + " " + fromCurrency +
                    " = " + convertedAmount.toFixed(2) +
                    " " + toCurrency;

            })

            .catch(function(error) {
                result.textContent =
                    "Unable to convert currency. Please try again.";

                console.log(error);
            });

    });
}
