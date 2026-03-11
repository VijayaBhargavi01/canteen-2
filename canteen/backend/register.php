<?php

include "db.php";

$name = $_POST['name'];
$email = $_POST['email'];
$studentId = $_POST['studentId'];
$password = password_hash($_POST['password'], PASSWORD_DEFAULT);

$sql = "INSERT INTO users(name,email,student_id,password)
VALUES('$name','$email','$studentId','$password')";

if($conn->query($sql)){
header("Location: ../login.html");
}else{
echo "Registration Failed";
}

?>