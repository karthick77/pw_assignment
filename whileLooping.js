function printOddNumbers(numRange){
    while (numRange > 0) {
        if (numRange % 2 !== 0) {
            console.log(numRange);
        }
        numRange--;
    }
}

printOddNumbers(25);