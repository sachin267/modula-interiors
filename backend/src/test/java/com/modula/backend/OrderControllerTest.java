package com.modula.backend;

import com.modula.backend.controller.OrderController;
import com.modula.backend.dto.OrderRequest;
import com.modula.backend.dto.OrderResponse;
import com.modula.backend.service.OrderService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = OrderController.class)
@AutoConfigureMockMvc(addFilters = false)
class OrderControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private OrderService orderService;

    @Test
    void shouldAcceptOrderRequest() throws Exception {
        when(orderService.createOrder(any(OrderRequest.class)))
                .thenReturn(new OrderResponse(3L, "b2c", "Living Room", "Alex Doe", "+919999999997", "Mumbai", "300", "Place an order", "Order request submitted successfully"));

        mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"customerType\":\"b2c\",\"enquiryType\":\"Living Room\",\"fullName\":\"Alex Doe\",\"phone\":\"+919999999997\",\"location\":\"Mumbai\",\"scaleOrArea\":\"300\",\"notes\":\"Place an order\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fullName").value("Alex Doe"))
                .andExpect(jsonPath("$.enquiryType").value("Living Room"))
                .andExpect(jsonPath("$.message").value("Order request submitted successfully"));
    }
}
