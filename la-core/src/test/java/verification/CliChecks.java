package verification;

import cli.Main;
import java.io.*;
import java.util.*;
import static verification.Checks.*;

final class CliChecks {
    private static String runInput(String input) {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        Main.run(new Scanner(input), new PrintStream(bytes));

        return bytes.toString().replace("\r\n", "\n");
    }

    static void run() {
        String out = runInput("help\nsolve\n2 2\n1 0\n0 1\n3 4\ninvalid\ntranspose\n0 2\nretry\n1\n5 6\npolynomial\n2\n1 2 3\n0 1 0\n2\nquit\n");
        yes(out.contains("Status: UNIQUE"));
        yes(out.contains("Particular solution: [3, 4]"));
        yes(out.contains("Unknown command"));
        yes(out.contains("Error:"));
        yes(out.contains("p(x) = 17"));
        out = runInput("add\n2 2\n1 2\n3 4\n3 2\nretry\n2\n2 0\n1 2\nquit\n");
        yes(out.contains("A rows cols: 2 2\nRow 1: 1 2\nRow 2: 3 4\nB rows cols: 2 2"));
        yes(out.contains("Result = [[3, 2], [4, 6]]"));
        yes(out.contains("B rows: "));
        out = runInput("rref\n3 3\n1 2 3\n2 4\nretry\n2 bad 6\nretry\n4\n0 0 1\nquit\n");
        yes(out.contains("Expected 3 numbers, got 2"));
        yes(out.contains("Replacement for Row 2: entry 2"));
        yes(out.contains("RREF = [[1, 2, 0], [0, 0, 1], [0, 0, 0]]"));
        out = runInput("scale\n1 2\n1 2\n1/0\nretry\n1/2\nquit\n");
        yes(out.contains("Result = [[1/2, 1]]"));
        out = runInput("solve\n2 2\n1 0\n0 1\n3\nretry\n3 4\nquit\n");
        yes(out.contains("Particular solution: [3, 4]"));
        out = runInput("inverse\n2 3\nretry\n2\n1 2\n2 4\nretry\n2 2\n1 0\n0 1\nquit\n");
        yes(out.contains("Matrix is singular"));
        yes(out.contains("Restart inverse"));
        yes(out.contains("Inverse = [[1, 0], [0, 1]]"));
        out = runInput("basis\n2\n1 0\n0\nretry\n0 1\nquit\n");
        yes(out.contains("Independent: true"));
        out = runInput("polynomial\n-1\nretry\n2\n1 2 3\n0 1\nretry\n0 1 0\nno\nretry\n2\nquit\n");
        yes(out.contains("p(x) = 17"));
        out = runInput("rref\n2 2\n1\nquit\nadd\n");
        yes(!out.contains("Example input for add"));
        out = runInput("cr\n1 1\n0\nmenu\nhelp\nquit\n");
        yes(out.contains("Restart cr"));
        yes(out.contains("add, subtract, multiply"));
        runInput("rref\n");
        runInput("rref\n0 2\n");
        runInput("rref\n2 2\n1\nretry\n");
    }
}
