#!/usr/bin/env node
const { exec } = require("child_process");

function executeCommand(command) {
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.log(`error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.log(`stderr: ${stderr}`);
      return;
    }
    console.log(`stdout: ${stdout}`);
  });
}

// Step for getting arguments
const arg = process.argv;
const command = arg[2];

function getCurrentPath() {
  return process.cwd();
}

if (command == "create") {
  console.log(getCurrentPath());
} else {
  console.log("Invalid Command");
}
