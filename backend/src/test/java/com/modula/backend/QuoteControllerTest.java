package com.modula.backend;

import com.modula.backend.controller.QuoteController;
import com.modula.backend.dto.QuoteRequest;
import com.modula.backend.dto.QuoteResponse;
import com.modula.backend.service.QuoteService;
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

@WebMvcTest(controllers = QuoteController.class)
@AutoConfigureMockMvc(addFilters = false)
class QuoteControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private QuoteService quoteService;

    @Test
    void shouldAcceptQuoteRequest() throws Exception {
        when(quoteService.createQuote(any(QuoteRequest.class)))
                .thenReturn(new QuoteResponse(2L, "b2b", "Wardrobe", "Jane Doe", "+919999999998", "Pune", "Need a quote", "Quote request submitted successfully"));

        mockMvc.perform(post("/api/quotes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"customerType\":\"b2b\",\"enquiryType\":\"Wardrobe\",\"fullName\":\"Jane Doe\",\"phone\":\"+919999999998\",\"location\":\"Pune\",\"notes\":\"Need a quote\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fullName").value("Jane Doe"))
                .andExpect(jsonPath("$.enquiryType").value("Wardrobe"))
                .andExpect(jsonPath("$.message").value("Quote request submitted successfully"));
    }
}
