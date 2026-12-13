
package portfolio_backend;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

class ContactApiTest {

    private MockMvc createMockMvc() {

        ContactRepository repository = mock(ContactRepository.class);
        ContactService service = new ContactService(repository);
        ContactController controller = new ContactController(service);

        return MockMvcBuilders
                .standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    void contactEndpointShouldAcceptValidRequest() throws Exception {

        ContactRepository repository = mock(ContactRepository.class);
        ContactService service = new ContactService(repository);
        ContactController controller = new ContactController(service);

        MockMvc mockMvc = MockMvcBuilders
                .standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "email": "utkarsh@example.com",
                    "subject": "Portfolio Feedback",
                    "message": "I would like to connect with you."
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("success"))
                .andExpect(jsonPath("$.message")
                        .value("Your message has been received successfully!"));
                verify(repository).save(any(Contact.class));    }

    @Test
    void contactEndpointShouldRejectInvalidEmail() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "email": "invalid-email",
                    "subject": "Feedback",
                    "message": "Hello!"
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.email").exists());
    }

    @Test
    void contactEndpointShouldRejectEmptyFields() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String requestBody = """
                {
                    "name": "",
                    "email": "",
                    "subject": "",
                    "message": ""
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.name").exists())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.subject").exists())
                .andExpect(jsonPath("$.errors.message").exists());
    }

    @Test
    void contactEndpointShouldRejectNameExceedingMaxLength() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String longName = "A".repeat(101);

        String requestBody = """
                {
                    "name": "%s",
                    "email": "utkarsh@example.com",
                    "subject": "Feedback",
                    "message": "Hello!"
                }
                """.formatted(longName);

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.name").exists());
    }

    @Test
    void contactEndpointShouldRejectMessageExceedingMaxLength() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String longMessage = "A".repeat(2001);

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "email": "utkarsh@example.com",
                    "subject": "Feedback",
                    "message": "%s"
                }
                """.formatted(longMessage);

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.message").exists());
    }

    @Test
    void contactEndpointShouldRejectSubjectExceedingMaxLength() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String longSubject = "A".repeat(151);

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "email": "utkarsh@example.com",
                    "subject": "%s",
                    "message": "Hello!"
                }
                """.formatted(longSubject);

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.subject").exists());
    }

    @Test
    void contactEndpointShouldHandleUnexpectedException() throws Exception {

        ContactRepository repository = mock(ContactRepository.class);

        when(repository.save(any(Contact.class)))
                .thenThrow(new RuntimeException("Database failure"));

        ContactService service = new ContactService(repository);
        ContactController controller = new ContactController(service);

        MockMvc mockMvc = MockMvcBuilders
                .standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "email": "utkarsh@example.com",
                    "subject": "Feedback",
                    "message": "Hello!"
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.status").value("error"))
                .andExpect(jsonPath("$.message")
                        .value("Something went wrong. Please try again later."));
    }

    @Test
    void contactEndpointShouldRejectWhitespaceOnlyName() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String requestBody = """
                {
                    "name": "   ",
                    "email": "utkarsh@example.com",
                    "subject": "Feedback",
                    "message": "Hello!"
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.name").exists());
    }

    @Test
    void contactEndpointShouldAcceptNameAtMaxLength() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String maxName = "A".repeat(100);

        String requestBody = """
                {
                    "name": "%s",
                    "email": "utkarsh@example.com",
                    "subject": "Feedback",
                    "message": "Hello!"
                }
                """.formatted(maxName);

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("success"));
    }

    @Test
    void contactEndpointShouldAcceptSubjectAtMaxLength() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String maxSubject = "A".repeat(150);

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "email": "utkarsh@example.com",
                    "subject": "%s",
                    "message": "Hello!"
                }
                """.formatted(maxSubject);

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("success"));
    }

    @Test
    void contactEndpointShouldAcceptMessageAtMaxLength() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String maxMessage = "A".repeat(2000);

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "email": "utkarsh@example.com",
                    "subject": "Feedback",
                    "message": "%s"
                }
                """.formatted(maxMessage);

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("success"));
    }

    @Test
    void contactEndpointShouldRejectMissingEmailField() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "subject": "Feedback",
                    "message": "Hello!"
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.email").exists());
    }

    @Test
    void contactEndpointShouldRejectMalformedJson() throws Exception {

        MockMvc mockMvc = createMockMvc();

        String requestBody = """
                {
                    "name": "Utkarsh",
                    "email": "utkarsh@example.com",
                    "subject": "Feedback",
                    "message":
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest());
    }

}
