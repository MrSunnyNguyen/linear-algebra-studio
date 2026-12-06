package com.las.preview;

import java.lang.reflect.Array;
import java.util.*;

/** Local preview codec: accepts objects, arrays and strings, the only types in our request schema. */
final class Json {
    private final String input;
    private int pos;

    private Json(String input) { this.input = input; }

    static Map<?, ?> read(String text) {
        Json reader = new Json(text);
        Object result = reader.value(0);
        reader.space();
        if (reader.pos != text.length() || !(result instanceof Map<?, ?> map)) throw invalid();
        return map;
    }

    private Object value(int depth) {
        if (depth > 10) throw invalid();
        space();
        if (pos == input.length()) throw invalid();
        if (input.charAt(pos) == '"') return string();
        if (take('{')) {
            Map<String, Object> map = new LinkedHashMap<>();
            if (take('}')) return map;
            do {
                space();
                String key = string();
                require(':');
                if (map.containsKey(key)) throw invalid();
                map.put(key, value(depth + 1));
            } while (take(','));
            require('}');
            return map;
        }
        if (take('[')) {
            List<Object> list = new ArrayList<>();
            if (take(']')) return list;
            do { list.add(value(depth + 1)); } while (take(','));
            require(']');
            return list;
        }
        throw invalid();
    }

    private String string() {
        require('"');
        StringBuilder result = new StringBuilder();
        while (pos < input.length()) {
            char ch = input.charAt(pos++);
            if (ch == '"') return result.toString();
            if (ch == '\\') {
                if (pos == input.length()) throw invalid();
                char escaped = input.charAt(pos++);
                if (escaped == '"' || escaped == '\\' || escaped == '/') result.append(escaped);
                else if (escaped == 'u' && pos + 4 <= input.length()) {
                    try { result.append((char) Integer.parseInt(input.substring(pos, pos + 4), 16)); }
                    catch (NumberFormatException ex) { throw invalid(); }
                    pos += 4;
                } else throw invalid();
            } else {
                if (ch < 32) throw invalid();
                result.append(ch);
            }
        }
        throw invalid();
    }

    private void space() {
        while (pos < input.length() && " \r\n\t".indexOf(input.charAt(pos)) >= 0) pos++;
    }

    private boolean take(char c) {
        space();
        if (pos < input.length() && input.charAt(pos) == c) { pos++; return true; }
        return false;
    }

    private void require(char c) { if (!take(c)) throw invalid(); }
    private static IllegalArgumentException invalid() { return new IllegalArgumentException("Malformed JSON request."); }

    static String write(Object value) {
        if (value == null) return "null";
        if (value instanceof Boolean || value instanceof Number) return value.toString();
        if (value instanceof String text) return quote(text);
        StringJoiner parts = new StringJoiner(",");
        if (value instanceof Map<?, ?> map) {
            map.forEach((k, v) -> parts.add(quote(k.toString()) + ":" + write(v)));
            return "{" + parts + "}";
        }
        if (value instanceof Iterable<?> list) {
            for (Object item : list) parts.add(write(item));
            return "[" + parts + "]";
        }
        if (value.getClass().isArray()) {
            for (int i = 0; i < Array.getLength(value); i++) parts.add(write(Array.get(value, i)));
            return "[" + parts + "]";
        }
        if (value.getClass().isRecord()) {
            try {
                for (var field : value.getClass().getRecordComponents()) {
                    parts.add(quote(field.getName()) + ":" + write(field.getAccessor().invoke(value)));
                }
                return "{" + parts + "}";
            } catch (ReflectiveOperationException exception) { throw new IllegalStateException(exception); }
        }
        throw new IllegalArgumentException("Cannot encode value.");
    }

    private static String quote(String text) {
        StringBuilder out = new StringBuilder("\"");
        for (char c : text.toCharArray()) {
            if (c == '"' || c == '\\') out.append('\\').append(c);
            else if (c < 32) out.append(String.format("\\u%04x", (int) c));
            else out.append(c);
        }
        return out.append('"').toString();
    }
}
