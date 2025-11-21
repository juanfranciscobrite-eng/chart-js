<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);
$combo_id = $data["combo_id"];

$sql = "UPDATE combos SET votos = votos + 1 WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $combo_id);

if ($stmt->execute()) {
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "error" => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
