const grainSketch = (p) => {
    p.setup = () => {
        const container = document.getElementById('p5-canvas');
        const w = container.offsetWidth;
        const h = container.offsetHeight;
        const canvas = p.createCanvas(w, h);
        canvas.parent('p5-canvas');
        p.noLoop(); // Draw once
        p.pixelDensity(1);
    };

    p.draw = () => {
        const ctx = p.drawingContext;
        const gradient = ctx.createLinearGradient(0, 0, p.width, p.height);

        gradient.addColorStop(0, '#3d3a38');
        gradient.addColorStop(1, '#2a2218');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, p.width, p.height);


        p.loadPixels()
        for (let i = 0; i < p.pixels.length; i += 4) {
            const noise = p.random(-20, 20); 

            p.pixels[i] = p.pixels[i] + noise;     
            p.pixels[i + 1] = p.pixels[i + 1] + noise; 
            p.pixels[i + 2] = p.pixels[i + 2] + noise; 
         
        }
        p.updatePixels();
    };

    p.windowResized = () => {
        const container = document.getElementById('p5-canvas');
        p.resizeCanvas(container.offsetWidth, container.offsetHeight);
    };
};

new p5(grainSketch);
