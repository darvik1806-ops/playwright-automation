class Login 
{
private enterUserName(){

    console.log("Enter Username")
}

private enterPassword(){

    console.log("Enter Password")
}

private clickLoginButton(){

    console.log("click on Login button")
}

abc(){
this.enterUserName();
this.enterPassword();
this.clickLoginButton();

}
}

let LoginPage= new Login();
LoginPage.abc();


console.log("Login Page is working fine");






