function userProfile(name){
    console.log(`Hello ${name}`);
}

userProfile("varun")

const double = (num) => num * 2
console.log(double(5));


setTimeout(function() {
  console.log("This message is delayed by 2 seconds");
}, 2000);

function getUserData(callback) {
  setTimeout(function() {
    callback();
  }, 3000);
}

getUserData(function() {
  console.log("Call Back Function");
});