<?php

// $txt_username = 'testuser12345';
// $txt_password = '123456';
// $txt_full_name = 'Test User';


$txt_username = @@txt_national_code == "" ? @@txt_agent_national_code : @@txt_national_code;
$txt_password = @@txt_mobile == "" ? @@txt_agent_mobile : @@txt_mobile;
$txt_full_name =  @@txt_full_name == "" ? @@txt_agent_full_name : @@txt_full_name;
$txt_username = strval($txt_username);
$txt_password = strval($txt_password);
$txt_full_name = strval($txt_full_name);

@@debug_username = $txt_username;



$var = PMFCreateUser($txt_username,$txt_password, $txt_full_name,$txt_full_name, 'test@gmail.com', 'PROCESSMAKER_OPERATOR');

if ($var)
   @@result = "not created";
else
    @@result ="created";



// $txt_username = @@txt_national_code == "" ? @@txt_agent_national_code : @@txt_national_code;
// $txt_password = @@txt_mobile == "" ? @@txt_agent_mobile : @@txt_mobile;
// $txt_full_name =  @@txt_full_name == "" ? @@txt_agent_full_name : @@txt_full_name;
// $txt_username = strval($txt_username);
// $txt_password = strval($txt_password);
// $txt_full_name = strval($txt_full_name);

// $apiServer = "http://localhost"; //set to your ProcessMaker address

// $accessToken = isset($_COOKIE['access_token']) ? $_COOKIE['access_token'] : getAccessToken();

// @@debug_username = $accessToken;
// $postParams = array(
//     'usr_username'   => $txt_username,
//     'usr_firstname'  => $txt_full_name,
//     'usr_lastname'   => $txt_full_name,
//     'usr_email'      => "janedoe@example.com",
//     'usr_status'     => "ACTIVE",
//     'usr_role'       => "PROCESSMAKER_OPERATOR",
//     'usr_new_pass'   => $txt_password,
//     'usr_cnf_pass'   => $txt_password,
//     'usr_address'    => "740 Turtle Dove lane",
//     'usr_zip_code'   => "46135",
//     'usr_phone'      => $txt_password,
// );

// $ch = curl_init($apiServer . "/api/1.0/workflow/user");
// curl_setopt($ch, CURLOPT_HTTPHEADER, array("Authorization: Bearer $accessToken"));
// curl_setopt($ch, CURLOPT_HEADER, false);
// curl_setopt($ch, CURLOPT_TIMEOUT, 30);
// curl_setopt($ch, CURLOPT_POST, 1);
// curl_setopt($ch, CURLOPT_POSTFIELDS, $postParams);
// curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
// $oUser = json_decode(curl_exec($ch));

// if (!isset($oUser)) {
//     print "Error accessing $apiServer: \n" . curl_error($ch);
// } elseif (isset($oUser->error)) {
//     print "Error in $apiServer: \nCode: {$oUser->error->code}\nMessage: {$oUser->error->message}\n";
// } else {
//     print "User '{$oUser->usr_username}' created with UID: {$oUser->usr_uid}\n";
// }
// curl_close($ch);



$username = $txt_username;
$result = PMFCreateUser($username, 'sample', 'Daniela', 'Baker', 'daniela@example.com',
   'PROCESSMAKER_OPERATOR', '2018-12-31', 'ACTIVE');
if ($result) {
   require_once 'classes/model/Users.php';
   $u = new Users();
   $aUser = $u->loadByUsernameInArray($username);
   $aUser = $u->load($aUser['USR_UID']);
   $aUser['USR_COUNTRY']      = 'US';   //United States
   $aUser['USR_CITY']         = 'NY';   //New York
   $aUser['USR_LOCATION']     = 'BUF';  //Buffalo
   $aUser['USR_ADDRESS']      = "371 Everest Ave\nClearview NC";
   $aUser['USR_PHONE']        = '1-374-234-2322';
   $aUser['USR_ZIP_CODE']     = '46135';
   $aUser['USR_POSITION']     = 'Chief Accountant';
   $aReplaced = $u->loadByUsernameInArray('dsmith');
   $aUser['USR_REPLACED_BY']  = $aReplaced['USR_UID'];
   $aUser["USR_UX"] = "SWITCHABLE";
   //$aUser["USR_COST_BY_HOUR"] = 20.00;  //enterprise edition only
   //$aUser["USR_UNIT_COST"] = "hours";  //enterprise edition only
   //$aUser["USR_TIME_ZONE"] = 'America/New_York'; //enterprise edition only
   //$aUser["USR_DEFAULT_LANG"] = 'es'; //enterprise edition only
  $u->create($aUser);}


  