package verification;

import java.util.Objects;

final class Checks {
    private Checks() {}

    static int count;

    static void eq(Object expected, Object actual) {
        count++;

        if (!Objects.equals(expected, actual)) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
    }

    static void yes(boolean condition) {
        eq(true, condition);
    }

    static void throwsType(Class< ? extends Throwable> expected, Runnable action) {
        count++;

        try {
            action.run();
        } catch (Throwable t) {
            if (expected.isInstance(t)) {
                return;
            }
            throw new AssertionError("Expected " + expected + ", got " + t, t);
        }
        throw new AssertionError("Expected exception " + expected);
    }
}
