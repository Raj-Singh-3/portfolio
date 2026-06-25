package com.rs.portfolio.mail;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
	@Value("${spring.mail.username}")
	private String mailUser;
	@Value("${app.backend-url}")
	private String backendUrl;

	@PostConstruct
	public void checkConfig() {
		System.out.println("Loaded MAIL_USERNAME: " + mailUser);
	}
	@PostConstruct
	public void checkConfig2() {
		System.out.println("Loaded BACKEND_URL: " + backendUrl);
	}


	private final JavaMailSender mailSender;
	private final String ownerEmail;

	public EmailService(JavaMailSender mailSender, @Value("${spring.mail.username}") String ownerEmail) {
		this.mailSender = mailSender;
		this.ownerEmail = ownerEmail;
	}

	public void sendVerificationMail(PendingVerification contact, String verificationLink) {
		SimpleMailMessage message = new SimpleMailMessage();
		message.setTo(contact.email());
		message.setSubject("Verify your portfolio contact request");
		message.setText("""
				Hi %s,

				Please verify your email address to send your message:
				%s

				If you did not submit this request, you can ignore this email.
				""".formatted(contact.name(), verificationLink));

		mailSender.send(message);
	}

	public void forwardVerifiedContact(PendingVerification contact) {
		SimpleMailMessage message = new SimpleMailMessage();
		message.setTo(ownerEmail);
		message.setReplyTo(contact.email());
		message.setSubject("Verified portfolio contact from " + contact.name());
		message.setText("""
				Name: %s
				Email: %s

				Message:
				%s
				""".formatted(contact.name(), contact.email(), contact.message()));

		mailSender.send(message);
	}
}
