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
class StudioControllerTest {
    @Autowired MockMvc mvc;

    @Test
    void addsExactFractions() throws Exception {
        mvc.perform(post("/api/studio/add").contentType("application/json").content("""
            {"matrix":[[{"numerator":"1","denominator":"3"}]],
             "second":[[{"numerator":"1","denominator":"6"}]]}
            """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.sections[0].value[0][0].numerator").value("1"))
            .andExpect(jsonPath("$.sections[0].value[0][0].denominator").value("2"));
    }

    @Test
    void rejectsSingularInverse() throws Exception {
        mvc.perform(post("/api/studio/inverse").contentType("application/json").content("""
            {"matrix":[[{"numerator":"0","denominator":"1"}]]}
            """))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void rejectsUnknownOperation() throws Exception {
        mvc.perform(post("/api/studio/unknown").contentType("application/json").content("""
            {"matrix":[[{"numerator":"1","denominator":"1"}]]}
            """))
            .andExpect(status().isBadRequest());
    }
}
