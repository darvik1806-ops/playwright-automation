interface Browser{

    open():void;
}

class Chrome implements Browser{

    open(): void {
        
        
        console.log("Open Chrome Browser")
    }
}

class FireFox implements Browser{

    open(): void {
        console.log("Open Firefox browser")
    }
}

let a= new Chrome();
a.open();

let b= new FireFox();
b.open();