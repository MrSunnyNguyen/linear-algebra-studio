package verification;

public final class AllChecks {
    public static void main(String[] args) {
        CoreChecks.rational();
        CoreChecks.vector();
        CoreChecks.matrix();
        AlgorithmChecks.elimination();
        AlgorithmChecks.systems();
        AlgorithmChecks.transformationAndEigen();
        SpaceChecks.subspaces();
        SpaceChecks.randomized();
        AbstractChecks.spaces();
        AbstractChecks.maps();
        CliChecks.run();
        System.out.println("PASS: " + Checks.count +
            " assertions across 11 test groups (including 150 seeded random matrices).");
    }
}
