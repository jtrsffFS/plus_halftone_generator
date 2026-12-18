import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';

type HalftoneCanvasProps = {
  image: HTMLImageElement;
  dotSize: number;
  gridSpacing: number;
  contrast: number;
  brightness: number;
  regenerateKey: number;
};

const HalftoneCanvas = forwardRef<{ exportSVG: () => void }, HalftoneCanvasProps>(
  ({ image, dotSize, gridSpacing, contrast, brightness, regenerateKey }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const dotsDataRef = useRef<{ x: number; y: number; radius: number }[]>([]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas || !image) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size to maintain aspect ratio
      const maxWidth = window.innerWidth - 360 - 100;
      const maxHeight = window.innerHeight - 100;
      const scale = Math.min(maxWidth / image.width, maxHeight / image.height, 1);

      canvas.width = image.width * scale;
      canvas.height = image.height * scale;

      // Draw image with brightness and contrast adjustments
      ctx.filter = `brightness(${100 + brightness}%) contrast(${contrast * 100}%)`;
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      ctx.filter = 'none';

      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;

      // Clear canvas for halftone effect
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Generate halftone dots
      const dots: { x: number; y: number; radius: number }[] = [];

      for (let y = 0; y < canvas.height; y += gridSpacing) {
        for (let x = 0; x < canvas.width; x += gridSpacing) {
          const pixelIndex = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
          const r = pixels[pixelIndex];
          const g = pixels[pixelIndex + 1];
          const b = pixels[pixelIndex + 2];

          // Convert to grayscale
          const gray = 0.299 * r + 0.587 * g + 0.114 * b;

          // Calculate dot radius based on brightness (darker = larger dot)
          const brightness = gray / 255;
          const radius = (dotSize / 2) * (1 - brightness);

          if (radius > 0.5) {
            dots.push({ x, y, radius });
          }
        }
      }

      // Store dots data for SVG export
      dotsDataRef.current = dots;

      // Draw dots
      ctx.fillStyle = 'black';
      dots.forEach(dot => {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    }, [image, dotSize, gridSpacing, contrast, brightness, regenerateKey]);

    useImperativeHandle(ref, () => ({
      exportSVG: () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const dots = dotsDataRef.current;
        const svgWidth = canvas.width;
        const svgHeight = canvas.height;

        // Create SVG content
        let svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}">
  <rect width="${svgWidth}" height="${svgHeight}" fill="white"/>
  <g fill="black">
`;

        dots.forEach(dot => {
          svgContent += `    <circle cx="${dot.x.toFixed(2)}" cy="${dot.y.toFixed(2)}" r="${dot.radius.toFixed(2)}"/>
`;
        });

        svgContent += `  </g>
</svg>`;

        // Download SVG
        const blob = new Blob([svgContent], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `halftone-${Date.now()}.svg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }
    }));

    return (
      <div className="flex items-center justify-center p-[24px]">
        <canvas
          ref={canvasRef}
          className="max-w-full max-h-full shadow-lg"
          style={{ imageRendering: 'crisp-edges' }}
        />
      </div>
    );
  }
);

HalftoneCanvas.displayName = 'HalftoneCanvas';

export default HalftoneCanvas;
