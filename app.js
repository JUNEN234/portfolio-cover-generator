// Portfolio Cover Generator
// Canvas-based local generation - no external API needed

class PortfolioGenerator {
    constructor() {
        this.currentStyle = 'cyberpunk';
        this.currentColors = 'neon';
        this.currentRatio = '16:9';
        this.generatedImageUrl = null;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.updatePreviewRatio();
    }

    bindEvents() {
        // Style selection
        document.querySelectorAll('.style-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.style-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.currentStyle = card.dataset.style;
            });
        });

        // Color preset selection
        document.querySelectorAll('.color-preset').forEach(preset => {
            preset.addEventListener('click', () => {
                document.querySelectorAll('.color-preset').forEach(p => p.classList.remove('active'));
                preset.classList.add('active');
                this.currentColors = preset.dataset.colors;
            });
        });

        // Ratio selection
        document.querySelectorAll('input[name="ratio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                document.querySelectorAll('.ratio-option').forEach(r => r.classList.remove('active'));
                e.target.closest('.ratio-option').classList.add('active');
                this.currentRatio = e.target.value;
                this.updatePreviewRatio();
            });
        });

        // Generate button
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateCover();
        });

        // Regenerate button
        document.getElementById('regenerateBtn').addEventListener('click', () => {
            this.generateCover();
        });

        // Download button
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadImage();
        });
    }

    updatePreviewRatio() {
        const container = document.getElementById('previewContainer');
        container.setAttribute('data-ratio', this.currentRatio);
    }

    getDimensions() {
        const ratios = {
            '16:9': { width: 1920, height: 1080 },
            '4:3': { width: 1600, height: 1200 },
            '1:1': { width: 1200, height: 1200 },
            '3:4': { width: 1200, height: 1600 },
            '9:16': { width: 1080, height: 1920 }
        };
        return ratios[this.currentRatio] || ratios['16:9'];
    }

    getColorScheme() {
        const schemes = {
            neon: {
                primary: '#00f5ff',
                secondary: '#ff00ff',
                accent: '#7700ff',
                bg: '#0a0a1a'
            },
            warm: {
                primary: '#ff6b35',
                secondary: '#f7931e',
                accent: '#ffd23f',
                bg: '#1a0f0a'
            },
            cool: {
                primary: '#667eea',
                secondary: '#764ba2',
                accent: '#f093fb',
                bg: '#0f0a1a'
            },
            nature: {
                primary: '#11998e',
                secondary: '#38ef7d',
                accent: '#00d2ff',
                bg: '#0a1a12'
            },
            mono: {
                primary: '#ffffff',
                secondary: '#a0a0b0',
                accent: '#6366f1',
                bg: '#0a0a0f'
            },
            sunset: {
                primary: '#fa709a',
                secondary: '#fee140',
                accent: '#ff6b6b',
                bg: '#1a0a0f'
            }
        };
        return schemes[this.currentColors] || schemes.neon;
    }

    async generateCover() {
        const generateBtn = document.getElementById('generateBtn');
        const loadingOverlay = document.getElementById('loadingOverlay');
        const generatedImage = document.getElementById('generatedImage');
        const placeholder = document.querySelector('.preview-placeholder');
        const previewActions = document.getElementById('previewActions');

        // Show loading state
        generateBtn.disabled = true;
        generateBtn.innerHTML = '<span class="btn-icon">⏳</span> 生成中...';
        placeholder.style.display = 'none';
        generatedImage.style.display = 'none';
        loadingOverlay.style.display = 'flex';

        try {
            // Simulate a brief delay for UX
            await new Promise(resolve => setTimeout(resolve, 500));

            // Generate the cover using Canvas
            const dataUrl = await this.drawCover();
            
            // Success - display the image
            this.generatedImageUrl = dataUrl;
            generatedImage.src = dataUrl;
            generatedImage.style.display = 'block';
            loadingOverlay.style.display = 'none';
            previewActions.style.display = 'flex';

            // Reset button
            generateBtn.disabled = false;
            generateBtn.innerHTML = '<span class="btn-icon">✨</span> 生成封面';

        } catch (error) {
            console.error('Generation failed:', error);
            
            loadingOverlay.innerHTML = `
                <div style="text-align: center; color: #ef4444;">
                    <p style="font-size: 48px; margin-bottom: 16px;">⚠️</p>
                    <p>生成失败</p>
                    <p style="font-size: 12px; color: #6b7280; margin-top: 8px;">${error.message}</p>
                    <button id="retryBtn" style="margin-top: 16px; padding: 8px 16px; background: var(--accent); color: white; border: none; border-radius: 8px; cursor: pointer;">重试</button>
                </div>
            `;
            
            document.getElementById('retryBtn').addEventListener('click', () => {
                loadingOverlay.innerHTML = `
                    <div class="spinner"></div>
                    <p>AI 正在创作中...</p>
                `;
                this.generateCover();
            });
            
            generateBtn.disabled = false;
            generateBtn.innerHTML = '<span class="btn-icon">🔄</span> 重试';
        }
    }

    drawCover() {
        const dims = this.getDimensions();
        const canvas = document.createElement('canvas');
        canvas.width = dims.width;
        canvas.height = dims.height;
        const ctx = canvas.getContext('2d');

        const title = document.getElementById('titleInput').value || '我的作品集';
        const subtitle = document.getElementById('subtitleInput').value || 'PORTFOLIO 2024';
        const year = document.getElementById('yearInput').value || '2024';
        const field = document.getElementById('fieldInput').value || '视觉设计师';
        const colors = this.getColorScheme();

        // Get font settings
        this.titleFont = document.getElementById('titleFontInput').value || 'Noto Sans SC';
        this.titleSize = parseInt(document.getElementById('titleSizeInput').value) || 80;
        this.subtitleFont = document.getElementById('subtitleFontInput').value || 'Inter';
        this.subtitleSize = parseInt(document.getElementById('subtitleSizeInput').value) || 32;

        // Call the appropriate style renderer
        switch(this.currentStyle) {
            case 'cyberpunk':
                this.drawCyberpunk(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
                break;
            case 'minimal':
                this.drawMinimal(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
                break;
            case 'gradient3d':
                this.drawGradient3D(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
                break;
            case 'japanese':
                this.drawJapanese(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
                break;
            case 'retro':
                this.drawRetro(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
                break;
            case 'dark':
                this.drawDark(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
                break;
            case 'cartoon':
                this.drawCartoon(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
                break;
            case 'geometric':
                this.drawGeometric(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
                break;
            default:
                this.drawCyberpunk(ctx, canvas.width, canvas.height, title, subtitle, year, field, colors);
        }

        return canvas.toDataURL('image/png');
    }

    // Style: Cyberpunk
    drawCyberpunk(ctx, w, h, title, subtitle, year, field, colors) {
        // Background
        const gradient = ctx.createLinearGradient(0, 0, w, h);
        gradient.addColorStop(0, '#0a0a1a');
        gradient.addColorStop(0.5, '#1a0a2e');
        gradient.addColorStop(1, '#0a1628');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);

        // Grid lines
        ctx.strokeStyle = colors.primary + '20';
        ctx.lineWidth = 1;
        const gridSize = 60;
        for(let x = 0; x < w; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for(let y = 0; y < h; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Diagonal glow lines
        ctx.strokeStyle = colors.primary + '40';
        ctx.lineWidth = 2;
        for(let i = -h; i < w; i += 120) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + h, h);
            ctx.stroke();
        }

        // Random neon shapes
        for(let i = 0; i < 8; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            const size = 50 + Math.random() * 100;
            ctx.strokeStyle = i % 2 === 0 ? colors.primary : colors.secondary;
            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, size, size);
        }

        // Title with glow
        ctx.save();
        ctx.shadowColor = colors.primary;
        ctx.shadowBlur = 30;
        ctx.fillStyle = colors.primary;
        ctx.font = `bold ${this.titleSize * 1.2}px "${this.titleFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(title, w / 2, h / 2 - 40);
        ctx.restore();

        // Subtitle
        ctx.fillStyle = colors.secondary;
        ctx.font = `500 ${this.subtitleSize * 1.2}px "${this.subtitleFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(subtitle, w / 2, h / 2 + 60);

        // Year and field
        ctx.fillStyle = colors.accent;
        ctx.font = `400 ${this.subtitleSize}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(`${year} | ${field}`, w / 2, h / 2 + 130);

        // Decorative corners
        this.drawCornerBrackets(ctx, w, h, colors.primary, 60, 4);
    }

    // Style: Minimal
    drawMinimal(ctx, w, h, title, subtitle, year, field, colors) {
        // White/clean background
        ctx.fillStyle = '#fafafa';
        ctx.fillRect(0, 0, w, h);

        // Subtle grid
        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 1;
        for(let x = 0; x < w; x += 80) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }

        // Accent color block
        ctx.fillStyle = colors.primary + '15';
        ctx.fillRect(w * 0.1, h * 0.2, w * 0.15, h * 0.6);

        // Title
        ctx.fillStyle = '#1a1a1a';
        ctx.font = '300 100px "Noto Sans SC", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(title, w * 0.3, h / 2 - 20);

        // Subtitle
        ctx.fillStyle = '#666';
        ctx.font = '400 36px "Inter", sans-serif';
        ctx.fillText(subtitle, w * 0.3, h / 2 + 60);

        // Year and field
        ctx.fillStyle = colors.primary;
        ctx.font = '500 28px "Inter", sans-serif';
        ctx.fillText(`${year} · ${field}`, w * 0.3, h / 2 + 120);

        // Minimal decoration - thin line
        ctx.strokeStyle = colors.primary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.3, h / 2 + 150);
        ctx.lineTo(w * 0.5, h / 2 + 150);
        ctx.stroke();
    }

    // Style: Gradient 3D
    drawGradient3D(ctx, w, h, title, subtitle, year, field, colors) {
        // Gradient background
        const gradient = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, Math.max(w, h));
        gradient.addColorStop(0, colors.bg);
        gradient.addColorStop(0.5, colors.primary + '30');
        gradient.addColorStop(1, colors.secondary + '20');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);

        // Draw "3D spheres"
        const spheres = [
            {x: w * 0.2, y: h * 0.3, r: 80, color: colors.primary},
            {x: w * 0.8, y: h * 0.7, r: 120, color: colors.secondary},
            {x: w * 0.7, y: h * 0.2, r: 60, color: colors.accent},
            {x: w * 0.15, y: h * 0.75, r: 100, color: colors.secondary + '80'}
        ];

        spheres.forEach(s => {
            const g = ctx.createRadialGradient(s.x - s.r/3, s.y - s.r/3, 0, s.x, s.y, s.r);
            g.addColorStop(0, s.color + 'cc');
            g.addColorStop(0.5, s.color + '80');
            g.addColorStop(1, s.color + '20');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        });

        // Title with glass effect background
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.fillRect(w * 0.15, h / 2 - 100, w * 0.7, 200);

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${this.titleSize}px "${this.titleFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(title, w / 2, h / 2 + 10);

        // Subtitle
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.font = `400 ${this.subtitleSize * 1.1}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(subtitle, w / 2, h / 2 + 80);

        // Year and field
        ctx.fillStyle = colors.accent;
        ctx.font = `500 ${this.subtitleSize}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(`${year} | ${field}`, w / 2, h / 2 + 140);
    }

    // Style: Japanese
    drawJapanese(ctx, w, h, title, subtitle, year, field, colors) {
        // Cream background
        ctx.fillStyle = '#faf7f2';
        ctx.fillRect(0, 0, w, h);

        // Red accent circle (Japanese flag inspired)
        ctx.fillStyle = '#d4380d';
        ctx.beginPath();
        ctx.arc(w * 0.85, h * 0.15, 60, 0, Math.PI * 2);
        ctx.fill();

        // Vertical text simulation (rotated)
        ctx.save();
        ctx.translate(w * 0.15, h / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#1a1a1a';
        ctx.font = `bold ${this.titleSize * 0.8}px "${this.titleFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('作品集', 0, 0);
        ctx.restore();

        // Title
        ctx.fillStyle = '#1a1a1a';
        ctx.font = `bold ${this.titleSize}px "${this.titleFont}", sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(title, w * 0.25, h / 2 - 40);

        // Subtitle
        ctx.fillStyle = '#666';
        ctx.font = `400 ${this.subtitleSize}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(subtitle, w * 0.25, h / 2 + 40);

        // Year and field
        ctx.fillStyle = '#d4380d';
        ctx.font = `500 ${this.subtitleSize}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(`${year} · ${field}`, w * 0.25, h / 2 + 100);

        // Thin accent lines
        ctx.strokeStyle = '#d4380d';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.25, h / 2 + 130);
        ctx.lineTo(w * 0.25 + 200, h / 2 + 130);
        ctx.stroke();
    }

    // Style: Retro
    drawRetro(ctx, w, h, title, subtitle, year, field, colors) {
        // Gradient background
        const gradient = ctx.createLinearGradient(0, 0, w, h);
        gradient.addColorStop(0, '#ff9a56');
        gradient.addColorStop(0.5, '#ff6b6b');
        gradient.addColorStop(1, '#feca57');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);

        // Scan lines effect
        ctx.fillStyle = 'rgba(0,0,0,0.05)';
        for(let y = 0; y < h; y += 4) {
            ctx.fillRect(0, y, w, 2);
        }

        // Sun shape
        ctx.fillStyle = '#ff006e';
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.6, 150, 0, Math.PI * 2);
        ctx.fill();

        // Grid floor effect
        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 2;
        for(let i = 0; i < 20; i++) {
            ctx.beginPath();
            ctx.moveTo(0, h * 0.7 + i * 20);
            ctx.lineTo(w, h * 0.7 + i * 30);
            ctx.stroke();
        }

        // Title with outline
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 8;
        ctx.font = `bold ${this.titleSize}px "${this.titleFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeText(title, w / 2, h / 2 - 50);
        ctx.fillStyle = '#1a0a2e';
        ctx.fillText(title, w / 2, h / 2 - 50);

        // Subtitle
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${this.subtitleSize * 1.2}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(subtitle, w / 2, h / 2 + 40);

        // Year and field
        ctx.fillStyle = '#1a0a2e';
        ctx.font = `500 ${this.subtitleSize}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(`${year} | ${field}`, w / 2, h / 2 + 100);
    }

    // Style: Dark
    drawDark(ctx, w, h, title, subtitle, year, field, colors) {
        // Dark background
        ctx.fillStyle = '#0c0c0c';
        ctx.fillRect(0, 0, w, h);

        // Subtle texture
        for(let i = 0; i < 1000; i++) {
            ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.02})`;
            ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
        }

        // Gold accent frame
        ctx.strokeStyle = '#c9b037';
        ctx.lineWidth = 3;
        ctx.strokeRect(60, 60, w - 120, h - 120);

        ctx.strokeStyle = '#c9b037';
        ctx.lineWidth = 1;
        ctx.strokeRect(80, 80, w - 160, h - 160);

        // Title
        ctx.fillStyle = '#ffffff';
        ctx.font = `300 ${this.titleSize}px "${this.titleFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(title, w / 2, h / 2 - 30);

        // Subtitle
        ctx.fillStyle = '#a0a0a0';
        ctx.font = `400 ${this.subtitleSize * 1.1}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(subtitle, w / 2, h / 2 + 50);

        // Year and field with gold accent
        ctx.fillStyle = '#c9b037';
        ctx.font = `500 ${this.subtitleSize}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(`${year} · ${field}`, w / 2, h / 2 + 110);

        // Decorative corner elements
        this.drawCornerBrackets(ctx, w, h, '#c9b037', 40, 2);
    }

    // Style: Cartoon
    drawCartoon(ctx, w, h, title, subtitle, year, field, colors) {
        // Fun gradient background
        const gradient = ctx.createLinearGradient(0, 0, w, h);
        gradient.addColorStop(0, '#ffeaa7');
        gradient.addColorStop(0.5, '#fab1a0');
        gradient.addColorStop(1, '#fd79a8');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);

        // Draw stars
        const drawStar = (x, y, size, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            for(let i = 0; i < 5; i++) {
                const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
                const px = x + Math.cos(angle) * size;
                const py = y + Math.sin(angle) * size;
                if(i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
        };

        drawStar(w * 0.1, h * 0.15, 30, '#fff');
        drawStar(w * 0.9, h * 0.2, 40, '#ffeaa7');
        drawStar(w * 0.85, h * 0.8, 35, '#fff');
        drawStar(w * 0.12, h * 0.75, 25, '#fdcb6e');

        // Rounded rectangle background for title
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        this.roundRect(ctx, w * 0.1, h / 2 - 80, w * 0.8, 160, 30);

        // Title
        ctx.fillStyle = '#2d3436';
        ctx.font = `bold ${this.titleSize}px "${this.titleFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(title, w / 2, h / 2 + 10);

        // Subtitle
        ctx.fillStyle = '#636e72';
        ctx.font = `500 ${this.subtitleSize * 1.1}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(subtitle, w / 2, h / 2 + 80);

        // Year and field
        ctx.fillStyle = colors.primary;
        ctx.font = `bold ${this.subtitleSize}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(`${year} | ${field}`, w / 2, h / 2 + 140);

        // Decorative circles
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.beginPath();
        ctx.arc(w * 0.2, h * 0.3, 50, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.beginPath();
        ctx.arc(w * 0.8, h * 0.7, 70, 0, Math.PI * 2);
        ctx.fill();
    }

    // Style: Geometric
    drawGeometric(ctx, w, h, title, subtitle, year, field, colors) {
        // Background
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, w, h);

        // Geometric shapes
        const shapes = [
            {x: w * 0.1, y: h * 0.1, size: 100, color: colors.primary, rotation: 0},
            {x: w * 0.85, y: h * 0.15, size: 80, color: colors.secondary, rotation: Math.PI / 4},
            {x: w * 0.15, y: h * 0.8, size: 120, color: colors.accent, rotation: Math.PI / 6},
            {x: w * 0.8, y: h * 0.75, size: 90, color: colors.primary, rotation: -Math.PI / 8}
        ];

        shapes.forEach(s => {
            ctx.save();
            ctx.translate(s.x, s.y);
            ctx.rotate(s.rotation);
            ctx.fillStyle = s.color + '40';
            ctx.fillRect(-s.size/2, -s.size/2, s.size, s.size);
            ctx.strokeStyle = s.color;
            ctx.lineWidth = 3;
            ctx.strokeRect(-s.size/2, -s.size/2, s.size, s.size);
            ctx.restore();
        });

        // Diagonal lines
        ctx.strokeStyle = colors.primary + '20';
        ctx.lineWidth = 2;
        for(let i = -h; i < w + h; i += 100) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + h, h);
            ctx.stroke();
        }

        // Title
        ctx.fillStyle = '#2d3436';
        ctx.font = `bold ${this.titleSize}px "${this.titleFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(title, w / 2, h / 2 - 20);

        // Subtitle
        ctx.fillStyle = '#636e72';
        ctx.font = `400 ${this.subtitleSize * 1.1}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(subtitle, w / 2, h / 2 + 60);

        // Year and field
        ctx.fillStyle = colors.primary;
        ctx.font = `500 ${this.subtitleSize}px "${this.subtitleFont}", sans-serif`;
        ctx.fillText(`${year} · ${field}`, w / 2, h / 2 + 120);

        // Accent line
        ctx.strokeStyle = colors.primary;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w / 2 - 150, h / 2 + 150);
        ctx.lineTo(w / 2 + 150, h / 2 + 150);
        ctx.stroke();
    }

    // Helper: Draw corner brackets
    drawCornerBrackets(ctx, w, h, color, size, width) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;

        const corners = [
            {x: 40, y: 40, dx: 1, dy: 1},
            {x: w - 40, y: 40, dx: -1, dy: 1},
            {x: 40, y: h - 40, dx: 1, dy: -1},
            {x: w - 40, y: h - 40, dx: -1, dy: -1}
        ];

        corners.forEach(c => {
            ctx.beginPath();
            ctx.moveTo(c.x, c.y + size * c.dy);
            ctx.lineTo(c.x, c.y);
            ctx.lineTo(c.x + size * c.dx, c.y);
            ctx.stroke();
        });
    }

    // Helper: Draw rounded rectangle
    roundRect(ctx, x, y, width, height, radius) {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.fill();
    }

    downloadImage() {
        if (!this.generatedImageUrl) return;

        const link = document.createElement('a');
        link.download = `portfolio-cover-${Date.now()}.png`;
        link.href = this.generatedImageUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioGenerator();
});
