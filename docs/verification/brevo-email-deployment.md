# Brevo HTTPS email transport

Implemented 21 November 2026. No real email was sent during controlled tests.

Railway variables: BREVO_API_KEY (API key with transactional email send permission), BREVO_SENDER_EMAIL (verified sender), BREVO_SENDER_NAME (CANVAS).

Any Brevo setting selects HTTPS exclusively. Incomplete configuration fails closed. When all Brevo settings are absent, the existing local Gmail SMTP configuration remains supported. No SMTP fallback or automatic retry occurs after a Brevo rejection or timeout.

The transport POSTs to https://api.brevo.com/v3/smtp/email with a 15-second timeout and requires HTTP 201 plus a messageId receipt. Provider acceptance does not guarantee inbox delivery; check Brevo transactional logs and the recipient inbox for deployment acceptance.

Buyer and supplier registration now accept either complete email configuration. Login, registration, recovery, password change and email change share the same challenge service. OTP generation, digest storage, five-minute expiry, rate limits, verification and access rules remain unchanged. The delivered_at field is set only after transport acceptance. No provider errors, keys or codes are logged by the transport.

Before live testing, push the source changes and deploy the matching commit in Railway. Use a normal app sign-in to request a code, check inbox/spam and provider logs, and verify the code in the app. A successful deployment or /health response alone does not establish email delivery.

Tests cover request format, configuration selection, rejection, quota errors, server errors, timeouts, missing receipts, SMTP compatibility and no delivered_at update after provider failure. Automated tests use mocked transports and send no external messages.
