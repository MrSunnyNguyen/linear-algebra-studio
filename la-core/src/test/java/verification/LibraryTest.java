package verification;

import org.junit.jupiter.api.Test;

/** JUnit adapter: runs the same checks as the dependency-free AllChecks runner. */
public class LibraryTest {
    @Test
    void rational() {
        CoreChecks.rational();
    }

    @Test
    void vector() {
        CoreChecks.vector();
    }

    @Test
    void matrix() {
        CoreChecks.matrix();
    }

    @Test
    void elimination() {
        AlgorithmChecks.elimination();
    }

    @Test
    void linearSystemsAndLeastSquares() {
        AlgorithmChecks.systems();
    }

    @Test
    void transformationAndEigen() {
        AlgorithmChecks.transformationAndEigen();
    }

    @Test
    void subspaces() {
        SpaceChecks.subspaces();
    }

    @Test
    void randomMatrices() {
        SpaceChecks.randomized();
    }

    @Test
    void abstractSpaces() {
        AbstractChecks.spaces();
    }

    @Test
    void abstractLinearMaps() {
        AbstractChecks.maps();
    }

    @Test
    void cli() {
        CliChecks.run();
    }
}
