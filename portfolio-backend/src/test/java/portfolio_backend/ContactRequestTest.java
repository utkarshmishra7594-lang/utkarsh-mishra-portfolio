
package portfolio_backend;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

class ContactRequestTest {

    @Test
    void shouldRejectEmptyContactFields() {

        try (ValidatorFactory factory =
                     Validation.buildDefaultValidatorFactory()) {

            Validator validator = factory.getValidator();

            ContactRequest request = new ContactRequest(
                    "",
                    "",
                    "",
                    ""
            );

            var violations = validator.validate(request);

            assertFalse(violations.isEmpty());

            assertTrue(violations.stream()
                    .anyMatch(v -> v.getPropertyPath().toString()
                            .equals("name")));

            assertTrue(violations.stream()
                    .anyMatch(v -> v.getPropertyPath().toString()
                            .equals("email")));

            assertTrue(violations.stream()
                    .anyMatch(v -> v.getPropertyPath().toString()
                            .equals("subject")));

            assertTrue(violations.stream()
                    .anyMatch(v -> v.getPropertyPath().toString()
                            .equals("message")));
        }
    }

    @Test
    void shouldRejectInvalidEmail() {

        try (ValidatorFactory factory =
                     Validation.buildDefaultValidatorFactory()) {

            Validator validator = factory.getValidator();

            ContactRequest request = new ContactRequest(
                    "Utkarsh",
                    "invalid-email",
                    "Feedback",
                    "Hello!"
            );

            var violations = validator.validate(request);

            assertTrue(violations.stream()
                    .anyMatch(v -> v.getPropertyPath().toString()
                            .equals("email")));
        }
    }
}
