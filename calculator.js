process.stdout.write("Enter expression: ");

process.stdin.setEncoding("utf8");

process.stdin.on("data", function (input) {
  input = input.trim();

  if (input === "exit") {
    console.log("Goodbye!");
    process.exit();
  }

  let parts = input.split(" ");

  let a = parseFloat(parts[0]);
  let b = parseFloat(parts[2]);
  let operator = parts[1];

  let result;

  if (operator === "+") {
    result = a + b;
  } else if (operator === "*") {
    result = a * b;
  } else {
    result = "Unknown operator! Use + or *";
  }

  console.log("Result:", result);
  process.stdout.write("\nEnter expression: ");
});
