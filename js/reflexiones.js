document.getElementById("formEstudiante").addEventListener("submit",function(e){
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let comentario = document.getElementById("comentario").value;
    let usuario = getItem();
    let estudiante={        
        "nombre":nombre,
        "correo":correo,
        "comentario":comentario,
    }
    usuario.push(estudiante);
    localStorage.setItem("perfil", JSON.stringify(usuario));
    console.log(estudiante);
    alert("Datos guardados correctamente");
})

function getItem(){
    let usuario = [];
    if (localStorage.getItem("perfil") != null){
        usuario = JSON.parse(localStorage.getItem("perfil"))
    }
    return usuario;
}

