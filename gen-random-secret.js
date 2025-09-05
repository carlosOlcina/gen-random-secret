import crypto from "crypto";
import inquirer from "inquirer";

async function main() {
  const { bits } = await inquirer.prompt([
    {
      type: "list",
      name: "bits",
      message: "Select the size for you secret key:",
      choices: [
        { name: "256 bits (HS256)", value: 256 },
        { name: "384 bits (HS384)", value: 384 },
        { name: "512 bits (HS512)", value: 512 }
      ]
    }
  ]);

  const bytes = bits / 8;
  const secret = crypto.randomBytes(bytes).toString("base64");

  console.log(`\n✅ Secret key generate (${bits} bits):\n`);
  console.log(secret);
}

main();