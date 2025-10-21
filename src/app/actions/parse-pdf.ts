'use server';
import pdf from 'pdf-parse';

export async function parsePdf(formData: FormData) {
  try {
    const file = formData.get('file') as File;
    if (!file) {
      throw new Error('No file uploaded.');
    }

    const fileBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(fileBuffer);
    
    if (file.type === 'application/pdf') {
      const data = await pdf(buffer);
      return { text: data.text };
    } else if (file.type === 'text/plain') {
      return { text: buffer.toString('utf-8') };
    } else {
      throw new Error('Unsupported file type.');
    }
  } catch (error) {
    console.error('Error parsing file:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during parsing.';
    return { error: errorMessage };
  }
}
