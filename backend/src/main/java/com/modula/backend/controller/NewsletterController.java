package com.modula.backend.controller;

import com.modula.backend.dto.NewsletterRequest;
import com.modula.backend.dto.NewsletterResponse;
import com.modula.backend.service.NewsletterService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/newsletter")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NewsletterController {

    private final NewsletterService newsletterService;

    @PostMapping("/subscriptions")
    public NewsletterResponse subscribe(@Valid @RequestBody NewsletterRequest request) {
        return newsletterService.subscribe(request);
    }
}
