setTimeout(doSomething,2000);

function doSomething(){
    console.log("Demonstrating the callbacks");
}
console.log("The application is started");

// Anonymous function
setTimeout(function(){
    console.log("This is a demonstration of an anonymous function");
}, 2000);

// Arrow function
setTimeout(() => {
    console.log("This is a demonstration of an arrow function");
}, 2000);