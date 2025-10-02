const reslvedPromise = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ 'message': 'Resolved success!YAY!!' });
        }, 500);
    });
};

const rejectedPromise = () => {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject({ 'error': 'Rejected error!BOO!!:(' });
        }, 500);
    });
}

reslvedPromise()
    .then(result => console.log(result)).catch(err => console.log(err));
rejectedPromise()
    .then(result => console.log(result)).catch(err => console.log(err));