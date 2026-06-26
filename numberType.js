function isNumberType(data) {
    
    let numberData = Number(data);
    if(numberData === 0){
        console.log(`The given ${data} is a number and zero`);
    }else if(numberData > 0){
        console.log(`The given ${data} is a number and positive`);
    }else if(numberData < 0){
        console.log(`The given ${data} is a number and negative`);
    }else{
        console.log(`The given ${data} is not a number`);
    }
}   

isNumberType(10);  // The given 10 is a number and positive
isNumberType(-5);  // The given -5 is a number and negative
isNumberType(0);  
isNumberType('abc'); // The given abc is not a number