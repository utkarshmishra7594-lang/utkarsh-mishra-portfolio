
package portfolio_backend;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import org.springframework.http.ResponseEntity;

class ContactControllerTest {

    @Test
    void submitContactShouldReturnSuccessResponse() {

        ContactService service = mock(ContactService.class);

        ContactController controller = new ContactController(service);

        ContactRequest request = new ContactRequest(
                "Utkarsh",
                "utkarsh@example.com",
                "Portfolio Feedback",
                "I would like to connect with you."
        );

        ResponseEntity<ApiResponse> response =
                controller.submitContact(request);

        assertEquals(200, response.getStatusCode().value());
        assertNotNull(response.getBody());

        assertEquals("success", response.getBody().getStatus());

        assertEquals(
                "Your message has been received successfully!",
                response.getBody().getMessage()
        );

        verify(service).processContact(request);
    }
}
