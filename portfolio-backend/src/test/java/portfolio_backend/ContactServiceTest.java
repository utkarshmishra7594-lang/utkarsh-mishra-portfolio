
package portfolio_backend;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

class ContactServiceTest {

    @Test
    void processContactShouldSaveCorrectContactDetails() {

        ContactRepository repository = mock(ContactRepository.class);

        ContactService service = new ContactService(repository);

        ContactRequest request = new ContactRequest(
                "Utkarsh",
                "utkarsh@example.com",
                "Portfolio Feedback",
                "I would like to connect with you."
        );

        assertDoesNotThrow(() -> service.processContact(request));

        ArgumentCaptor<Contact> captor =
                ArgumentCaptor.forClass(Contact.class);

        verify(repository).save(captor.capture());

        Contact savedContact = captor.getValue();

        assertNotNull(savedContact);
        assertEquals("Utkarsh", savedContact.getName());
        assertEquals("utkarsh@example.com", savedContact.getEmail());
        assertEquals("Portfolio Feedback", savedContact.getSubject());
        assertEquals(
                "I would like to connect with you.",
                savedContact.getMessage()
        );
        assertNotNull(savedContact.getCreatedAt());
    }
}
