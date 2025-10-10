let btnAceptar=document.getElementById("btnAceptar");
let hint=document.getElementById("hint");
function login(){
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    if(email==""){
        hint.innerHTML="<p>Falta el correo</p>"
    }
    if(password==""){
        hint.innerHTML="<p>Falta la contraseña</p>"
    }
}
btnAceptar.addEventListener("click",login);