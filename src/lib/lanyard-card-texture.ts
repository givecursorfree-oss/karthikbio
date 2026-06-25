import * as THREE from 'three';

export interface LanyardCardOptions {
    name: string;
    title: string;
    email?: string;
    photoUrl?: string;
    width?: number;
    height?: number;
}

/** Matches card.glb face aspect (CuboidCollider 0.8 × 1.125). */
export const LANYARD_CARD_ASPECT = 0.8 / 1.125;

/** Native aspect of the uploaded ID artwork (632×1024). */
export const LANYARD_CARD_IMAGE_ASPECT = 632 / 1024;

export const LANYARD_CARD_IMAGE_PATH = '/lanyard/my-id.png';

/** Resolve public folder assets (supports optional base path on deploy). */
export function resolveLanyardAsset(path: string): string {
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    return `${base}${normalized}`;
}

export function createFittedCardTextureFromImage(
    img: HTMLImageElement | ImageBitmap,
    width = 1024
): THREE.CanvasTexture {
    const imageWidth = 'naturalWidth' in img ? img.naturalWidth : img.width;
    const imageHeight = 'naturalHeight' in img ? img.naturalHeight : img.height;

    const height = Math.round(width / LANYARD_CARD_ASPECT);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        throw new Error('Could not create lanyard card canvas context');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Cover-fill the card face: no inset, no letterboxing — artwork fills edge to edge.
    const scale = Math.max(width / imageWidth, height / imageHeight);
    const drawW = imageWidth * scale;
    const drawH = imageHeight * scale;
    const x = (width - drawW) / 2;
    const y = (height - drawH) / 2;
    ctx.drawImage(img, x, y, drawW, drawH);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.flipY = false;
    texture.needsUpdate = true;
    return texture;
}

export async function fitLanyardCardImageTexture(
    imageUrl: string,
    width = 1024
): Promise<THREE.CanvasTexture> {
    const img = await loadImage(resolveLanyardAsset(imageUrl));
    if (!img) {
        throw new Error(`Could not load lanyard card image: ${imageUrl}`);
    }

    const texture = createFittedCardTextureFromImage(img, width);
    texture.anisotropy = 16;
    return texture;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}

function drawInitials(
    ctx: CanvasRenderingContext2D,
    name: string,
    x: number,
    y: number,
    size: number
): void {
    const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');

    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(x, y, size, size);

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.floor(size * 0.38)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials || '?', x + size / 2, y + size / 2);
}

function wrapText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
): number {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        if (ctx.measureText(testLine).width > maxWidth && i > 0) {
            ctx.fillText(line.trim(), x, currentY);
            line = words[i] + ' ';
            currentY += lineHeight;
        } else {
            line = testLine;
        }
    }

    ctx.fillText(line.trim(), x, currentY);
    return currentY;
}

export async function createLanyardCardTexture({
    name,
    title,
    email,
    photoUrl,
    width = 1024,
    height = 1536,
}: LanyardCardOptions): Promise<THREE.CanvasTexture> {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        throw new Error('Could not create lanyard card canvas context');
    }

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#0f0f1a');
    gradient.addColorStop(0.45, '#151528');
    gradient.addColorStop(1, '#1c1c35');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(99, 102, 241, 0.9)';
    ctx.fillRect(0, 0, width, 18);

    const photoSize = Math.floor(width * 0.62);
    const photoX = (width - photoSize) / 2;
    const photoY = Math.floor(height * 0.1);

    ctx.save();
    roundRect(ctx, photoX, photoY, photoSize, photoSize, 36);
    ctx.clip();

    const photo = photoUrl ? await loadImage(photoUrl) : null;
    if (photo) {
        const scale = Math.max(photoSize / photo.width, photoSize / photo.height);
        const drawW = photo.width * scale;
        const drawH = photo.height * scale;
        ctx.drawImage(
            photo,
            photoX + (photoSize - drawW) / 2,
            photoY + (photoSize - drawH) / 2,
            drawW,
            drawH
        );
    } else {
        drawInitials(ctx, name, photoX, photoY, photoSize);
    }
    ctx.restore();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 4;
    roundRect(ctx, photoX, photoY, photoSize, photoSize, 36);
    ctx.stroke();

    const textX = width * 0.08;
    const textMaxWidth = width * 0.84;
    let textY = photoY + photoSize + 72;

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.floor(width * 0.075)}px system-ui, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    textY = wrapText(ctx, name, textX, textY, textMaxWidth, Math.floor(width * 0.09)) + 28;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.font = `500 ${Math.floor(width * 0.038)}px system-ui, sans-serif`;
    textY = wrapText(ctx, title, textX, textY, textMaxWidth, Math.floor(width * 0.05)) + 20;

    if (email) {
        ctx.fillStyle = 'rgba(129, 140, 248, 0.95)';
        ctx.font = `500 ${Math.floor(width * 0.032)}px system-ui, sans-serif`;
        wrapText(ctx, email, textX, textY, textMaxWidth, Math.floor(width * 0.045));
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(textX, height - 120, textMaxWidth, 2);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.font = `600 ${Math.floor(width * 0.028)}px system-ui, sans-serif`;
    ctx.fillText('PORTFOLIO ACCESS ID', textX, height - 88);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
}

function roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}
