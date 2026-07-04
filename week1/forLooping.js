function printOddNumbers(numRange){
    for (let i = 1; i <= numRange; i++) {
        if (i % 2 !== 0) {
            console.log(i);
        }
    }
}

printOddNumbers(25);