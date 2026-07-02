package com.modula.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class OrderResponse {
    private Long id;
    private String customerType;
    private String enquiryType;
    private String fullName;
    private String phone;
    private String location;
    private String scaleOrArea;
    private String notes;
    private String message;
}
