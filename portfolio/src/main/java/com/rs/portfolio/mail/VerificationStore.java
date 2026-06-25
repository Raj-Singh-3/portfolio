package com.rs.portfolio.mail;

import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Component;

@Component
public class VerificationStore {

	private final Map<String, PendingVerification> pendingContacts = new ConcurrentHashMap<>();

	public void save(String token, PendingVerification verification) {
		pendingContacts.put(token, verification);
	}

	public Optional<PendingVerification> remove(String token) {
		return Optional.ofNullable(pendingContacts.remove(token));
	}
}
