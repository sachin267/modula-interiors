package com.modula.backend.service;

import com.modula.backend.dto.OrderRequest;
import com.modula.backend.dto.OrderResponse;
import com.modula.backend.entity.Order;
import com.modula.backend.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository repository;

    public OrderResponse createOrder(OrderRequest request) {
        Order order = new Order();
        order.setCustomerType(request.getCustomerType());
        order.setEnquiryType(request.getEnquiryType());
        order.setCompanyName(request.getCompanyName());
        order.setFullName(request.getFullName());
        order.setPhone(request.getPhone());
        order.setLocation(request.getLocation());
        order.setScaleOrArea(request.getScaleOrArea());
        order.setNotes(request.getNotes());

        Order saved = repository.save(order);
        return new OrderResponse(
                saved.getId(),
                saved.getCustomerType(),
                saved.getEnquiryType(),
                saved.getFullName(),
                saved.getPhone(),
                saved.getLocation(),
                saved.getScaleOrArea(),
                saved.getNotes(),
                "Order request submitted successfully"
        );
    }
}
