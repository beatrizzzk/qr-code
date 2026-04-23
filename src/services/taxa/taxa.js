import chalk from "chalk";

async function calculateTax() {
  const value = Number(process.env.VALUE) || 200;
  const taxPercent = Number(process.env.TAX_PERCENT) || 10;

  const tax = (value * taxPercent) / 100;
  const total = value + tax;

  console.log(chalk.blue("Cálculo de Taxa"));
  console.log(`💵 Valor original: R$ ${value}`);
  console.log(`Taxa (${taxPercent}%): R$ ${tax.toFixed(2)}`);
  console.log(`💳 Total com taxa: R$ ${total.toFixed(2)}`);
}

export default calculateTax;