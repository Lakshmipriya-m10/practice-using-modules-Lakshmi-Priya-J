

import yargs from "yargs";
import chalk from "chalk";
import { hideBin } from "yargs/helpers";
//import gradient from "gradient-string";

const argv = yargs(hideBin(process.argv)).argv;
const city = argv.city || "St.Louis";

const weatherData ={
    "St.Louis": "Sunny,85F",
    Dallas: "Rainy,65F",
    Tyler: "Cloudy,75F",
    "New York": "Sunny,80F"

};

//const heading = gradient("purple", "cyan")("\n***** Weather Report *****");
//console.log(heading);
const weather = weatherData[city];
console.log(chalk.black.bgGreenBright(`Weather for ${city}`));
console.log(chalk.blue(weather));


/*○ The purpose of package.json in managing dependencies.
- ensure version control when doing team work, everyone is using the same version of dependencies.
-managing dependencies is to list and track all required packages for a Node.js project, so they can be installed and shared consistently using npm install.

○ Why node_modules should not be included in version control.
- its a very large amount of files and data, you don't want to push all that to github.

○ How npm install reinstalls dependencies and its importance in
collaborative projects.
- if something gets deleted its easy to just reinstall everything using "npm install", anything
listed in the package.json will be reinstalled
*/
