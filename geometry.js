const isEqual = (userInput, stringInput) => {
    return userInput === stringInput;
};

const randomNumber = (min, max) => {
    return Math.random() * (max - min) + min;
};

const wpm = (time, length) => {
    const word = length / 5;
    const min = time / 60;

    return word / min;
};

const accuracy = (mismatch, total) => {
    const correctAccuracy = ((total - mismatch) / total) * 100;
    return correctAccuracy;
};

module.exports = {
    isEqual,
    randomNumber,
    wpm,
    accuracy,
};
