
package portfolio_backend;

import java.util.HashMap;
import java.util.Map;

public class ApiResponse {

    private String status;
    private String message;
    private Map<String, String> errors;

    public ApiResponse() {
    }

    public ApiResponse(String status, String message) {
        this.status = status;
        this.message = message;
        this.errors = new HashMap<>();
    }

    public ApiResponse(String status, String message,
                       Map<String, String> errors) {
        this.status = status;
        this.message = message;
        this.errors = errors;
    }

    public String getStatus() {
        return status;
    }

    public String getMessage() {
        return message;
    }

    public Map<String, String> getErrors() {
        return errors;
    }
}
