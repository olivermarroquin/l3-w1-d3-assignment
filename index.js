"use strict";

import chalk from "chalk";
import { add, subtract } from "./math.js";

const firstResult = add(10, 5);
const secondResult = subtract(10, 5);

console.log(chalk.blue("Node Assignment Running"));

console.log(chalk.green(`10+ 5 = ${firstResult}`));

console.log(chalk.yellow(`10 - 5 = ${secondResult}`));
