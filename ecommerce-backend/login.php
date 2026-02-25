<?php
// Permitir peticiones desde tu app React (CORS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Leer los datos enviados desde React
$json = file_get_contents('php://input');
$data = json_decode($json);

$email = $data->email;
$password = $data->password;

// --- AQUÍ HARÍAS TU CONSULTA A LA BASE DE DATOS ---

include 'claseUser.php';
include 'configs/conexionBD.php';

try{
        $consulta = $conexion->query("SELECT * from usuario WHERE nombre = '$email' AND clave = '$password'");
        $resultado = mysqli_fetch_all($consulta);
       
    }catch (Exception $e) {
    echo 'Excepción recibida: ',  $e->getMessage(), "\n";
    }

if($resultado != null){
         $user = new user($resultado[0][0], $resultado[0][1], $resultado[0][2]);    
        echo json_encode([
        "success" => true,
        "email" => $user->nombre,
        "id" => $user->id
    ]);
}else{
     echo json_encode([
        "success" => false,
        "message" => "Usuario o clave inválidos"
    ]);
}

?>