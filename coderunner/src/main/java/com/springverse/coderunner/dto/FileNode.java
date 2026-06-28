package com.springverse.coderunner.dto;

import java.util.ArrayList;
import java.util.List;

public class FileNode {

    private String name;
    private String path;
    private boolean directory;

    private List<FileNode> children =
            new ArrayList<>();

    public FileNode() {
    }

    public FileNode(
            String name,
            String path,
            boolean directory
    ) {
        this.name = name;
        this.path = path;
        this.directory = directory;
    }

    public String getName() {
        return name;
    }

    public String getPath() {
        return path;
    }

    public boolean isDirectory() {
        return directory;
    }

    public List<FileNode> getChildren() {
        return children;
    }

    public void setChildren(
            List<FileNode> children
    ) {
        this.children = children;
    }
}