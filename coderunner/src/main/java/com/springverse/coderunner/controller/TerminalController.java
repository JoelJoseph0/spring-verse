package com.springverse.coderunner.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springverse.coderunner.service.TerminalService;

@RestController
@RequestMapping("/api/terminal")
public class TerminalController {

    private final TerminalService terminalService;

    public TerminalController(
            TerminalService terminalService
    ) {
        this.terminalService = terminalService;
    }

    @PostMapping("/run")
    public String run()
            throws Exception {

        return terminalService.runProject();
    }
}
