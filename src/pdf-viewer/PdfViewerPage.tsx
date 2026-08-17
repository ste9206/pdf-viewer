import { useState, type ChangeEvent } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

export const PdfViewerPage = () => {
    const [file, setFile] = useState<File | null>(null);
    const [numPages, setNumPages] = useState<number>();
    const [pageNumber, setPageNumber] = useState(1);

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0] ?? null;

        setFile(selectedFile);
        setNumPages(undefined);
        setPageNumber(1);
    };

    return (
        <main className="pdf-viewer">
            <header className="pdf-viewer__header">
                <div>
                    <p className="pdf-viewer__eyebrow">React-PDF</p>
                    <h1>PDF Viewer</h1>
                </div>
                <label className="pdf-viewer__upload">
                    <span>Choose a PDF</span>
                    <input accept="application/pdf" onChange={handleFileChange} type="file" />
                </label>
            </header>

            {file ? (
                <section aria-label="PDF preview" className="pdf-viewer__content">
                    <div className="pdf-viewer__toolbar">
                        <p className="pdf-viewer__filename">{file.name}</p>
                        {numPages ? (
                            <div className="pdf-viewer__pagination">
                                <button aria-label="Previous page" disabled={pageNumber === 1} onClick={() => setPageNumber((page) => page - 1)} type="button">←</button>
                                <span>Page {pageNumber} of {numPages}</span>
                                <button aria-label="Next page" disabled={pageNumber === numPages} onClick={() => setPageNumber((page) => page + 1)} type="button">→</button>
                            </div>
                        ) : null}
                    </div>

                    <div className="pdf-viewer__document">
                        <Document error={<p role="alert">Unable to open this PDF.</p>} file={file} loading={<p>Loading PDF…</p>} onLoadError={() => setNumPages(undefined)} onLoadSuccess={({ numPages: pages }) => setNumPages(pages)}>
                            <Page pageNumber={pageNumber} width={760} />
                        </Document>
                    </div>
                </section>
            ) : (
                <section className="pdf-viewer__empty">
                    <span aria-hidden="true" className="pdf-viewer__file-icon">⌁</span>
                    <h2>Open a PDF document</h2>
                    <p>Select a file from your device to preview it here.</p>
                </section>
            )}
        </main>
    );
};
