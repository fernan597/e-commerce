<?php
// Permitir peticiones desde tu app React (CORS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");


include 'configs/conexionBD.php';

try{
    $consulta = $conexion->query("SELECT * FROM producto");
    $resultado =  mysqli_fetch_all($consulta,  MYSQLI_ASSOC);
}catch (Exception $e) {
    echo 'Excepción recibida: ',  $e->getMessage(), "\n";
    }
    echo json_encode($resultado);
?>