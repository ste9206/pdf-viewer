import type { RouteObject } from 'react-router-dom';
import { PdfViewerPage } from './pdf-viewer/PdfViewerPage.tsx';

export const routes: RouteObject[] = [
    {
        path: '/',
        element: <PdfViewerPage />,
    },
];
