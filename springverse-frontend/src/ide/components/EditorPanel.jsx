import Editor from "@monaco-editor/react";
import { VscClose } from "react-icons/vsc";

export default function EditorPanel() {
  return (
    <main className="editor-area">
      <div className="editor-tabs">
        <div className="editor-tab active">
          <span className="file-dot xml"></span>
          <span>pom.xml</span>
          <VscClose className="tab-close" />
        </div>
      </div>

      <Editor
        height="100%"
        defaultLanguage="xml"
        theme="vs-dark"
        defaultValue={`<!-- Spring Boot Project -->

<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">

  <modelVersion>4.0.0</modelVersion>

  <groupId>com.agent</groupId>
  <artifactId>jobSearchAI</artifactId>
  <version>0.0.1-SNAPSHOT</version>

  <dependencies>
    <!-- Add dependencies here -->
  </dependencies>

</project>
`}
        options={{
          fontSize: 14,
          fontFamily: "Consolas, 'Courier New', monospace",
          minimap: { enabled: true },
          scrollBeyondLastLine: false,
          wordWrap: "off",
          lineNumbers: "on",
          glyphMargin: true,
          folding: true,
          renderLineHighlight: "all",
          cursorBlinking: "smooth",
          smoothScrolling: true,
          automaticLayout: true,
          padding: {
            top: 12,
          },
        }}
      />
    </main>
  );
}
