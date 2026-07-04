function isPallindromeChk(data) {
    let isPallindrome = true;
    console.log(`Length of passed data ${data.length}`);
    
    for (let i = 0; i < data.length; i++) {
        if (data[i] !== data[data.length - 1 - i]) {
            isPallindrome = false;
            break;
        }
    }

    if (isPallindrome) {
        console.log(`The given ${data} is a palindrome`);
    } else {
        console.log(`The given ${data} is not a palindrome`);
    }
}

isPallindromeChk('racecar'); // The given racecar is a palindrome
isPallindromeChk('hello');   // The given hello is not a palindrome