const loginForm = document.getElementById("loginForm")

loginForm.addEventListener("submit", (event)=>{
    event.preventDefault()

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    if(email=="admin@gmail.com"  && password=="123456789012"){
        //Un payload es la información que almaceno en un Token:
        const payload = {
            email: email,
            rol: "admin",
            exp: Date.now() + (60000*15)
        }
        //Ahora creamos el token con su info
        const token = btoa(JSON.stringify(payload))
        localStorage.setItem("token, token")
        window.location.href = "src/admin/admin.html"
    }
})