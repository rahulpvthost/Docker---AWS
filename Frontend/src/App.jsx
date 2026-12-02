import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Editor} from "@monaco-editor/react";
import { MonacoBinding } from 'y-monaco';
import {useRef,useMemo} from 'react';
import * as Y from 'yjs';
import {SocketIOProvider} from 'y-socket.io';


function App() {
  const editorRef = useRef(null);
  const [userName, setUserName] = useState(()=>{
    return  new URLSearchParams(window.location.search).get("username") || "";

  });



   const ydoc = useMemo(() => new Y.Doc(), []);
   const yText = useMemo(() => ydoc.getText('monaco'), [ydoc]);


  
const handleMount = (editor) => {
  editorRef.current = editor;

  const provider = new SocketIOProvider('http://localhost:3000', 
    'monaco', ydoc,{
    autoConnect: true,
  });
  const monacoBinding = new MonacoBinding(
    yText, 
    editorRef.current.getModel(),
   new Set([editorRef.current]),
    provider.awareness
  );
}





const handlejoin = (e) => {
  e.preventDefault();

  const name = e.target.username.value.trim();
  if (!name) return;
setUserName(name);



  setUserName(e.target.username.value)
  window.history.replaceState(
        {},
        "",
        "?userName=" + encodeURIComponent(name)
    );
}

if(!userName){
  return (
      <main class="h-screen w-full bg-gray-950 flex items-center justify-center">
        <form 
        onSubmit={handlejoin}
        className=" flex flex-col gap-4">
          <input
          type="text"
          placeholder="Enter your name"
          className="p-2 rounded-lg bg-gray-800 text-white "
          name="username"
          />
            <button
            className="p-2  rounded-lg bg-amber-50 text-gray-950 font-bold"
           
            >
              Join
            </button>
          
        </form>

      </main>
  )
}
  


  return (
   <>
   <main
   className="h-screen w-full bg-gray-950 flex gap-4 p-4"
   >
    <aside className='h-full w-1/4 bg-amber-50 rounded-lg'></aside>
    <section className='w-3/4 bg-neutral-800 rounded-lg'>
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
      colors: {
        "editor.background": "#00000000", 
      },
    });
  }}
/>
    </section>


   </main>
   </>
  )
}

export default App
