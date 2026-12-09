const account = 
  {
    email_addresss: "testtest@gmail.com",
    password: "hello"
  };

function authentication(){
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;

    if (email == account.email_addresss && pass == account.password){
        alert("success")
    } else {
        alert("test")
    }
}
