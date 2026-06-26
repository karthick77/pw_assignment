let s = "Hello World"
let arr =s.split(' ');//["Hello", "World"]
console.log(`Array of words: ${arr}`);
console.log(`Second word is: ${arr[1]}`);
console.log(`Length of Second word is: ${arr[1].length}`);

console.log("--------------------------------------------");

let str = " fly me to the moon "
let trimVal = str.trim() // "fly me to the moon"
console.log(`Trimmed string: "${trimVal}"`);
trimVal = trimVal.split(' '); // ["fly", "me", "to", "the", "moon"]
console.log(`Array of words: ${trimVal}`);
console.log(`Last word is: ${trimVal[trimVal.length - 1]}`);
console.log(`Length of Last word is: ${trimVal[trimVal.length - 1].length}`);

console.log("--------------------------------------------");

function isAnagram(str1, str2) {
    let sortedStr1 = str1.split('').sort().join('');
    let sortedStr2 = str2.split('').sort().join('');  
    
    if (sortedStr1 === sortedStr2) {
        console.log(`The given strings "${str1}" and "${str2}" are anagrams`);
    }else{
        console.log(`The given strings "${str1}" and "${str2}" are not anagrams`);
    }   
}       
isAnagram('listen', 'silent')
isAnagram('hello', 'world')
