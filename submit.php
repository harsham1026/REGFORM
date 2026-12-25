<?php
/**
 * Online Application & Registration Form - Backend Submission Handler
 * Sanitizes POST input and renders a printable Registration Confirmation card.
 */

function sanitize_input($value) {
    return htmlspecialchars(trim((string) $value), ENT_QUOTES, 'UTF-8');
}

$is_post = ($_SERVER['REQUEST_METHOD'] === 'POST');

if ($is_post) {
    $full_name  = sanitize_input($_POST['full_name'] ?? '');
    $email      = sanitize_input($_POST['email'] ?? '');
    $phone      = sanitize_input($_POST['phone'] ?? '');
    $dob        = sanitize_input($_POST['dob'] ?? '');
    $gender     = sanitize_input($_POST['gender'] ?? '');
    $student_id = sanitize_input($_POST['student_id'] ?? '');
    $course     = sanitize_input($_POST['course'] ?? '');
    $batch      = sanitize_input($_POST['batch'] ?? '');
    $address    = sanitize_input($_POST['address'] ?? '');
    $bio        = sanitize_input($_POST['bio'] ?? '');
    $terms      = sanitize_input($_POST['terms'] ?? '');

    $raw_skills = $_POST['skills'] ?? [];
    $skills = [];
    if (is_array($raw_skills)) {
        foreach ($raw_skills as $skill) {
            $clean_skill = sanitize_input($skill);
            if ($clean_skill !== '') {
                $skills[] = $clean_skill;
            }
        }
    }

    // Format Date of Birth nicely if valid
    $formatted_dob = $dob;
    if ($dob !== '') {
        $dob_obj = DateTime::createFromFormat('Y-m-d', $dob);
        if ($dob_obj) {
            $formatted_dob = $dob_obj->format('F j, Y');
        }
    }

    // Submission timestamp & generated reference number
    $submitted_at = date('F j, Y, g:i A T');
    $reference_id = 'APP-' . date('Ymd') . '-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?php echo $is_post ? 'Registration Confirmation' : 'Application Notice'; ?></title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="page-wrapper">
    <div class="card">
      <?php if ($is_post): ?>
        <header class="summary-header">
          <div class="success-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h1>Registration Confirmation</h1>
          <p class="subtitle">Your application has been successfully received.</p>
          <div class="summary-meta">
            <span><strong>Reference ID:</strong> <?php echo $reference_id; ?></span>
            <span><strong>Submitted:</strong> <?php echo $submitted_at; ?></span>
          </div>
        </header>

        <div class="summary-body">
          <section class="summary-section">
            <h2 class="summary-section-title">Personal Details</h2>
            <table class="summary-table">
              <tr>
                <th>Full Name</th>
                <td><?php echo $full_name !== '' ? $full_name : '—'; ?></td>
              </tr>
              <tr>
                <th>Email Address</th>
                <td><?php echo $email !== '' ? $email : '—'; ?></td>
              </tr>
              <tr>
                <th>Phone Number</th>
                <td><?php echo $phone !== '' ? $phone : '—'; ?></td>
              </tr>
              <tr>
                <th>Date of Birth</th>
                <td><?php echo $formatted_dob !== '' ? $formatted_dob : '—'; ?></td>
              </tr>
              <tr>
                <th>Gender</th>
                <td><?php echo $gender !== '' ? $gender : '—'; ?></td>
              </tr>
            </table>
          </section>

          <section class="summary-section">
            <h2 class="summary-section-title">Academic &amp; Course Details</h2>
            <table class="summary-table">
              <tr>
                <th>Student / Applicant ID</th>
                <td><?php echo $student_id !== '' ? $student_id : 'Not Provided'; ?></td>
              </tr>
              <tr>
                <th>Selected Course</th>
                <td><?php echo $course !== '' ? $course : '—'; ?></td>
              </tr>
              <tr>
                <th>Preferred Batch</th>
                <td><?php echo $batch !== '' ? $batch : '—'; ?></td>
              </tr>
              <tr>
                <th>Skills &amp; Interests</th>
                <td>
                  <?php if (!empty($skills)): ?>
                    <div class="tag-list">
                      <?php foreach ($skills as $item): ?>
                        <span class="tag-pill"><?php echo $item; ?></span>
                      <?php endforeach; ?>
                    </div>
                  <?php else: ?>
                    None selected
                  <?php endif; ?>
                </td>
              </tr>
            </table>
          </section>

          <section class="summary-section">
            <h2 class="summary-section-title">Address &amp; Statement of Purpose</h2>
            <table class="summary-table">
              <tr>
                <th>Full Address</th>
                <td><?php echo $address !== '' ? nl2br($address) : '—'; ?></td>
              </tr>
              <tr>
                <th>Short Bio / SOP</th>
                <td><?php echo $bio !== '' ? nl2br($bio) : '—'; ?></td>
              </tr>
              <tr>
                <th>Terms &amp; Conditions</th>
                <td><?php echo $terms !== '' ? 'Accepted' : 'Not Accepted'; ?></td>
              </tr>
            </table>
          </section>

          <div class="summary-actions no-print">
            <a href="index.html" class="btn btn-secondary">&larr; Register Another</a>
            <button type="button" class="btn btn-primary" onclick="window.print();">Print / Save as PDF</button>
          </div>
        </div>

      <?php else: ?>
        <div class="notice-box">
          <h1>No Application Data Found</h1>
          <p>Please fill out and submit the registration form to view your confirmation summary.</p>
          <a href="index.html" class="btn btn-primary">Go to Registration Form</a>
        </div>
      <?php endif; ?>
    </div>
  </main>
</body>
</html>
