import React, { useState } from 'react'

const Qr = () => {
    const [img, setImg]=useState();
    const [size, setQrSize]=useState();
    const [data, setData]=useState();

    async function Generate() {
        const url=`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}`;
        setImg(url)
    }
    function Download(){
        fetch(img).then((Response)=>Response.blob()).then((blob)=>{
            const down = document.createElement("a");
            down.href=URL.createObjectURL(blob);
            down.download="Qr.png";
            document.body.appendChild(down);
            down.click();
            document.body.removeChild(down);
        })
    }
  return (
    <div className='place-items-center'>
        <h1 className='text-[20px] font-bold text-red-400 m-5'>Qr Generate</h1>
        <img src={img} alt="" />
        <div className='m-5'>
            <label htmlFor="QrIn">Qr Data</label>
            <input type="text" id='QrIn' value={data} placeholder='Enter Qr data' onChange={()=> setData()} className='border border-blue-400 md:w-100 m-2 py-3 px-10' />
        </div>
        <div className='m-5'>
            <label htmlFor="QrSize">Qr Size</label>
            <input type="text" id='QrSize' value={size}  placeholder='Enter size' onChange={()=> setQrSize()} className='border border-blue-400 md:w-100 m-2 py-3 px-10' />
        </div>
        <div>
            <button  onClick={Generate}  className='bg-blue-400 text-white px-10 py-3'>Generate Qr</button>
            <button onClick={Download}  className='bg-green-400 text-white px-10 py-3 ml-3'>Download Qr</button>
        </div>
    </div>
  )
}

export default Qr