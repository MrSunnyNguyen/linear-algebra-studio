package com.las.api;

import com.las.api.services.ReductionService;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class LinearAlgebraApplication {
    public static void main(String[] args) {
        SpringApplication.run(LinearAlgebraApplication.class, args);
    }

    @Bean
    ReductionService reductionService() {
        return new ReductionService();
    }
}
