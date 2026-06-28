package com.springverse.coderunner.websocket;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.BufferedReader;
import java.io.InputStreamReader;

@Component
public class TerminalWebSocketHandler
        extends TextWebSocketHandler {

    @Override
    protected void handleTextMessage(
            WebSocketSession session,
            TextMessage message
    ) throws Exception {

        String command =
                message.getPayload();

        new Thread(() -> {

            try {

                ProcessBuilder processBuilder =
                        buildProcess(command);

                if (processBuilder == null) {

                    sendMessage(
                            session,
                            "❌ Unknown command: "
                                    + command
                    );

                    return;
                }

                processBuilder.redirectErrorStream(
                        true
                );

                Process process =
                        processBuilder.start();

                BufferedReader reader =
                        new BufferedReader(
                                new InputStreamReader(
                                        process.getInputStream()
                                )
                        );

                String line;

                while ((line =
                        reader.readLine()) != null) {

                    sendMessage(
                            session,
                            line
                    );
                }

                int exitCode =
                        process.waitFor();

                sendMessage(
                        session,
                        "\n✅ Process finished with exit code: "
                                + exitCode
                );

            } catch (Exception e) {

                try {

                    sendMessage(
                            session,
                            "❌ Error: "
                                    + e.getMessage()
                    );

                } catch (Exception ignored) {
                }
            }

        }).start();
    }

    private ProcessBuilder buildProcess(
            String command
    ) {

        return switch (command.toLowerCase()) {

            case "run" -> {

                ProcessBuilder pb =
                        new ProcessBuilder(
                                "mvn",
                                "spring-boot:run"
                        );

                pb.directory(
                        new java.io.File(
                                "/home/ignite/Documents/joel/springverse"
                        )
                );

                yield pb;
                }
            case "build" ->
                    new ProcessBuilder(
                            "mvn",
                            "clean",
                            "install"
                    );

            case "test" ->
                    new ProcessBuilder(
                            "mvn",
                            "test"
                    );

            default -> null;
        };
    }

    private void sendMessage(
            WebSocketSession session,
            String message
    ) throws Exception {

        synchronized (session) {

            if (session.isOpen()) {

                session.sendMessage(
                        new TextMessage(message)
                );
            }
        }
    }
}