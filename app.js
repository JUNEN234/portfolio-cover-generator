// Portfolio Cover Generator
// Powered by Pollinations.ai Free Image Generation API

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
            card.addEventListener('click', (e) => {
                document.querySelectorAll('.style-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.currentStyle = card.dataset.style;
            });
        });

        // Color preset selection
        document.querySelectorAll('.color-preset').forEach(preset => {
            preset.addEventListener('click', (e) => {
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

    // Get dimensions based on ratio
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

    // Generate prompt based on style and inputs
    generatePrompt() {
        const title = document.getElementById('titleInput').value || 'Portfolio';
        const subtitle = document.getElementById('subtitleInput').value || '2024';
        const year = document.getElementById('yearInput').value || '2024';
        const field = document.getElementById('fieldInput').value || 'Designer';

        const colorSchemes = {
            neon: 'neon blue pink purple',
            warm: 'warm orange yellow coral',
            cool: 'cool purple lavender pink',
            nature: 'teal green blue nature',
            mono: 'black white gray monochrome',
            sunset: 'sunset rose gold coral'
        };

        const colorDesc = colorSchemes[this.currentColors] || colorSchemes.neon;

        const stylePrompts = {
            cyberpunk: `Cyberpunk portfolio cover, ${title}, ${subtitle}, ${year}, ${field}, futuristic, neon glow, digital grid, ${colorDesc}, dark background, high quality`,

            minimal: `Minimalist portfolio cover, ${title}, ${subtitle}, ${year}, ${field}, clean white, simple typography, ${colorDesc}, professional design`,

            gradient3d: `3D gradient portfolio cover, ${title}, ${subtitle}, ${year}, ${field}, soft spheres, glass effect, ${colorDesc}, modern abstract`,

            japanese: `Japanese graphic design portfolio, ${title}, ${subtitle}, ${year}, ${field}, traditional modern, vertical text, ${colorDesc}, minimalist`,

            retro: `Retro 80s portfolio cover, ${title}, ${subtitle}, ${year}, ${field}, vintage aesthetic, ${colorDesc}, synthwave style`,

            dark: `Dark luxury portfolio cover, ${title}, ${subtitle}, ${year}, ${field}, black background, elegant, ${colorDesc}, premium`,

            cartoon: `Cartoon portfolio cover, ${title}, ${subtitle}, ${year}, ${field}, cute illustration, fun, ${colorDesc}, playful`,

            geometric: `Geometric abstract portfolio, ${title}, ${subtitle}, ${year}, ${field}, bold shapes, ${colorDesc}, Bauhaus style`
        };

        return stylePrompts[this.currentStyle] || stylePrompts.cyberpunk;
    }

    // Get negative prompt to avoid unwanted elements
    getNegativePrompt() {
        return 'low quality, blurry, distorted text, watermark, signature, cropped, out of frame, worst quality, jpeg artifacts, ugly, duplicate, morbid, mutilated, extra fingers, mutated hands, poorly drawn hands, poorly drawn face, mutation, deformed, extra limbs, extra arms, extra legs, malformed limbs, fused fingers, too many fingers, long neck, cross-eyed, polar lowres, bad face, cloned face, normal quality, username, bad feet, obese, bad proportions, missing tail, bad anatomy, extra digit, fewer digits';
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
            const prompt = this.generatePrompt();
            const dims = this.getDimensions();

            // Use Pollinations.ai free API
            const encodedPrompt = encodeURIComponent(prompt);
            
            // Build the URL with parameters - use smaller size for faster loading
            const seed = Math.floor(Math.random() * 1000000);
            const width = Math.min(dims.width, 1024);
            const height = Math.min(dims.height, 1024);
            const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&nologo=true&seed=${seed}&enhance=false`;

            console.log('Image URL:', imageUrl);

            // Set the image source directly and wait for load
            this.generatedImageUrl = imageUrl;
            generatedImage.src = imageUrl;

            // Wait for image to load
            await new Promise((resolve, reject) => {
                const onLoad = () => {
                    generatedImage.removeEventListener('load', onLoad);
                    generatedImage.removeEventListener('error', onError);
                    resolve();
                };
                const onError = () => {
                    generatedImage.removeEventListener('load', onLoad);
                    generatedImage.removeEventListener('error', onError);
                    reject(new Error('图片加载失败'));
                };
                
                generatedImage.addEventListener('load', onLoad);
                generatedImage.addEventListener('error', onError);
                
                // Timeout after 60 seconds
                setTimeout(() => {
                    generatedImage.removeEventListener('load', onLoad);
                    generatedImage.removeEventListener('error', onError);
                    reject(new Error('生成超时'));
                }, 60000);
            });

            // Success - display the image
            generatedImage.style.display = 'block';
            loadingOverlay.style.display = 'none';
            previewActions.style.display = 'flex';

            // Reset button
            generateBtn.disabled = false;
            generateBtn.innerHTML = '<span class="btn-icon">✨</span> 生成封面';

        } catch (error) {
            console.error('Generation failed:', error);
            
            // Show error state with retry button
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

    async downloadImage() {
        if (!this.generatedImageUrl) return;

        try {
            const response = await fetch(this.generatedImageUrl);
            const blob = await response.blob();
            
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            
            const title = document.getElementById('titleInput').value || 'portfolio';
            const style = this.currentStyle;
            a.download = `portfolio-cover-${title}-${style}-${Date.now()}.png`;
            
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            alert('下载失败，请右键点击图片保存');
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioGenerator();
});
