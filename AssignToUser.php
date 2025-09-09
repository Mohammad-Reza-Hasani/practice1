<?php


$txt_username = @@txt_national_code == "" ? @@txt_agent_national_code : @@txt_national_code;

$query = "SELECT USR_UID FROM users WHERE USR_USERNAME = '$txt_username' ";

$user =  executeQuery($query);

if (is_array($user) && count($user) > 0){
    @@userID = $user[1]["USR_UID"];
    $groupUID = '69320600568be95f193ced2019511703';
    PMFAssignUserToGroup($user[1]["USR_UID"],$groupUID);
}


