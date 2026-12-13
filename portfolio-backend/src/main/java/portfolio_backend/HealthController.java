
package portfolio_backend;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class HealthController {

    @GetMapping("/health")
    public ResponseEntity<ApiResponse> healthCheck() {

        ApiResponse response = new ApiResponse(
                "success",
                "Backend is running successfully!"
        );

        return ResponseEntity.ok(response);
    }
}
