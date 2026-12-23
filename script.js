
//fetch the values from the html
document.getElementById("btn").addEventListener("click", function () {
	let input1 = document.getElementById("num1").value;
	let input2 = document.getElementById("num2").value;

	let result = document.querySelector(".results");
	let operator = document.getElementById("selectOP").value;

	//for not null values
	if (input1.trim() === "" || input2.trim() === "") {
		result.innerHTML = "Enter both numbers";
		return;
	}

	//conversion for perfoming js
	let num1 = Number(input1);
	let num2 = Number(input2);

	//main logic of calc
	switch (operator) {
		case "add":
			result.textContent = num1 + num2;
			break;

		case "sub":
			result.textContent = num1 - num2;
			break;

		case "mul":
			result.textContent = num1 * num2;
			break;

		case "div":
			result.textContent = num2 === 0 ? "Cannot divide by zero" : num1 / num2;
			break;

		case "pow":
			result.textContent = Math.pow(num1, num2);
			break;

		default:
			result.textContent = "Incorrect option";
			break;
	}
});

	// note for power
	const pwr = document.querySelectorAll(".power");
	const pwrOp = document.getElementById("selectOP");
	pwrOp.addEventListener("change", () => {
		pwr.forEach(p => p.hidden = pwrOp.value !== "pow");
	});
