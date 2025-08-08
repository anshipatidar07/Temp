"use client"
import React, { useState } from 'react'
import * as XLSX from 'xlsx'

const Page = () => {
  const [data, setData] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    const reader = new FileReader()

    reader.onload = async (event) => {
      const workbook = XLSX.read(event.target.result, { type: 'binary' })
      const sheetName = workbook.SheetNames[0]
      const sheet = workbook.Sheets[sheetName]
      const sheetData = XLSX.utils.sheet_to_json(sheet, { defval: null })
       console.log('Raw Sheet Data:', sheetData)

      const nameNull = sheetData.some(row =>
        !row.name)
         if(nameNull){
        setMessage('❌ Name null')
        return
      }
        const emailNull = sheetData.some(row =>
        !row.email)
          if(emailNull){
        setMessage('❌ row null')
        return
      }
        const phoneNull = sheetData.some(row =>
        !row.phoneNo)
          if(phoneNull){
        setMessage('❌ Phone null')
        return
      }
        const rsvpNull = sheetData.some(row =>
        !row.rsvpStatus )
          if(rsvpNull){
        setMessage('❌ Rsvp null')
        return
      }
         

const DEFAULT_EVENT_ID = '689209935870161c79'

const cleanedData = sheetData.map((row) => ({
  name: row.name?.toString().trim(),
  email: row.email?.toString().trim(),
  phoneNo: row.phoneNo?.toString().trim(), // important: convert to string!
  rsvpStatus: row.rsvpStatus?.toString().trim(),
events: row.events?.toString().trim() || DEFAULT_EVENT_ID  // ✅ fallback to default
}));

const eventsNull = sheetData.some(row =>
        !row.events)
      if(eventsNull){
        setMessage('❌ Events are null')
        return
      }

      const hasNull = sheetData.some(row =>
        !row.name || !row.email || !row.phoneNo || !row.rsvpStatus  
      )

      if (hasNull) {
        setMessage('❌ File contains null or missing required fields. Please fix and re-upload.')
        return
      }

const invalidRows = cleanedData.filter(row =>
  !row.name || !row.email || !row.phoneNo || !row.rsvpStatus
)

if (invalidRows.length > 0) {
  console.warn('Invalid rows:', invalidRows)
  alert('❌ Missing values found. Check console.')
  return
}


      // Save locally
      setData(cleanedData)

      // Send to backend
      try {
        setLoading(true)
        console.log("✅ Cleaned Upload Data:", cleanedData);

        const res = await fetch('http://localhost:5000/api/eventguest/upload-guests', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cleanedData)
        })

        const result = await res.json()

        if (!res.ok) {
          setMessage(`❌ Upload failed: ${result.error || 'Unknown error'}`)
        } else {
          setMessage('✅ Guests uploaded successfully.')
        }
      } catch (err) {
        console.error(err)
        setMessage('❌ Server error. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    if (file) {
      reader.readAsBinaryString(file)
    }
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>📁 Upload Event Guest Excel</h1>
      <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />

      {message && <p style={{ marginTop: '1rem', fontWeight: 'bold' }}>{message}</p>}

      {loading && <p>⏳ Uploading...</p>}

      {data && (
        <div style={{ marginTop: '2rem' }}>
          <h2>✅ Parsed Guest Entries:</h2>
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                {Object.keys(data[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx}>
                  {Object.values(row).map((val, i) => (
                    <td key={i}>{Array.isArray(val) ? val.join(', ') : val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Page
