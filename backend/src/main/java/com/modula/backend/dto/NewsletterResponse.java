package com.modula.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class NewsletterResponse {
    private String email;
    private String message;
}
