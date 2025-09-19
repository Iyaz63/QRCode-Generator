import React, { useState } from 'react'
import QRCode from 'react-qr-code'
import './QRCodeGenerator.css'

const QRCodeGenerator = () => {

    const [qrCode,setqrCode]=useState('')
    const [input,setinput]=useState('')

    const handleGenerateQrCode=()=>{
        setqrCode(input)
    }

  return (
    <div className='qrcode'>
      <h1>QR Code Generator</h1>
      <div>
        <input onChange={(e)=> setinput(e.target.value)} type="text" value={input} name='qr-code' placeholder='Enter your value here'/>
        <button disabled={input && input.trim() !==''? false :true} onClick={handleGenerateQrCode}>Generate</button>
      </div>
      <div>
        <QRCode
        id='qr-code-value'
        value={qrCode} bgColor='transparent
        ' color='white' className='qr'
        />
      </div>
    </div>
  )
}

export default QRCodeGenerator
