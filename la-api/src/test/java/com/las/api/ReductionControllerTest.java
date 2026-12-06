package com.las.api;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ReductionControllerTest {
    @Autowired MockMvc mvc;

    @Test
    void exactReduction() throws Exception {
        mvc.perform(post("/api/matrices/rref").contentType("application/json")
            .content("{\"matrix\":[[{\"numerator\":\"2\",\"denominator\":\"3\"}]]}"))
            .andExpect(status().isOk()).andExpect(jsonPath("$.result[0][0].numerator").value("1"))
            .andExpect(jsonPath("$.steps[1].factor.numerator").value("3"));
    }

    @Test
    void rejectsZeroDenominator() throws Exception {
        mvc.perform(post("/api/matrices/rref").contentType("application/json")
            .content("{\"matrix\":[[{\"numerator\":\"1\",\"denominator\":\"0\"}]]}"))
            .andExpect(status().isBadRequest());
    }
}
