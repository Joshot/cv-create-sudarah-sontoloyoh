import { NextResponse } from 'next/server';
import { generateAnalysisPDFBuffer } from '@/lib/generate-analysis-pdf';

export async function GET() {
  try {
    const pdfBuffer = generateAnalysisPDFBuffer();
    const arrayBuffer = pdfBuffer.buffer as ArrayBuffer;

    return new Response(arrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf"',
        'Content-Length': pdfBuffer.byteLength.toString(),
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error: any) {
    console.error('Error generating analysis PDF:', error);
    return NextResponse.json(
      { error: 'Failed to generate analysis PDF', details: error?.message },
      { status: 500 }
    );
  }
}
