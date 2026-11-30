<?php
/**
 * Fișierul db.php – exemplu de conexiune la o bază de date MySQL (opțional).
 */

header('Content-Type: text/plain; charset=utf-8');

$host = 'localhost';
$dbname = 'eloquence_security';
$username = 'root';
$password = '';

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
    echo "Conexiune la MySQL realizată cu succes.\n";
} catch (PDOException $e) {
    echo "Eroare la conexiune: " . $e->getMessage() . "\n";
}
?>
