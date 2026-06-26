function separatorLines() {  
    console.log('-------------------');
}

function launchBrowser(browserName){
    if(browserName === 'chrome'){
        console.log("Launching Chrome Browser");
    }else if(browserName === 'firefox'){
        console.log("Launching Firefox Browser");
    }else if(browserName === 'edge'){
        console.log("Launching Edge Browser");
    }else{
        console.log("Please provide a valid browser name");
    }
}

function runTests(testType){
    switch (testType) {
        case 'regression':
            console.log("Running Regression Tests");
            break;
        case 'sanity':
            console.log("Running Sanity Tests");
            break;
        default:
            console.log("Running Smoke Tests by default");
    }
}

launchBrowser('chrome');
runTests('regression');
separatorLines();

launchBrowser('firefox');
runTests('sanity');
separatorLines();

launchBrowser('edge');
runTests();
separatorLines();

launchBrowser('safari');
runTests();
separatorLines();