<?php
// Simple referral form handler for Namecheap hosting
header('Content-Type: application/json');

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Verify reCAPTCHA
$recaptcha_token = isset($_POST['recaptcha_token']) ? $_POST['recaptcha_token'] : '';
if (empty($recaptcha_token)) {
    echo json_encode(['success' => false, 'message' => 'reCAPTCHA verification failed']);
    exit;
}

// Verify the token with Google
$recaptcha_secret = '6LduHpwrAAAAAHQr4hS1uCUB0CuzIiVdgVNrzbMN';
$verify_url = 'https://www.google.com/recaptcha/api/siteverify';
$data = [
    'secret' => $recaptcha_secret,
    'response' => $recaptcha_token
];

$options = [
    'http' => [
        'header' => "Content-type: application/x-www-form-urlencoded\r\n",
        'method' => 'POST',
        'content' => http_build_query($data)
    ]
];

$context = stream_context_create($options);
$response = file_get_contents($verify_url, false, $context);
$result = json_decode($response);

if (!$result->success || $result->score < 0.5) {
    echo json_encode(['success' => false, 'message' => 'reCAPTCHA verification failed']);
    exit;
}

// Basic input sanitization
$referrer_name = isset($_POST['referrerName']) ? trim($_POST['referrerName']) : '';
$referrer_email = isset($_POST['referrerEmail']) ? trim($_POST['referrerEmail']) : '';
$referrer_phone = isset($_POST['referrerPhone']) ? trim($_POST['referrerPhone']) : '';
$referrer_organization = isset($_POST['referrerOrganization']) ? trim($_POST['referrerOrganization']) : '';
$participant_name = isset($_POST['participantName']) ? trim($_POST['participantName']) : '';
$participant_age = isset($_POST['participantAge']) ? (int)$_POST['participantAge'] : 0;
$release_date = isset($_POST['releaseDate']) ? trim($_POST['releaseDate']) : '';
$facility = isset($_POST['facility']) ? trim($_POST['facility']) : '';
$referral_reason = isset($_POST['referralReason']) ? trim($_POST['referralReason']) : '';
$urgency = isset($_POST['urgency']) ? trim($_POST['urgency']) : '';
$additional_notes = isset($_POST['additionalNotes']) ? trim($_POST['additionalNotes']) : '';

// Log the received data to a file
$log_entry = date('Y-m-d H:i:s') . " - Referral form submitted\n";
$log_entry .= "Referrer: " . $referrer_name . " (" . $referrer_email . ")\n";
$log_entry .= "Participant: " . $participant_name . " (Age: " . $participant_age . ")\n";
$log_entry .= "Urgency: " . $urgency . "\n";
$log_entry .= "----------------------------------------\n";
file_put_contents('referral_log.txt', $log_entry, FILE_APPEND | LOCK_EX);

// Validate required fields
if (empty($referrer_name) || empty($referrer_email) || empty($referrer_organization) || 
    empty($participant_name) || empty($participant_age) || empty($release_date) || 
    empty($referral_reason) || empty($urgency)) {
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields']);
    exit;
}

// Basic email validation
if (!filter_var($referrer_email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address']);
    exit;
}

// Age validation
if ($participant_age < 18 || $participant_age > 24) {
    echo json_encode(['success' => false, 'message' => 'Participant age must be between 18-24']);
    exit;
}

// Email configuration - try multiple approaches
$to = 'foundation@incarcerationrestoration.org'; // Use your personal email for testing
$subject = 'New Referral Submission - IRF';
$message = "New Referral Submission\n\n";
$message .= "REFERRER INFORMATION:\n";
$message .= "Name: " . $referrer_name . "\n";
$message .= "Email: " . $referrer_email . "\n";
$message .= "Phone: " . ($referrer_phone ?: 'Not provided') . "\n";
$message .= "Organization: " . $referrer_organization . "\n\n";
$message .= "PARTICIPANT INFORMATION:\n";
$message .= "Name: " . $participant_name . "\n";
$message .= "Age: " . $participant_age . "\n";
$message .= "Expected Release Date: " . $release_date . "\n";
$message .= "Current Facility: " . ($facility ?: 'Not specified') . "\n\n";
$message .= "REFERRAL DETAILS:\n";
$message .= "Reason for Referral: " . $referral_reason . "\n";
$message .= "Urgency Level: " . $urgency . "\n";
$message .= "Additional Notes: " . ($additional_notes ?: 'None') . "\n\n";
$message .= "Submitted: " . date('Y-m-d H:i:s') . "\n";
$message .= "IP Address: " . $_SERVER['REMOTE_ADDR'] . "\n";

// Try different header configurations
$headers = array();
$headers[] = 'From: IRF Website <noreply@' . $_SERVER['SERVER_NAME'] . '>';
$headers[] = 'Reply-To: ' . $referrer_email;
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'X-Mailer: PHP/' . phpversion();

$header_string = implode("\r\n", $headers);

// Log email attempt
$email_log = date('Y-m-d H:i:s') . " - Attempting to send email to: " . $to . "\n";
file_put_contents('email_log.txt', $email_log, FILE_APPEND | LOCK_EX);

// Send email
$mail_sent = mail($to, $subject, $message, $header_string);

// Log the result
$result_log = date('Y-m-d H:i:s') . " - Mail send result: " . ($mail_sent ? 'SUCCESS' : 'FAILED') . "\n";
file_put_contents('email_log.txt', $result_log, FILE_APPEND | LOCK_EX);

if ($mail_sent) {
    echo json_encode(['success' => true, 'message' => 'Referral submitted successfully! Our team will follow up within 72 hours to schedule intake.']);
} else {
    // Get the last error
    $error = error_get_last();
    $error_log = date('Y-m-d H:i:s') . " - Mail error: " . print_r($error, true) . "\n";
    file_put_contents('email_log.txt', $error_log, FILE_APPEND | LOCK_EX);
    echo json_encode(['success' => false, 'message' => 'Failed to send referral. Please try again or contact us directly.']);
}
?> 