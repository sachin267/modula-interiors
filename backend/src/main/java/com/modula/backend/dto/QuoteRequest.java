package com.modula.backend.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class QuoteRequest {

    @NotBlank(message = "Customer type is required")
    private String customerType;

    @NotBlank(message = "Quote type is required")
    private String enquiryType;

    private String companyName;

    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotBlank(message = "Phone number is required")
    private String phone;

    @NotBlank(message = "Location is required")
    private String location;

    private String notes;
}
