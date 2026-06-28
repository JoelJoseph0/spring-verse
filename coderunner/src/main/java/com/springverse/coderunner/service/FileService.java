package com.springverse.coderunner.service;

import com.springverse.coderunner.dto.FileNode;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.file.*;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FileService {

    /**
     * Change this to the project
     * you want to edit.
     */
    private static final String PROJECT_PATH =
        "/home/ignite/Documents/joel/springverse";

    /**
     * Get complete project tree.
     */
    public FileNode getProjectTree()
            throws IOException {

        Path root =
                Paths.get(PROJECT_PATH);

        return buildTree(root);
    }

    /**
     * Recursive tree builder.
     */
    private FileNode buildTree(
            Path path
    ) throws IOException {

        FileNode node =
                new FileNode(
                        path.getFileName()
                                .toString(),
                        path.toString(),
                        Files.isDirectory(path)
                );

        if (Files.isDirectory(path)) {

            try (var stream =
                         Files.list(path)) {

                List<FileNode> children =
                        stream
                                .sorted(
                                        Comparator.comparing(
                                                Path::toString
                                        )
                                )
                                .map(child -> {

                                    try {

                                        return buildTree(
                                                child
                                        );

                                    } catch (
                                            IOException e
                                    ) {

                                        throw new RuntimeException(
                                                e
                                        );
                                    }
                                })
                                .collect(
                                        Collectors.toList()
                                );

                node.setChildren(
                        children
                );
            }
        }

        return node;
    }

    /**
     * Get all files.
     */
    public List<String> getFiles()
            throws IOException {

        return Files.walk(
                        Paths.get(
                                PROJECT_PATH
                        )
                )
                .filter(
                        Files::isRegularFile
                )
                .map(
                        Path::toString
                )
                .collect(
                        Collectors.toList()
                );
    }

    /**
     * Read file content.
     */
    public String readFile(
            String path
    ) throws IOException {

        validatePath(path);

        return Files.readString(
                Paths.get(path)
        );
    }

    /**
     * Save file.
     */
    public void saveFile(
            String path,
            String content
    ) throws IOException {

        validatePath(path);

        Files.writeString(
                Paths.get(path),
                content,
                StandardOpenOption.CREATE,
                StandardOpenOption.TRUNCATE_EXISTING
        );
    }

    /**
     * Create new file.
     */
    public void createFile(
            String path
    ) throws IOException {

        validatePath(path);

        Path file =
                Paths.get(path);

        if (!Files.exists(file)) {

            Files.createFile(file);
        }
    }

    /**
     * Create folder.
     */
    public void createFolder(
            String path
    ) throws IOException {

        validatePath(path);

        Files.createDirectories(
                Paths.get(path)
        );
    }

    /**
     * Rename file/folder.
     */
    public void rename(
            String oldPath,
            String newPath
    ) throws IOException {

        validatePath(oldPath);
        validatePath(newPath);

        Files.move(
                Paths.get(oldPath),
                Paths.get(newPath),
                StandardCopyOption.REPLACE_EXISTING
        );
    }

    /**
     * Delete file/folder.
     */
    public void delete(
            String path
    ) throws IOException {

        validatePath(path);

        Path target =
                Paths.get(path);

        if (!Files.exists(target)) {

            return;
        }

        if (Files.isDirectory(target)) {

            Files.walk(target)
                    .sorted(
                            Comparator.reverseOrder()
                    )
                    .forEach(file -> {

                        try {

                            Files.deleteIfExists(
                                    file
                            );

                        } catch (
                                IOException e
                        ) {

                            throw new RuntimeException(
                                    e
                            );
                        }
                    });

        } else {

            Files.deleteIfExists(
                    target
            );
        }
    }

    /**
     * Security check.
     * Prevent access outside workspace.
     */
    private void validatePath(
            String path
    ) {

        Path workspace =
                Paths.get(PROJECT_PATH)
                        .toAbsolutePath()
                        .normalize();

        Path requested =
                Paths.get(path)
                        .toAbsolutePath()
                        .normalize();

        if (!requested.startsWith(workspace)) {

            throw new RuntimeException(
                    "Access denied."
            );
        }
    }
}