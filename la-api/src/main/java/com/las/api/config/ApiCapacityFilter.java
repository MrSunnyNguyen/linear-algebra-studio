package com.las.api.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import java.util.concurrent.Semaphore;

/** Bound simultaneous calculations, independently of the HTTP thread pool. */
@Component
public final class ApiCapacityFilter extends OncePerRequestFilter {
    private final Semaphore calculations = new Semaphore(4);

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !request.getRequestURI().startsWith("/api/");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        if (!calculations.tryAcquire()) {
            response.setStatus(429);
            response.setContentType("application/json");
            response.setHeader("Retry-After", "2");
            response.getWriter().write("{\"success\":false,\"message\":\"Calculator busy. Try again shortly.\"}");
            return;
        }
        try {
            chain.doFilter(request, response);
        } finally {
            calculations.release();
        }
    }
}
