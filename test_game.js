const { spawn } = require('child_process');
const child = spawn('node', ['TreasureHunt.js', '7', '5', '3', 'right,right,right,left,left']);

let output = '';
let errorOutput = '';

child.stdout.on('data', (data) => {
  output += data.toString();
});
child.stderr.on('data', (data) => {
  errorOutput += data.toString();
});
child.on('close', (code) => {
  console.log('=== GAME OUTPUT ===');
  console.log(output);
  if (errorOutput) {
    console.log('=== ERRORS ===');
    console.log(errorOutput);
  }
  console.log('Process exited with code:', code);
});