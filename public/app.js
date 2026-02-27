async function login() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPass").value;

    try {

        const response = await fetch("http://127.0.0.1:8000/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        console.log(data);

        if (response.ok) {

            alert("Login exitoso 🎉");

            // Guardar usuario
            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("token", data.token);

            // Cambiar pantalla
            show('home');

        } else {
            alert("Correo o contraseña incorrectos");
        }

    } catch (error) {
        console.error(error);
        alert("No se pudo conectar al servidor");
    }
}


// 🔐 FUNCIÓN PARA RUTAS PROTEGIDAS
async function obtenerTransacciones() {

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/transactions",
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const data = await response.json();
        console.log(data);

    } catch (error) {
        console.error(error);
    }
}