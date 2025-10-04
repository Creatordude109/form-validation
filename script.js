function validate(e){
    e.preventDefault();

    const email =document.getElementById("email").value;
    const pass=document.getElementById("password").value;
    const age=document.getElementById("age").value;
    const msgbox=document.getElementById("message");
    let message="";
 
    if(email===""){
        message="please enter email";
        msgbox.style.color="red";
    }
    else if(pass===""){
        message="please enter password";
        msgbox.style.color="red";
    }
    else if(age===""){
        message="please enter age";
        msgbox.style.color="red";
    }
    else{
        message="form submitted successfully";
        msgbox.style.color="green";
    }
    msgbox.innerText=message;
}