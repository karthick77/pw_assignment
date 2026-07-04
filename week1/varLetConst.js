const browserName = 'Chrome';

function separatorLines() {  
    console.log('-------------------');
}

function checkBrowserWithLet() {
    if (browserName === 'Chrome') {
        let browserName = 'Chrome Browser'; 
        console.log(`The browser name is ${browserName} with let inside block scope`);
    }
    console.log(`The browser name is ${browserName} with let outside block scope`);
}

checkBrowserWithLet(); // The browser name is Chromes
separatorLines();

// var is function-scoped
// Hoisting: The variable declared with var is hoisted to the top of the function scope, but not initialized. It can be accessed before its declaration, but will return undefined until it is assigned a value.
function checkBrowserWithVar() {
    if (browserName === 'Chrome') {
        var browserName = 'Chrome Browser'; 
        console.log(`The browser name is ${browserName} with var inside block scope`);
    }
    console.log(`The browser name is ${browserName} with var outside block scope`);
}

checkBrowserWithVar();
separatorLines();

function checkBrowserWithConst() {
    if (browserName === 'Chrome') {
        const browserName = 'Chrome Browser'; 
        console.log(`The browser name is ${browserName} with const inside block scope`);    
    }
    console.log(`The browser name is ${browserName} with const outside block scope`);
}
checkBrowserWithConst();
separatorLines();