<?php
include 'db.php';

$result = $conn->query("SELECT name, votos FROM combos");
$labels = [];
$counts = [];

while ($row = $result->fetch_assoc()) {
  $labels[] = $row['name'];
  $counts[] = (int)$row['votos'];
}

echo json_encode(["labels" => $labels, "counts" => $counts]);

$conn->close();
?>
