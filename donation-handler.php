<?php
// Simple donation form handler for Namecheap hosting
header('Content-Type: application/json');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Basic input sanitization
$contact_name = isset($_POST['contact_name']) ? trim($_POST['contact_name']) : '';
$contact_email = isset($_POST['contact_email']) ? trim($_POST['contact_email']) : '';
$contact_phone = isset($_POST['contact_phone']) ? trim($_POST['contact_phone']) : '';
$contact_type = isset($_POST['contact_type']) ? trim($_POST['contact_type']) : '';
$contact_message = isset($_POST['contact_message']) ? trim($_POST['contact_message']) : '';

// Validate required fields
if (empty($contact_name) || empty($contact_email) || empty($contact_type) || empty($contact_message)) {
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields']);
    exit;
}

// Basic email validation
if (!filter_var($contact_email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address']);
    exit;
}

// Email configuration
$to = 'foundation@incarcerationrestoration.org';
$subject = 'New Donation Inquiry - IRF';
$headers = 'From: noreply@incarcerationrestoration.org' . "\r\n" .
           'Reply-To: ' . $contact_email . "\r\n" .
           'Content-Type: text/plain; charset=UTF-8' . "\r\n" .
           'X-Mailer: PHP/' . phpversion();

// Build email body
$email_body = "New Donation Inquiry\n\n";
$email_body .= "Name: " . $contact_name . "\n";
$email_body .= "Email: " . $contact_email . "\n";
$email_body .= "Phone: " . ($contact_phone ?: 'Not provided') . "\n";
$email_body .= "Interest Type: " . $contact_type . "\n";
$email_body .= "Message: " . $contact_message . "\n\n";
$email_body .= "Submitted: " . date('Y-m-d H:i:s') . "\n";
$email_body .= "IP Address: " . $_SERVER['REMOTE_ADDR'] . "\n";

// Send email
$mail_sent = mail($to, $subject, $email_body, $headers);

if ($mail_sent) {
    echo json_encode(['success' => true, 'message' => 'Thank you for your donation inquiry! We will get back to you soon.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to send message. Please try again or contact us directly.']);
}
?> 