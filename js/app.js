let btnAceptar=document.getElementById("btnAceptar");
let hint=document.getElementById("hint");
function login(){
    let email=document.getElementById("email");
    let password=document.getElementById("password");
    if(email==null){
        hint.innerHTML="<p>Falta el correo</p>"
    }
    if(password==null){
        hint.innerHTML="<p>Falta la contraseña</p>"
    }
}
btnAceptar.addEventListener("click",login);