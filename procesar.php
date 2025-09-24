<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = htmlspecialchars($_POST['nombre']);
    $email = htmlspecialchars($_POST['email']);
    $mensaje = htmlspecialchars($_POST['mensaje']);

    // Aquí podrías enviar el mensaje a un correo o guardarlo en BD
    echo "Gracias $nombre, tu mensaje ha sido enviado.";
}
?>
