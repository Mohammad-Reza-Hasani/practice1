<?php


$act = isset($_POST['act']) ? $_POST['act'] : '';

// دریافت dataInfo و تبدیل به آرایه
$dataInfoRaw = isset($_POST['dataInfo']) ? $_POST['dataInfo'] : '{}';
$dataInfo = json_decode($dataInfoRaw, true);

// استخراج مقادیر کد ملی و کد پستی
$nationalID = $dataInfo['national_id'];
$postalCode = $dataInfo['postal_code'];
if ($act == "checkUserExists") {
    try {
        $results = 0;
        $query = "SELECT COUNT(*) as total FROM users WHERE USR_USERNAME = '$nationalID'";

      //  $DB_ID = "33901933568887a25120bb9000555396";
        $results = executeQuery($query);
        header("Content-Type: application/json");
        die(json_encode(['result' => $results[1]['total'] > 0]));

    } catch (Exception $e) {
        header("Content-Type: application/json");
        die(json_encode(['Error occurred:' => $e->getMessage()]));
    }
}
