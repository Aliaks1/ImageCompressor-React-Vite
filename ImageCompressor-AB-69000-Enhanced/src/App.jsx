import React,{useState} from 'react'
import ABDropzone from './components/ABDropzone.jsx'
import ABImageCard from './components/ABImageCard.jsx'
import { compressImageAB } from './utils/compressAB.js'
import JSZip from 'jszip'
export default function App(){
  const [files,setFiles]=useState([])
  const [outMap,setOutMap]=useState(new Map())
  const [quality,setQuality]=useState(0.8)
  const [format,setFormat]=useState('image/webp')
  const [maxWidth,setMaxWidth]=useState(1600)
  const [maxHeight,setMaxHeight]=useState(1600)
  const [busy,setBusy]=useState(false)
  const handleFiles=(arr)=> setFiles(prev=>[...prev,...arr])
  const doCompressAll=async()=>{ if(!files.length) return; setBusy(true)
    try{ const entries=await Promise.all(files.map(async f=>[f.name, await compressImageAB(f,{quality,format,maxWidth,maxHeight})])); setOutMap(new Map(entries)) } finally{ setBusy(false) } }
  const downloadZip=async()=>{ const zip=new JSZip(); outMap.forEach((out)=>{ zip.file(out.name,out) }); const blob=await zip.generateAsync({type:'blob'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='compressed_images.zip'; document.body.appendChild(a); a.click(); a.remove() }
  const resetAll=()=>{ setFiles([]); setOutMap(new Map()) }
  return (<div className="container">
    <div className="header"><h1>ImageCompressor – React + Vite</h1><p>Aplikacja do kompresji obrazów w przeglądarce — Aliaksandra Bryshten 69000</p></div>
    <div className="panel">
      <div className="grid">
        <div className="controls">
          <label>Jakość (0.1 – 1.0)</label>
          <input type="number" step="0.05" min="0.1" max="1" value={quality} onChange={e=>setQuality(parseFloat(e.target.value||0.8))}/>
          <div className="row" style={{marginTop:10}}>
            <div><label>Maks. szerokość (px)</label><input type="number" min="1" value={maxWidth} onChange={e=>setMaxWidth(parseInt(e.target.value||0)||null)}/></div>
            <div><label>Maks. wysokość (px)</label><input type="number" min="1" value={maxHeight} onChange={e=>setMaxHeight(parseInt(e.target.value||0)||null)}/></div>
          </div>
          <div style={{marginTop:10}}>
            <label>Format wyjściowy</label>
            <select value={format} onChange={e=>setFormat(e.target.value)}>
              <option value="image/webp">WebP</option>
              <option value="image/jpeg">JPG</option>
              <option value="image/png">PNG</option>
            </select>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginTop:12}}>
            <button className="primary" onClick={doCompressAll} disabled={busy}>{busy?'Przetwarzanie…':'Kompresuj wszystko'}</button>
            <button onClick={downloadZip} disabled={!outMap.size}>Pobierz ZIP</button>
          </div>
          <div style={{marginTop:8}}><button onClick={resetAll}>Reset</button></div>
        </div>
        <div><ABDropzone onFiles={handleFiles}/></div>
      </div>

      <div className="section-title">Porównanie jakości — przed i po kompresji</div>
      <div className="cards">{files.map(f=>(<ABImageCard key={f.name} file={f} outFile={outMap.get(f.name)}/>))}</div>

      <div className="footer">Projekt przygotowany przez Aliaksandrę Bryshten, 69000</div>
    </div>
  </div>)}
