<?php
// Simple CSRF token generator for Namecheap hosting
header('Content-Type: application/json');

// Generate a simple token (less secure but more compatible)
$token = bin2hex(random_bytes(16));

// Return token for AJAX requests
echo json_encode(['token' => $token]);
?> 