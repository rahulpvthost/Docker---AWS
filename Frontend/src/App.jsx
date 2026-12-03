import { useState, useRef, useMemo, useEffect } from 'react'
import './App.css'
import { Editor } from "@monaco-editor/react";
import { MonacoBinding } from 'y-monaco';
import * as Y from 'yjs';
import { SocketIOProvider } from 'y-socket.io';

function App() {
  const [userName, setUserName] = useState(
    () => new URLSearchParams(window.location.search).get("userName") || ""
  );
  const [users, setUsers] = useState([]);
  const [editor, setEditor] = useState(null);
  const [provider, setProvider] = useState(null);

  const ydoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => ydoc.getText('monaco'), [ydoc]);

  const handleMount = (ed) => setEditor(ed);

  const handlejoin = (e) => {
    e.preventDefault();
    const name = e.target.username.value.trim();
    if (!name) return;
    setUserName(name);
    window.history.replaceState({}, "", "?userName=" + encodeURIComponent(name));
  };

  
  useEffect(() => {
    if (!userName) return;

    const p = new SocketIOProvider('http://localhost:3000', 'monaco', ydoc, {
      autoConnect: true,
    });
    p.awareness.setLocalStateField('user', { name: userName });

    const updateUsers = () => {
      const states = Array.from(p.awareness.getStates().values());
      setUsers(states.filter((s) => s.user).map((s) => s.user));
    };
    p.awareness.on('change', updateUsers);
    updateUsers();

    const handleBeforeUnload = () => p.awareness.setLocalStateField('user', null);
    window.addEventListener('beforeunload', handleBeforeUnload);

    setProvider(p);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      p.awareness.off('change', updateUsers);
      p.disconnect();
      setProvider(null);
    };
  }, [userName, ydoc]);

  // bind editor once BOTH editor and provider exist
  useEffect(() => {
    if (!editor || !provider) return;
    const binding = new MonacoBinding(
      yText,
      editor.getModel(),
      new Set([editor]),
      provider.awareness
    );
    return () => binding.destroy();
  }, [editor, provider, yText]);

  if (!userName) {
    return (
      <main className="h-screen w-full bg-gray-950 flex items-center justify-center">
        <form onSubmit={handlejoin} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your name"
            className="p-2 rounded-lg bg-gray-800 text-white"
            name="username"
          />
          <button className="p-2 rounded-lg bg-amber-50 text-gray-950 font-bold">
            Join
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="h-screen w-full bg-gray-950 flex gap-4 p-4">
      <aside className="h-full w-1/4 bg-amber-50 rounded-lg">
        <h2 className="text-2xl font-bold p-4 border-b border-gray-300">Users</h2>
        <ul className="p-4">
          {users.map((user, index) => (
            <li key={index} className="p-2 bg-gray-800 text-white rounded mb-2">
              {user.name}
            </li>
          ))}
        </ul>
      </aside>
      <section className="w-3/4 bg-neutral-800 rounded-lg">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// Write your code here"
          theme="custom-dark"
          onMount={handleMount}
          beforeMount={(monaco) => {
            monaco.editor.defineTheme("custom-dark", {
              base: "vs-dark",
              inherit: true,
              rules: [],
              colors: { "editor.background": "#00000000" },
            });
          }}
        />
      </section>
    </main>
  );
}

export default App