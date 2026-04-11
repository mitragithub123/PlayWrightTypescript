function blockScope() {
    if (true) {
        let msg = "Hello World!";
        const greet = "Hello const";
        console.log(msg);
        console.log(greet);
    }
    //console.log(msg); // Error
    //console.log(greet); // Error
}