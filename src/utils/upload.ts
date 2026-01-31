// src/utils/upload.ts

export const uploadToS3 = async (file: File, folder: string): Promise<string | null> => {
    if (!file) return null;
  
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload/get-presigned-url`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileName: file.name,
        fileType: file.type,
        folder: folder,
      }),
    });
  
    if (!response.ok) throw new Error("Failed to get upload URL");
    const { uploadUrl, viewUrl } = await response.json();
  
    const uploadRes = await fetch(uploadUrl, {
      method: "PUT",
      body: file,
      headers: { "Content-Type": file.type },
    });
  
    if (!uploadRes.ok) throw new Error("S3 Upload failed");
  
    return viewUrl; 
  };