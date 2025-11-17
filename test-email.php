<?php
// Simple email test for Namecheap hosting
header('Content-Type: text/plain');

echo "Testing email functionality...\n\n";

// Test email configuration
$to = 'cameron.wilder.booth@gmail.com';
$subject = 'Email Test - IRF Website';
$message = "This is a test email from your IRF website.\n\n";
$message .= "Time: " . date('Y-m-d H:i:s') . "\n";
$message .= "Server: " . $_SERVER['SERVER_NAME'] . "\n";
$message .= "PHP Version: " . phpversion() . "\n";

$headers = 'From: noreply@incarcerationrestoration.org' . "\r\n" .
           'Content-Type: text/plain; charset=UTF-8' . "\r\n" .
           'X-Mailer: PHP/' . phpversion();

echo "Attempting to send test email...\n";
echo "To: " . $to . "\n";
echo "Subject: " . $subject . "\n";
echo "Headers: " . $headers . "\n\n";

$result = mail($to, $subject, $message, $headers);

if ($result) {
    echo "SUCCESS: Test email sent successfully!\n";
    echo "Please check your email at: " . $to . "\n";
    echo "Also check your spam/junk folder.\n";
} else {
    echo "FAILED: Test email could not be sent.\n";
    echo "This might indicate an issue with the mail server configuration.\n";
}

echo "\nTest completed.";
?> 