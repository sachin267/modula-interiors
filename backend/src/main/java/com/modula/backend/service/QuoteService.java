package com.modula.backend.service;

import com.modula.backend.dto.QuoteRequest;
import com.modula.backend.dto.QuoteResponse;
import com.modula.backend.entity.Quote;
import com.modula.backend.repository.QuoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class QuoteService {

    private final QuoteRepository repository;

    public QuoteResponse createQuote(QuoteRequest request) {
        Quote quote = new Quote();
        quote.setCustomerType(request.getCustomerType());
        quote.setEnquiryType(request.getEnquiryType());
        quote.setCompanyName(request.getCompanyName());
        quote.setFullName(request.getFullName());
        quote.setPhone(request.getPhone());
        quote.setLocation(request.getLocation());
        quote.setNotes(request.getNotes());

        Quote saved = repository.save(quote);
        return new QuoteResponse(
                saved.getId(),
                saved.getCustomerType(),
                saved.getEnquiryType(),
                saved.getFullName(),
                saved.getPhone(),
                saved.getLocation(),
                saved.getNotes(),
                "Quote request submitted successfully"
        );
    }
}
