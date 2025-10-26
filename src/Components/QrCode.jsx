import React, { useState } from "react";

const QrCode = () => {
    const [img, setImg]= useState();
    const [loading, setLoading]=useState(false);
    const [qrData, setQrData]=useState()
    const [qrSize, setQrSize]=useState()

    function downloadQr(){
        fetch(img).then((Response)=>Response.blob()).then((blob)=>{
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download ="qrImage.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }
    async function generateQR(){
        setLoading(true);
        try{
            const url =`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
            setImg(url)
        }catch (error) {
            console.error("Error generating QR code", error);
        }
        finally{
            setLoading(false);
        }
    }
  return (
    <div className="w-full h-screen  flex flex-col justify-center items-center">
      <h1 className="text-blue-500 text-[16px] md:text-[32px] font-bold m-5">QR Code Generator</h1>
      
      {img && <img src={img} alt="QrCode" className="p-[5px] shadow-lg"/>}
      {loading && <p>Please wait...</p>}
      <div>
        <label htmlFor="ForInput" className="text-blue-500 md:font-medium block text-[15px] mb-[8px]">
          Data for QR code
        </label>
        <input type="text" id="ForInput" required value={qrData} placeholder="Enter data for QR code" onChange={(e)=> setQrData(e.target.value)} className="border rounded-[5px] text-[16px] border-sky-500 w-50 md:w-100 p-[12px] mb-[20px] " />
   
        <label htmlFor="ForSize" className="text-blue-500 md:font-medium block text-[15px] mb-[8px]">
          Image size for QR
        </label>
        <input type="text" id="ForSize" required value={qrSize} placeholder="Enter Image size" onChange={(e)=> setQrSize(e.target.value)} className="border rounded-[5px] text-[16px] border-sky-500 w-50 md:w-100 p-[12px] mb-[20px] " />
      </div>
      <div className="m-2 flex flex-col md:flex-row justify-center items-center">
      <button onClick={generateQR} disabled={loading} className="bg-blue-500 text-white px-10 md:px-20 py-2 md:py-5 text-[17px] md:text-[18px] cursor-pointer hover:bg-blue-700 ">Generate QR Code</button>
      <button onClick={downloadQr} className="bg-green-500 text-white px-10 md:px-20 py-2 md:py-5 text-[16px] md:text-[18px] cursor-pointer hover:bg-green-700 mt-[10px] md:mt-0 md:ml-[10px]">Download QR Code</button>
      </div>
      <p className="mt-[10px] text-[10px] md:text-[20px] m-[30px]">Designed by <span className="text-sky-800" >Jai</span></p>
    </div>
  );
};

export default QrCode;
