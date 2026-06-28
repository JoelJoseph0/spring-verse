package com.springverse.coderunner.service;

import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;

@Service
public class TerminalService {

    public String runProject()
            throws Exception {

        Process process =
                new ProcessBuilder(
                        "mvn",
                        "spring-boot:run"
                ).start();

        BufferedReader reader =
                new BufferedReader(
                        new InputStreamReader(
                                process.getInputStream()
                        )
                );

        StringBuilder output =
                new StringBuilder();

        String line;

        while ((line =
                        reader.readLine())
                != null) {

            output.append(line)
                    .append("\n");
        }

        return output.toString();
    }
}