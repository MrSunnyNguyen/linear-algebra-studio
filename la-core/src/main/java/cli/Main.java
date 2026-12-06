package cli;

import algorithm.*;
import core.Matrix;
import core.Vector;
import eigens.*;
import numeric.Rational;
import spaces.*;
import AbstractVectorSpace.*;
import java.io.PrintStream;
import java.util.*;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        run(new Scanner(System.in), System.out);
    }

    public static void run(Scanner input, PrintStream out) {
        out.println("Linear Algebra Learning Toolkit — exact rational arithmetic");
        out.println("Enter help for commands. Enter quit to exit.");

        while (true) {
            out.print("la> ");

            if (!input.hasNextLine()) {
                return;
            }
            String cmd = input.nextLine().trim().toLowerCase(Locale.ROOT);
            boolean retry;
            do {
                retry = false;

                try {
                    LearningSteps.example(cmd, out);
                    switch (cmd) {
                        case "quit", "exit" -> {
                            return;
                        }

                        case "help" -> {
                            out.println("add, subtract, multiply, scale, transpose, vector, "
                                    + "rref, inverse, determinant, cr, solve, least-squares, "
                                    + "spaces, basis, span, transform, eigen, polynomial, matrix-space, quit");
                        }

                        case "add", "subtract" -> {
                            Matrix a = matrix(input, out, "A");
                            Matrix b = matrix(input, out, "B", a.getRows(), a.getCols(), false);
                            LearningSteps.elementwise(a, b, cmd.equals("subtract"), out);
                        }

                        case "multiply" -> {
                            Matrix a = matrix(input, out, "A");
                            Matrix b = matrix(input, out, "B", a.getCols(), 0, false);
                            Matrix result = MatrixMultiplication.multiplyWithSteps(a, b, out);

                            LearningSteps.result("Product", result, out);
                        }

                        case "scale" -> {
                            Matrix a = matrix(input, out, "A");
                            Rational factor = scalar(input, out, "Scalar: ");

                            LearningSteps.scale(a, factor, out);
                        }

                        case "transpose" -> {
                            Matrix a = matrix(input, out, "A");
                            LearningSteps.transpose(a, out);
                        }

                        case "vector" -> {
                            Vector a = vector(input, out, "u");
                            Vector b = vector(input, out, "v", a.dimension());
                            Rational factor = scalar(input, out, "Scalar: ");

                            LearningSteps.vectors(a, b, factor, out);
                        }

                        case "rref" -> {
                            Matrix a = matrix(input, out, "A");
                            Matrix result = RREF.rref(a, out);

                            LearningSteps.result("RREF", result, out);
                        }

                        case "inverse" -> {
                            Matrix a = matrix(input, out, "A", 0, 0, true);
                            Matrix result = InverseMatrix.inverse(a, out);

                            LearningSteps.result("Inverse", result, out);
                        }

                        case "determinant" -> {
                            Matrix a = matrix(input, out, "A", 0, 0, true);
                            Determinants.determinant(a, out);
                        }

                        case "cr" -> {
                            Matrix a = matrix(input, out, "A");
                            CRFactorization.CRResult result = CRFactorization.crFactorization(a, out);

                            LearningSteps.result("C", result.C(), out);
                            LearningSteps.result("R", result.R(), out);
                        }

                        case "solve" -> {
                            Matrix a = matrix(input, out, "A");
                            Vector b = vector(input, out, "b", a.getRows());
                            LinearSystem.Result result = LinearSystem.solve(a, b, out);

                            out.println("Status: " + result.status());
                            result.particular().ifPresent(x -> out.println("Particular solution: " + x));
                            out.println("Homogeneous basis: " + result.homogeneousBasis());
                            LearningSteps.result("Reduced augmented matrix", result.reduced(), out);
                        }

                        case "least-squares" -> {
                            Matrix a = matrix(input, out, "A");
                            Vector b = vector(input, out, "b", a.getRows());

                            LearningSteps.leastSquares(a, b, out);
                        }

                        case "spaces" -> {
                            Matrix a = matrix(input, out, "A");
                            LearningSteps.spaces(a, out);
                            out.println("Pivot columns (0-based): " + ColumnSpace.pivotColumns(a));
                            out.println("Column space basis: " + ColumnSpace.basis(a));
                            out.println("Row space basis: " + RowSpace.basis(a));
                            out.println("Null space basis: " + NullSpace.basis(a));
                            out.println("Left null space basis: " + LeftNullSpace.basis(a));
                            out.println(RankNullity.compute(a));
                            out.println("Row space dimension: " + Dimension.rowSpace(a));
                            out.println("Left null space dimension: " + Dimension.leftNullSpace(a));
                        }

                        case "basis" -> {
                            List<Vector> g = generators(input, out);
                            LearningSteps.basis(g, out);
                            out.println("Independent: " + Basis.isIndependent(g));
                            out.println("Basis of span: " + Basis.fromGenerators(g));
                            out.println("Dimension: " + Dimension.ofSpan(g));
                        }

                        case "span" -> {
                            List<Vector> g = generators(input, out);
                            LearningSteps.span(g, vector(input, out, "target", g.isEmpty() ? 0 : g.get(0).dimension()),
                                out);
                        }

                        case "transform" -> {
                            var t = new LinearTransformation(matrix(input, out, "A"));
                            LearningSteps.transform(t, vector(input, out, "v", t.domainDimension()), out);
                            out.println("Kernel: " + t.kernelBasis() + "; Image: " + t.imageBasis());
                            out.println("Injective: " + t.isInjective() + "; Surjective: " + t.isSurjective());
                        }

                        case "eigen" -> {
                            Matrix a = matrix(input, out, "A (2x2 rational eigenvalues)", 2, 2, true);
                            List<Rational> values = Eigenvalues.compute(a, out);
                            out.println("Eigenvalues: " + values);

                            for (Rational v : new LinkedHashSet<>(values)) {
                                out.println("Eigenspace " + v + ": " + Eigenvectors.eigenspaceBasis(a, v, out));
                            }
                        }

                        case "polynomial" -> {
                            int degree = integer(input, out, "Maximum degree: ", 0, 30);
                            PolynomialSpace s = new PolynomialSpace(degree);
                            Polynomial p = s.fromCoordinates(vector(input, out, "p (constant first; exactly " +
                                s.dimension() + " coefficients)", s.dimension()));
                            Polynomial q = s.fromCoordinates(vector(input, out, "q (constant first)", s.dimension()));
                            LearningSteps.basis(List.of(s.coordinates(p), s.coordinates(q)), out);
                            out.println("Add matching coefficients: " + s.coordinates(p) + " + " + s.coordinates(q));
                            out.println("p+q = " + s.add(p, q));
                            out.println("p coordinates: " + s.coordinates(p));
                            out.println("Standard basis: " + s.standardBasis());
                            out.println("Basis of span(p,q): " + AbstractBasis.fromGenerators(s, List.of(p, q)));
                            Rational x = scalar(input, out, "Evaluate p at x = ");
                            out.println("Evaluate using coefficients (constant first): " + s.coordinates(p));
                            Rational total = Rational.of(0);
                            Rational power = Rational.of(1);
                            Vector coefficients = s.coordinates(p);

                            for (int i = 0; i < coefficients.dimension(); i++) {
                                Rational term = coefficients.get(i).multiply(power);
                                total = total.add(term);
                                out.println("Term " + i + ": " + coefficients.get(i) + " * " + power + " = " +
                                    term + "; running sum = " + total);
                                power = power.multiply(x);
                            }
                            out.println("p(x) = " + p.evaluate(x));
                        }

                        case "matrix-space" -> {
                            Matrix a = matrix(input, out, "A");
                            Matrix b = matrix(input, out, "B", a.getRows(), a.getCols(), false);
                            MatrixSpace s = new MatrixSpace(a.getRows(), a.getCols());
                            out.println("Space dimension: " + s.dimension());
                            out.println("Coordinates: " + s.coordinates(a));
                            LearningSteps.elementwise(a, b, false, out);
                            LearningSteps.basis(List.of(s.coordinates(a), s.coordinates(b)), out);

                            for (Matrix item : AbstractBasis.fromGenerators(s, List.of(a, b))) {
                                LearningSteps.result("Basis matrix", item, out);
                            }
                        }

                        case "" -> {}

                        default -> {
                            out.println("Unknown command. Enter help.");
                        }
                    }
                } catch (NoSuchElementException e) {
                    return;
                } catch (IllegalArgumentException | ArithmeticException | UnsupportedOperationException e) {
                    out.println("Error: " + e.getMessage());

                    try {
                        String choice = choice(input, out, "[retry] Restart " + cmd +
                            " with new data; [menu] Choose another command; [quit] Exit: ", false);
                        if (choice.equals("quit")) {
                            return;
                        }
                        retry = choice.equals("retry");
                    } catch (NoSuchElementException end) {
                        return;
                    }
                }
            } while (retry);
        }
    }

    // Input errors are handled at the prompt that caused them.
    private static String line(Scanner in, PrintStream out, String prompt) {
        out.print(prompt);
        out.flush();
        String value = in.nextLine().trim();

        if (value.equalsIgnoreCase("quit") || value.equalsIgnoreCase("exit")) {
            throw new NoSuchElementException("User requested exit");
        }

        return value;
    }

    private static String choice(Scanner in, PrintStream out, String prompt, boolean local) {
        while (true) {
            String answer = line(in, out, prompt).toLowerCase(Locale.ROOT);

            if (answer.equals("retry") || (!local && answer.equals("menu"))) {
                return answer;
            }
            out.println("Please enter " + (local ? "retry or quit." : "retry, menu or quit."));
        }
    }

    private static void invalid(Scanner in, PrintStream out, String message) {
        out.println("Error: " + message);
        choice(in, out, "[retry] Re-enter this field (previous input is kept); [quit] Exit: ", true);
    }

    private static int integer(Scanner in, PrintStream out, String prompt, int min, int max) {
        while (true) {
            String value = line(in, out, prompt);

            try {
                int n = Integer.parseInt(value);

                if (n < min || n > max) {
                    throw new IllegalArgumentException("Enter an integer from " + min + " to " + max + ".");
                }

                return n;
            } catch (IllegalArgumentException e) {
                invalid(in, out, "Expected an integer from " + min + " to " + max + ".");
            }
        }
    }

    private static Rational scalar(Scanner in, PrintStream out, String prompt) {
        while (true) {
            String value = line(in, out, prompt);

            try {
                return Rational.parse(value);
            } catch (IllegalArgumentException | ArithmeticException e) {
                invalid(in, out, "Invalid number '" + value + "': " + e.getMessage());
            }
        }
    }

    private static Rational[] entries(Scanner in, PrintStream out, String prompt, int expected, int max) {
        String[] tokens;

        while (true) {
            String value = line(in, out, prompt);
            tokens = value.isEmpty() ? new String[0] : value.split("\\s+");

            if (tokens.length > 0 && tokens.length <= max && (expected == 0 || tokens.length == expected)) {
                break;
            }
            invalid(in, out, expected == 0 ? "Enter 1.." + max + " numbers." : "Expected " + expected +
                " numbers, got " + tokens.length + ".");
        }
        Rational[] result = new Rational[tokens.length];

        for (int i = 0; i < tokens.length; i++) {
            try {
                result[i] = Rational.parse(tokens[i]);
            } catch (IllegalArgumentException | ArithmeticException e) {
                invalid(in, out, prompt.trim() + " entry " + (i + 1) + " ('" + tokens[i] + "'): " + e.getMessage());
                result[i] = scalar(in, out, "Replacement for " + prompt.trim() + " entry " + (i + 1) + ": ");
            }
        }

        return result;
    }

    private static Vector vector(Scanner in, PrintStream out, String name) {
        return vector(in, out, name, 0);
    }

    private static Vector vector(Scanner in, PrintStream out, String name, int expected) {
        return new Vector(entries(in, out, name + " (space-separated numbers): ", expected, 50));
    }

    private static Matrix matrix(Scanner in, PrintStream out, String name) {
        return matrix(in, out, name, 0, 0, false);
    }

    private static Matrix matrix(Scanner in, PrintStream out, String name, int requiredRows, int requiredCols,
        boolean square) {
        int rows, cols;

        while (true) {
            String[] shape = line(in, out, name + " rows cols: ").split("\\s+");

            if (shape.length != 2) {
                invalid(in, out, "Enter two integers: rows cols.");
                continue;
            }
            rows = dimension(in, out, name + " rows: ", shape[0], requiredRows);
            int expectedCols = square ? rows : requiredCols;
            cols = dimension(in, out, name + " cols: ", shape[1], expectedCols);
            break;
        }
        Rational[][] data = new Rational[rows][];

        for (int i = 0; i < rows; i++) {
            data[i] = entries(in, out, "Row " + (i + 1) + ": ", cols, 20);
        }

        return new Matrix(data);
    }

    private static int dimension(Scanner in, PrintStream out, String prompt, String value, int required) {
        int min = required == 0 ? 1 : required;
        int max = required == 0 ? 20 : required;

        try {
            int n = Integer.parseInt(value);

            if (n >= min && n <= max) {
                return n;
            }
        } catch (NumberFormatException ignored) {
            // Report the invalid dimension below, then ask for a replacement.
        }

        invalid(in, out, prompt.trim() + " expected " + (min == max ? min : min + ".." + max) + ", got '" +
            value + "'.");
        return integer(in, out, prompt, min, max);
    }

    private static List<Vector> generators(Scanner in, PrintStream out) {
        int count = integer(in, out, "Number of generators: ", 0, 20);
        List<Vector> g = new ArrayList<>();

        for (int i = 0; i < count; i++) {
            g.add(vector(in, out, "v" + (i + 1), g.isEmpty() ? 0 : g.get(0).dimension()));
        }

        return g;
    }
}
