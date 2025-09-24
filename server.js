const { exec } = require('child_process');

console.log('Starting the build process with increased memory...');
const buildProcess = exec('node --max-old-space-size=2048 node_modules/.bin/react-app-rewired build');

buildProcess.stdout.on('data', (data) => {
  console.log(data.toString());
});

buildProcess.stderr.on('data', (data) => {
  console.error(data.toString());
});

buildProcess.on('exit', (code) => {
  console.log(`Build process exited with code ${code}`);
});