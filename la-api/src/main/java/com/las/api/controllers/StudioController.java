package com.las.api.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.las.api.services.ReductionService;
import com.las.api.services.StudioService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/studio")
public class StudioController {
    private final StudioService service = new StudioService();
    private final ObjectMapper mapper;

    public StudioController(ObjectMapper mapper) {
        this.mapper = mapper;
    }

    @PostMapping(value = "/{operation}", consumes = "application/json", produces = "application/json")
    public StudioService.Answer calculate(@PathVariable("operation") String operation,
                                         HttpServletRequest request) throws IOException {
        byte[] body = request.getInputStream().readNBytes(ReductionService.MAX_BODY + 1);
        if (body.length > ReductionService.MAX_BODY) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "Request too large.");
        }
        return service.calculate(operation, mapper.readValue(body, Map.class));
    }
}
