package com.modula.backend;

import com.modula.backend.controller.NewsletterController;
import com.modula.backend.dto.NewsletterRequest;
import com.modula.backend.dto.NewsletterResponse;
import com.modula.backend.service.NewsletterService;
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

@WebMvcTest(controllers = NewsletterController.class)
@AutoConfigureMockMvc(addFilters = false)
class NewsletterControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private NewsletterService newsletterService;

    @Test
    void shouldAcceptValidNewsletterSubscription() throws Exception {
        when(newsletterService.subscribe(any(NewsletterRequest.class)))
                .thenReturn(new NewsletterResponse("demo@example.com", "Subscription saved successfully"));

        mockMvc.perform(post("/api/newsletter/subscriptions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"demo@example.com\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("demo@example.com"))
                .andExpect(jsonPath("$.message").value("Subscription saved successfully"));
    }
}
