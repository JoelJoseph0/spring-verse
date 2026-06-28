package com.springverse.coderunner.controller;

import com.springverse.coderunner.dto.CreateFileRequest;
import com.springverse.coderunner.dto.FileNode;
import com.springverse.coderunner.dto.RenameRequest;
import com.springverse.coderunner.service.FileService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
public class FileController {

    private final FileService fileService;

    /**
     * VS Code Tree Explorer
     */
    @GetMapping("/tree")
    public FileNode getTree()
            throws IOException {

        return fileService.getProjectTree();
    }

    /**
     * Get all files
     */
    @GetMapping
    public List<String> getFiles()
            throws IOException {

        return fileService.getFiles();
    }

    /**
     * Read file content
     */
    @GetMapping("/content")
    public String getContent(
            @RequestParam String path
    ) throws IOException {

        return fileService.readFile(path);
    }

    /**
     * Save file content
     */
    @PostMapping("/save")
    public void saveFile(
            @RequestBody
            Map<String, String> request
    ) throws IOException {

        fileService.saveFile(
                request.get("path"),
                request.get("content")
        );
    }

    /**
     * Create new file
     */
    @PostMapping("/create-file")
    public void createFile(
            @RequestBody
            CreateFileRequest request
    ) throws IOException {

        fileService.createFile(
                request.getPath()
        );
    }

    /**
     * Create new folder
     */
    @PostMapping("/create-folder")
    public void createFolder(
            @RequestBody
            CreateFileRequest request
    ) throws IOException {

        fileService.createFolder(
                request.getPath()
        );
    }

    /**
     * Rename file/folder
     */
    @PostMapping("/rename")
    public void rename(
            @RequestBody
            RenameRequest request
    ) throws IOException {

        fileService.rename(
                request.getOldPath(),
                request.getNewPath()
        );
    }

    /**
     * Delete file/folder
     */
    @DeleteMapping
    public void delete(
            @RequestParam String path
    ) throws IOException {

        fileService.delete(path);
    }
}