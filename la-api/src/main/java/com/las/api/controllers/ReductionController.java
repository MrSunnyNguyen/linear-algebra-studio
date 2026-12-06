package com.las.api.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.las.api.dto.ReductionResponse;
import com.las.api.services.ReductionService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/matrices")
public class ReductionController {
    private final ReductionService service;
    private final ObjectMapper mapper;

    public ReductionController(ReductionService service, ObjectMapper mapper) {
        this.service = service;
        this.mapper = mapper;
    }

    @PostMapping(value = "/{operation:rref|ref}", consumes = "application/json", produces = "application/json")
    public ReductionResponse calculate(@PathVariable("operation") String operation, HttpServletRequest request)
        throws IOException {
        byte[] body = request.getInputStream().readNBytes(ReductionService.MAX_BODY + 1);
        if (body.length > ReductionService.MAX_BODY) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "Request too large.");
        }
        Map<?, ?> data = mapper.readValue(body, Map.class);
        return service.calculate(operation, data);
    }
}
