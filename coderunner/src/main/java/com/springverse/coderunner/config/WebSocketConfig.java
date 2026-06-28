package com.springverse.coderunner.config;

import com.springverse.coderunner.websocket.TerminalWebSocketHandler;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.*;

@Configuration
@EnableWebSocket
public class WebSocketConfig
        implements WebSocketConfigurer {

    private final TerminalWebSocketHandler
            terminalHandler;

    public WebSocketConfig(
            TerminalWebSocketHandler terminalHandler
    ) {
        this.terminalHandler =
                terminalHandler;
    }

    @Override
    public void registerWebSocketHandlers(
            WebSocketHandlerRegistry registry
    ) {

        registry.addHandler(
                        terminalHandler,
                        "/ws/terminal"
                )
                .setAllowedOriginPatterns(
                        "*"
                );
    }
}   