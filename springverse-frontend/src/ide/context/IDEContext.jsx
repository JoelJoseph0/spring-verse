import { createContext, useContext, useState, useCallback, useEffect } from "react";

const IDEContext = createContext();

export const useIDE = () => {
  const context = useContext(IDEContext);
  if (!context) {
    throw new Error("useIDE must be used within IDEProvider");
  }
  return context;
};

export function IDEProvider({ children }) {
  // File system state
  const [fileTree, setFileTree] = useState(null);
  const [loading, setLoading] = useState(false);

  // Editor state
  const [openFiles, setOpenFiles] = useState([]);
  const [activeFile, setActiveFile] = useState(null);
  const [fileContents, setFileContents] = useState({});
  const [unsavedChanges, setUnsavedChanges] = useState(new Set());

  // Terminal state
  const [terminalOutput, setTerminalOutput] = useState([]);
  const [terminalHistory, setTerminalHistory] = useState([]);
  const [terminalSocket, setTerminalSocket] = useState(null);

  // Panel state
  const [activePanel, setActivePanel] = useState("terminal"); // terminal, problems, output, debug
  const [activeSidebar, setActiveSidebar] = useState("explorer"); // explorer, search, git, debug, extensions
  
  // API Base URL
  const API_BASE = "http://localhost:8080/api";

  // Fetch file tree
  const fetchFileTree = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/files/tree`);
      const data = await response.json();
      setFileTree(data);
    } catch (error) {
      console.error("Failed to fetch file tree:", error);
      addTerminalOutput(`Error: Failed to load project files`, "error");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load file content
  const loadFile = useCallback(async (filePath) => {
    if (fileContents[filePath]) {
      setActiveFile(filePath);
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE}/files/content?path=${encodeURIComponent(filePath)}`
      );
      const content = await response.text();
      
      setFileContents(prev => ({
        ...prev,
        [filePath]: content
      }));

      if (!openFiles.includes(filePath)) {
        setOpenFiles(prev => [...prev, filePath]);
      }
      
      setActiveFile(filePath);
    } catch (error) {
      console.error("Failed to load file:", error);
      addTerminalOutput(`Error: Failed to load ${filePath}`, "error");
    }
  }, [fileContents, openFiles]);

  // Save file
  const saveFile = useCallback(async (filePath, content) => {
    try {
      await fetch(`${API_BASE}/files/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: filePath, content })
      });

      setUnsavedChanges(prev => {
        const newSet = new Set(prev);
        newSet.delete(filePath);
        return newSet;
      });

      addTerminalOutput(`Saved: ${filePath.split("/").pop()}`, "success");
    } catch (error) {
      console.error("Failed to save file:", error);
      addTerminalOutput(`Error: Failed to save ${filePath}`, "error");
    }
  }, []);

  // Update file content
  const updateFileContent = useCallback((filePath, content) => {
    setFileContents(prev => ({
      ...prev,
      [filePath]: content
    }));

    setUnsavedChanges(prev => new Set(prev).add(filePath));
  }, []);

  // Close file
  const closeFile = useCallback((filePath) => {
    if (unsavedChanges.has(filePath)) {
      if (!window.confirm("File has unsaved changes. Close anyway?")) {
        return;
      }
    }

    setOpenFiles(prev => prev.filter(f => f !== filePath));
    
    if (activeFile === filePath) {
      const index = openFiles.indexOf(filePath);
      if (openFiles.length > 1) {
        setActiveFile(openFiles[index - 1] || openFiles[index + 1]);
      } else {
        setActiveFile(null);
      }
    }
  }, [activeFile, openFiles, unsavedChanges]);

  // Create new file
  const createFile = useCallback(async (filePath) => {
    try {
      await fetch(`${API_BASE}/files/create-file`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: filePath })
      });

      await fetchFileTree();
      addTerminalOutput(`Created: ${filePath.split("/").pop()}`, "success");
    } catch (error) {
      console.error("Failed to create file:", error);
      addTerminalOutput(`Error: Failed to create file`, "error");
    }
  }, [fetchFileTree]);

  // Create new folder
  const createFolder = useCallback(async (folderPath) => {
    try {
      await fetch(`${API_BASE}/files/create-folder`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: folderPath })
      });

      await fetchFileTree();
      addTerminalOutput(`Created folder: ${folderPath.split("/").pop()}`, "success");
    } catch (error) {
      console.error("Failed to create folder:", error);
      addTerminalOutput(`Error: Failed to create folder`, "error");
    }
  }, [fetchFileTree]);

  // Delete file/folder
  const deleteFile = useCallback(async (filePath) => {
    if (!window.confirm(`Delete ${filePath}?`)) {
      return;
    }

    try {
      await fetch(`${API_BASE}/files?path=${encodeURIComponent(filePath)}`, {
        method: "DELETE"
      });

      await fetchFileTree();
      
      // Close file if it's open
      if (openFiles.includes(filePath)) {
        closeFile(filePath);
      }

      addTerminalOutput(`Deleted: ${filePath.split("/").pop()}`, "success");
    } catch (error) {
      console.error("Failed to delete:", error);
      addTerminalOutput(`Error: Failed to delete`, "error");
    }
  }, [fetchFileTree, openFiles, closeFile]);

  // Rename file/folder
  const renameFile = useCallback(async (oldPath, newPath) => {
    try {
      await fetch(`${API_BASE}/files/rename`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPath, newPath })
      });

      await fetchFileTree();

      // Update open files
      if (openFiles.includes(oldPath)) {
        setOpenFiles(prev => prev.map(f => f === oldPath ? newPath : f));
        
        if (activeFile === oldPath) {
          setActiveFile(newPath);
        }

        const content = fileContents[oldPath];
        setFileContents(prev => {
          const { [oldPath]: removed, ...rest } = prev;
          return { ...rest, [newPath]: content };
        });
      }

      addTerminalOutput(`Renamed to: ${newPath.split("/").pop()}`, "success");
    } catch (error) {
      console.error("Failed to rename:", error);
      addTerminalOutput(`Error: Failed to rename`, "error");
    }
  }, [fetchFileTree, openFiles, activeFile, fileContents]);

  // Terminal functions
  const addTerminalOutput = useCallback((text, type = "info") => {
    const timestamp = new Date().toLocaleTimeString();
    setTerminalOutput(prev => [
      ...prev,
      { text, type, timestamp }
    ]);
  }, []);

  const clearTerminal = useCallback(() => {
    setTerminalOutput([]);
  }, []);

  const runCommand = useCallback((command) => {
    addTerminalOutput(`$ ${command}`, "command");
    setTerminalHistory(prev => [...prev, command]);

    // Send command via WebSocket if connected
    if (terminalSocket && terminalSocket.readyState === WebSocket.OPEN) {
      terminalSocket.send(command);
    } else {
      // Fallback to REST API
      fetch(`${API_BASE}/terminal/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command })
      })
        .then(res => res.text())
        .then(output => {
          addTerminalOutput(output, "output");
        })
        .catch(error => {
          addTerminalOutput(`Error: ${error.message}`, "error");
        });
    }
  }, [terminalSocket, addTerminalOutput]);

  // WebSocket connection for terminal
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080/terminal");
    
    ws.onopen = () => {
      console.log("Terminal WebSocket connected");
      addTerminalOutput("Terminal connected", "success");
    };

    ws.onmessage = (event) => {
      addTerminalOutput(event.data, "output");
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      addTerminalOutput("Terminal connection error", "error");
    };

    ws.onclose = () => {
      console.log("Terminal WebSocket closed");
      addTerminalOutput("Terminal disconnected", "warning");
    };

    setTerminalSocket(ws);

    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
    };
  }, []);

  // Load file tree on mount
  useEffect(() => {
    fetchFileTree();
  }, [fetchFileTree]);

  const value = {
    // File system
    fileTree,
    loading,
    fetchFileTree,

    // Editor
    openFiles,
    activeFile,
    setActiveFile,
    fileContents,
    unsavedChanges,
    loadFile,
    saveFile,
    updateFileContent,
    closeFile,
    createFile,
    createFolder,
    deleteFile,
    renameFile,

    // Terminal
    terminalOutput,
    terminalHistory,
    addTerminalOutput,
    clearTerminal,
    runCommand,

    // Panels
    activePanel,
    setActivePanel,
    activeSidebar,
    setActiveSidebar,
  };

  return (
    <IDEContext.Provider value={value}>
      {children}
    </IDEContext.Provider>
  );
}
