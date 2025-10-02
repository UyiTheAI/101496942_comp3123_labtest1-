const fs = require('fs');
const path = require('path');

const dirPath = path.join(process.cwd(), 'logs');
if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath);
    files.forEach(file => { 
        console.log('delete file...', file);
        fs.unlinkSync(path.join(dirPath, file));
    });

    fs.rmdirSync(dirPath);
    console.log('logs directory removed');
} else {
    console.log('logs directory does not exist');
}
