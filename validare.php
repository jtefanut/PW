<?php
/**
 * Fișierul validare.php – validare pe server (PHP) pentru formularul de contact.
 * Rulează pe un server cu PHP (nu în Next.js direct). Se trimite prin POST.
 */

header('Content-Type: text/html; charset=utf-8');

$eroare = null;
$mesajSucces = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nume    = trim($_POST['nume'] ?? '');
    $email   = trim($_POST['email'] ?? '');
    $tip     = trim($_POST['tip'] ?? '');
    $mesaj   = trim($_POST['mesaj'] ?? '');
    $termene = isset($_POST['termene']) ? true : false;

    if (strlen($nume) < 2) {
        $eroare = 'Introduceți numele și prenumele (minim 2 caractere).';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $eroare = 'Introduceți o adresă de e-mail validă.';
    } elseif (!in_array($tip, ['email', 'sms', 'apel', 'altul'])) {
        $eroare = 'Selectați un tip de mesaj valid.';
    } elseif (strlen($mesaj) < 10) {
        $eroare = 'Scrieți un mesaj de minim 10 caractere.';
    } elseif (!$termene) {
        $eroare = 'Trebuie să confirmați că datele sunt adevărate.';
    } else {
        $mesajSucces = 'Mulțumim, ' . htmlspecialchars($nume, ENT_QUOTES, 'UTF-8') .
            '! Raportul a fost trimis cu succes. Echipa Eloquence Security vă va contacta.';
    }
}
?>
<!DOCTYPE html>
<html lang="ro">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rezultat raportare | Eloquence Security</title>
    <style>
        body { font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif; background: #0B0D12; color: #F1F3F7; line-height: 1.6; padding: 2rem; }
        .card { max-width: 480px; margin: 0 auto; background: #171B24; padding: 2rem; border-radius: 0.75rem; border: 1px solid #292F3B; }
        h1 { color: #8B7CFF; margin-top: 0; }
        .err { color: #F05D67; background: #F05D6710; border: 1px solid #F05D6730; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; }
        .ok { color: #35C98A; background: #35C98A10; border: 1px solid #35C98A30; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; }
        a { color: #8B7CFF; text-decoration: underline; }
        .btn { display: inline-block; background: #8B7CFF; color: #fff; padding: 0.75rem 1.5rem; border-radius: 0.5rem; text-decoration: none; margin-top: 1rem; }
        .btn:hover { background: #7A6AE8; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Eloquence Security – Raportare</h1>
        <?php if ($eroare): ?>
            <div class="err"><?php echo htmlspecialchars($eroare, ENT_QUOTES, 'UTF-8'); ?></div>
            <a href="/formular" class="btn">Înapoi la formular</a>
        <?php elseif ($mesajSucces): ?>
            <div class="ok"><?php echo htmlspecialchars($mesajSucces, ENT_QUOTES, 'UTF-8'); ?></div>
            <a href="/" class="btn">Pagina principală</a>
        <?php else: ?>
            <p>Acces neautorizat direct la această pagină.</p>
            <a href="/formular" class="btn">Înapoi la formular</a>
        <?php endif; ?>
    </div>
</body>
</html>
