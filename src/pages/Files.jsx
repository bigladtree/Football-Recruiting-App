import { useState } from "react";

export default function Files() {
  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState(["No Folder"]);
  const [folderName, setFolderName] = useState("");

  function uploadFiles(e) {
    const newFiles = [];
    for (const file of e.target.files) {
      newFiles.push({
        name: file.name,
        size: Math.ceil(file.size / 1024) + " KB",
        type: file.type,
        url: URL.createObjectURL(file),
        folder: "No Folder",
      });
    }
    setFiles([...files, ...newFiles]);
  }

  function addFolder() {
    const name = folderName.trim();
    //dont allow blank or duplicate folder names
    if (name === "" || folders.includes(name)) return;
    setFolders([...folders, name]);
    setFolderName("");
  }

  function changeFolder(index, folder) {
    const updated = [...files];
    //copy the file first instead of changing the original
    updated[index] = { ...updated[index], folder: folder };
    setFiles(updated);
  }

  return (
    <div className="files-page">
      <h1>Files</h1>

      <p>
        Upload: <input type="file" multiple onChange={uploadFiles} />
      </p>

      <p className="new-folder">
        <input
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
          placeholder="Folder name"
        />
        <button onClick={addFolder}>New Folder</button>
      </p>

      {folders.map((folder) => (
        <div key={folder}>
          <h3>{folder}</h3>

          {files.map((file, index) =>
            file.folder === folder && (
              <div className="file-card" key={index}>
                <p>Name: {file.name}</p>
                <p>Size: {file.size}</p>
                <p>Type: {file.type}</p>
                <a href={file.url} download={file.name}>
                  <button>Download</button>
                </a>
                <select value={file.folder} onChange={(e) => changeFolder(index, e.target.value)}>
                  {folders.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
            )
          )}
        </div>
      ))}
    </div>
  );
}
