const lowerCaseWords = (mixedArr) => {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(mixedArr)) {
            return reject('Must provide an array');
        }
        const result = mixedArr.filter(item => typeof item === 'string').map(str => str.toLowerCase());
        if (result.length > 0) {
            resolve(result);
        } else {
            reject('No strings found');
        }
    });
} 
    const mixedArr = ['Pizza', 10, true, 25, false, 'Wings'];
    lowerCaseWords(mixedArr)
        .then(result => console.log('Resolved:', result))
        .catch(err => console.log('Rejected:', err));