package com.modula.backend.service;

import com.modula.backend.dto.NewsletterRequest;
import com.modula.backend.dto.NewsletterResponse;
import com.modula.backend.entity.NewsletterSubscriber;
import com.modula.backend.repository.NewsletterSubscriberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class NewsletterService {

    private final NewsletterSubscriberRepository repository;

    public NewsletterResponse subscribe(NewsletterRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        Optional<NewsletterSubscriber> existing = repository.findByEmail(normalizedEmail);

        if (existing.isPresent()) {
            NewsletterSubscriber subscriber = existing.get();
            if (!subscriber.isActive()) {
                subscriber.setActive(true);
                repository.save(subscriber);
            }
            return new NewsletterResponse(normalizedEmail, "You are already subscribed");
        }

        NewsletterSubscriber subscriber = new NewsletterSubscriber();
        subscriber.setEmail(normalizedEmail);
        repository.save(subscriber);

        return new NewsletterResponse(normalizedEmail, "Subscription saved successfully");
    }
}
