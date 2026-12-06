package com.las.preview;

import com.las.api.services.ReductionService;
import com.las.api.services.StudioService;
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.Map;

/** Loopback-only preview, not a production server. */
public final class PreviewServer {
    private static final ReductionService SERVICE = new ReductionService();
    private static final StudioService STUDIO = new StudioService();
    private static final Map<String, String> ASSETS = Map.of(
        "/", "text/html; charset=utf-8", "/index.html", "text/html; charset=utf-8",
        "/styles.css", "text/css; charset=utf-8", "/app.js", "text/javascript; charset=utf-8",
        "/react.js", "text/javascript; charset=utf-8", "/react-dom.js", "text/javascript; charset=utf-8");

    public static void main(String[] args) throws IOException {
        int port = args.length == 0 ? 8080 : Integer.parseInt(args[0]);
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", port), 16);
        server.createContext("/", PreviewServer::handle);
        server.start();
        System.out.println("Linear Algebra Studio v0.4: http://127.0.0.1:" + server.getAddress().getPort());
    }

    private static void handle(HttpExchange exchange) throws IOException {
        try (exchange) {
            String path = exchange.getRequestURI().getPath();
            if (path.equals("/api/matrices/rref") || path.equals("/api/matrices/ref") || path.matches("/api/studio/[a-z-]+")) {
                if (!exchange.getRequestMethod().equals("POST")) { error(exchange, 405, "Method not allowed."); return; }
                String contentType = exchange.getRequestHeaders().getFirst("Content-Type");
                if (contentType == null || !contentType.toLowerCase(java.util.Locale.ROOT).startsWith("application/json")) {
                    error(exchange, 415, "Expected JSON."); return;
                }
                byte[] body = exchange.getRequestBody().readNBytes(ReductionService.MAX_BODY + 1);
                if (body.length > ReductionService.MAX_BODY) { error(exchange, 413, "Request too large."); return; }
                try {
                    var data = Json.read(new String(body, StandardCharsets.UTF_8));
                    String operation = path.substring(path.lastIndexOf('/') + 1);
                    Object result = path.startsWith("/api/studio/") ? STUDIO.calculate(operation, data) : SERVICE.calculate(operation, data);
                    send(exchange, 200, "application/json; charset=utf-8", Json.write(result).getBytes(StandardCharsets.UTF_8));
                } catch (IllegalArgumentException | ArithmeticException | UnsupportedOperationException ex) { error(exchange, 400, ex.getMessage()); }
                return;
            }
            if (!exchange.getRequestMethod().equals("GET") || !ASSETS.containsKey(path)) {
                error(exchange, 404, "Not found."); return;
            }
            try (var resource = PreviewServer.class.getResourceAsStream("/web" + (path.equals("/") ? "/index.html" : path))) {
                if (resource == null) { error(exchange, 404, "Not found."); return; }
                send(exchange, 200, ASSETS.get(path), resource.readAllBytes());
            }
        }
    }

    private static void error(HttpExchange ex, int status, String message) throws IOException {
        send(ex, status, "application/json; charset=utf-8", Json.write(Map.of("success", false,
            "message", message == null ? "Invalid request." : message)).getBytes(StandardCharsets.UTF_8));
    }

    private static void send(HttpExchange ex, int status, String type, byte[] data) throws IOException {
        ex.getResponseHeaders().set("Content-Type", type);
        ex.getResponseHeaders().set("X-Content-Type-Options", "nosniff");
        ex.getResponseHeaders().set("Cache-Control", "no-store");
        ex.sendResponseHeaders(status, data.length);
        ex.getResponseBody().write(data);
    }
}
