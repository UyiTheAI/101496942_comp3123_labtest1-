const fs = require('fs');
const path = require('path');

const dirPath = path.join(process.cwd(), 'logs');
if(!fs.existsSync(dirPath)) {fs.mkdirSync(dirPath);
    console.log('logs directory created');
}
process.chdir(dirPath);
console.log('Current directory:', process.cwd());
for(let i=1; i<=10; i++) {
    const name = `log${i}.txt`;
    const content = 'This is a log file for COMP3123... Howdy!!';
    fs.writeFileSync(name, content);
    console.log(name);
}