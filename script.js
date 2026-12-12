document.getElementById("btn").addEventListener("click", function () {
	let num1 = Number(document.getElementById("num1").value);
	let num2 = Number(document.getElementById("num2").value);

	let result = document.querySelector(".results");
	let operator = document.getElementById("selectOP").value;


      if (input1.trim() === "" || input2.trim() === "") {
        result.innerHTML = "Enter both numbers";
        return;
    }
    
      switch(operator) {
            case "add":
                  result.innerHTML = num1 + num2;
                  break;
            case "sub":
                  result.innerHTML = num1 - num2;
                  break;
            case "mul":
                  result.innerHTML = num1 * num2;
                  break;
            case "div":
                  result.innerHTML = num1 / num2;
                  break;

                  default:
                        result.innerHTML = "Incorrect option";
                        break;
      }
});
