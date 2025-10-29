<?php
// contact.php — Envoi d'email simple côté serveur (hébergement PHP requis)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $name = trim($_POST['name'] ?? '');
  $email = trim($_POST['email'] ?? '');
  $message = trim($_POST['message'] ?? '');

  if ($name && filter_var($email, FILTER_VALIDATE_EMAIL) && $message) {
    $to = 'sidiki940917@gmail.com'; // <-- ton email
    $subject = 'Contact portfolio — ' . $name;
    $headers = 'From: ' . $email . "\r\n" . 'Reply-To: ' . $email;
    $sent = mail($to, $subject, $message, $headers);
    echo $sent ? 'Message envoyé. Merci !'
               : 'Erreur lors de l\'envoi. Vérifiez la configuration mail du serveur.';
  } else {
    echo 'Champs invalides.';
  }
} else {
  echo 'Méthode non autorisée.';
}
