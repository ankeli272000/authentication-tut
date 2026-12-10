const handleSubmit = async (event) => {
    event.preventDefault();
    const username = document.getElementById("user_name").value
    const email = document.getElementById("email").value
    const first_name = document.getElementById("first_name").value
    const last_name = document.getElementById("last_name").value
    const password = document.getElementById("password").value
}

const formData = {
    username: username,
    email: email,
    first_name: first_name,
    last_name: last_name,
    password: password,
}

try {
    const res = await fetch("/sign-up/", {
        method: "POST",
        credentials: "include",
        headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData)
    })

    const data = await res.json()

    console.log(data)
} catch (error) {
    console.log(error)
}