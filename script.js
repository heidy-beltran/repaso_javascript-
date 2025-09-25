document.getElementById("loginForm").addEventListener("submit", function(event){
  event.preventDefault(); 

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const errorMessage = document.getElementById("error-message");

  const user = "Heidy";
  const pass = "1234";

  if(username === user && password === pass){
    window.location.href = "bienvenida.html"; 
  } else {
    errorMessage.textContent = "Usuario o contraseña incorrectos.";
  }
});
