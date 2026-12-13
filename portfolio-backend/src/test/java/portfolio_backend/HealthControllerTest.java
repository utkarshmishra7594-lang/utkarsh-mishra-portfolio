
package portfolio_backend;

import org.junit.jupiter.api.Test;
import org.springframework.http.ResponseEntity;

import static org.junit.jupiter.api.Assertions.assertEquals;

class HealthControllerTest {

    @Test
    void healthCheckShouldReturnSuccessResponse() {

        HealthController controller = new HealthController();

        ResponseEntity<ApiResponse> response =
                controller.healthCheck();

        assertEquals(200, response.getStatusCode().value());
        assertEquals("success", response.getBody().getStatus());
        assertEquals(
                "Backend is running successfully!",
                response.getBody().getMessage()
        );
    }
}
