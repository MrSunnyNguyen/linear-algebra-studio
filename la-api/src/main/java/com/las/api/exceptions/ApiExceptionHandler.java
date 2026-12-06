package com.las.api.exceptions;

import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;

@RestControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler({IllegalArgumentException.class, ArithmeticException.class, UnsupportedOperationException.class, JsonProcessingException.class})
    public ResponseEntity<Map<String, Object>> badInput(Exception exception) {
        return ResponseEntity.badRequest().body(Map.of("success", false, "error", "INVALID_INPUT",
            "message", exception instanceof JsonProcessingException ? "Malformed JSON." : exception.getMessage()));
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, Object>> status(ResponseStatusException exception) {
        return ResponseEntity.status(exception.getStatusCode()).body(Map.of("success", false,
            "error", "REQUEST_REJECTED", "message", "Request rejected."));
    }
}
