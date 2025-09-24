<?php
if($_SERVER["REQUEST_METHOD"] == "POST"){
    $nombre = htmlspecialchars($_POST["nombre"]);
    $email = htmlspecialchars($_POST["email"]);
    $mensaje = htmlspecialchars($_POST["mensaje"]);

    echo "<h1>Gracias, $nombre</h1>";
    echo "<p>Hemos recibido tu mensaje: $mensaje</p>";
    echo "<p>Responderemos a $email pronto.</p>";
}
?>
