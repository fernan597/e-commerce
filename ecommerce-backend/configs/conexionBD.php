<?php
$conexion = mysqli_connect('localhost','root','','market');
if($conexion->connect_error){
    echo 'error al conectar bd';
}
?>
