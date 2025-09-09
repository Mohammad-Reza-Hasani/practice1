<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");


if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Only POST requests allowed"]);
    exit;
}


//$data = json_decode($_POST['data']);

$data = json_decode(file_get_contents('php://input'));

//var_dump($data);

$national_code = $data->national_code ?? null;


//var_dump($national_code);

if (!$national_code ) {
    http_response_code(400);
    echo json_encode(["error" => "Missing parameter national code"]);
    exit;
}

function connect()
{
    try {
        list($host, $database, $user, $password) = ["localhost:3307", "bitnami_pm", "root", "123456"];
        $database = new PDO("mysql:host=$host;dbname=$database;charset=utf8", $user, $password);
       // var_dump($database);
        $database->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        return $database;
    } catch (PDOException $error) {
        http_response_code(500);
        echo json_encode(["error" => $error->getMessage()]);
        exit;
    }
}

try {
    $db = connect();
    $query = "SELECT COUNT(*) as total FROM users WHERE USR_USERNAME = :national_code ";
    $statement = $db->prepare($query);
    $statement->execute([
        "national_code" => $national_code
    ]);
    $result = $statement->fetch(PDO::FETCH_ASSOC);
    
   // var_dump($national_code);
    echo json_encode(["result" => $result["total"] > 0]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
    
