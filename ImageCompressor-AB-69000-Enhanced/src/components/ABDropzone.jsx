import React,{useRef,useState} from 'react'
export default function ABDropzone({ onFiles }){
  const inputRef=useRef(null); const [over,setOver]=useState(false)
  const onDrop=(e)=>{ e.preventDefault(); setOver(false); const files=[...e.dataTransfer.files].filter(f=>f.type.startsWith('image/')); if(files.length) onFiles(files) }
  const onSelect=(e)=>{ const files=[...e.target.files].filter(f=>f.type.startsWith('image/')); if(files.length) onFiles(files) }
  return (<div>
    <div className={`drop ${over?'highlight':''}`}
      onDragOver={e=>{e.preventDefault(); setOver(true)}} onDragLeave={()=>setOver(false)} onDrop={onDrop}>
      <p>Przeciągnij i upuść obrazy tutaj lub <a href="#" onClick={(e)=>{e.preventDefault(); inputRef.current.click()}}>wybierz pliki</a></p>
      <input ref={inputRef} type="file" accept="image/*" multiple style={{display:'none'}} onChange={onSelect}/>
    </div>
  </div>)}
