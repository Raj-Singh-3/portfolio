package com.rs.portfolio.mail;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/mail")
@CrossOrigin(origins = "${app.frontend-url}")
public class MailController {

	private final EmailService emailService;
	private final VerificationStore verificationStore;
	private final String backendUrl;

	public MailController(
			EmailService emailService,
			VerificationStore verificationStore,
			@Value("${app.backend-url}") String backendUrl) {
		this.emailService = emailService;
		this.verificationStore = verificationStore;
		this.backendUrl = backendUrl;
	}

	@PostMapping("/send")
	public ResponseEntity<String> sendVerification(@RequestBody ContactRequest request) {
		if (isBlank(request.name()) || isBlank(request.email()) || isBlank(request.message())) {
			return ResponseEntity.badRequest().body("Name, email, and message are required.");
		}

		String token = UUID.randomUUID().toString();
		PendingVerification pendingVerification = new PendingVerification(
				request.name().trim(),
				request.email().trim(),
				request.message().trim());

		verificationStore.save(token, pendingVerification);
		emailService.sendVerificationMail(pendingVerification, "%s/api/mail/verify?token=%s".formatted(backendUrl, token));

		return ResponseEntity.ok("Verification mail sent! Please check your inbox.");
	}

	@GetMapping("/verify")
	public ResponseEntity<String> verify(@RequestParam String token) {
		return verificationStore.remove(token)
				.map(contact -> {
					emailService.forwardVerifiedContact(contact);
					return ResponseEntity.ok("Email verified successfully!");
				})
				.orElseGet(() -> ResponseEntity.badRequest().body("Invalid/expired token"));
	}

	private boolean isBlank(String value) {
		return value == null || value.trim().isEmpty();
	}
}
