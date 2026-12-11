import { Effect } from 'effect';
import { Mount } from 'effect/ui';
import type { Html } from 'effect/ui/html';

type Icon = { x: number; y: number; z: number; id: number };

type TargetRotation = {
  x: number;
  y: number;
  startX: number;
  startY: number;
  startTime: number;
  duration: number;
};

const ICON_SIZE = 44;
const RADIUS = 104;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function fibonacciSphere(count: number): Array<Icon> {
  const icons: Array<Icon> = [];
  const offset = 2 / count;
  const increment = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * increment;

    icons.push({
      x: Math.cos(phi) * r * RADIUS,
      y: y * RADIUS,
      z: Math.sin(phi) * r * RADIUS,
      id: i
    });
  }

  return icons;
}

function project(icon: Icon, rotation: { x: number; y: number }) {
  const cosX = Math.cos(rotation.x);
  const sinX = Math.sin(rotation.x);
  const cosY = Math.cos(rotation.y);
  const sinY = Math.sin(rotation.y);

  const rotatedX = icon.x * cosY - icon.z * sinY;
  const rotatedZ = icon.x * sinY + icon.z * cosY;
  const rotatedY = icon.y * cosX + rotatedZ * sinX;

  return { rotatedX, rotatedY, rotatedZ, scale: (rotatedZ + 210) / 310 };
}

// Draws the icons on a rotating sphere and lets the visitor drag it or
// click an icon to bring it to the front. Everything stops when the canvas
// leaves the page.
const AnimateIconCloud = Mount.make('AnimateIconCloud', {}, (canvas: HTMLCanvasElement) =>
  Effect.acquireRelease(
    Effect.sync(() => {
      const ctx = canvas.getContext('2d');
      const images = (canvas.dataset['images'] ?? '').split('\n').filter(Boolean);
      const icons = fibonacciSphere(images.length);
      const loaded = images.map(() => false);
      const iconCanvases = images.map((src, index) => {
        const offscreen = document.createElement('canvas');
        offscreen.width = ICON_SIZE;
        offscreen.height = ICON_SIZE;
        const offCtx = offscreen.getContext('2d');

        if (offCtx) {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.src = src;
          img.onload = () => {
            offCtx.clearRect(0, 0, ICON_SIZE, ICON_SIZE);
            offCtx.beginPath();
            offCtx.arc(22, 22, 22, 0, Math.PI * 2);
            offCtx.closePath();
            offCtx.clip();
            offCtx.drawImage(img, 0, 0, ICON_SIZE, ICON_SIZE);
            loaded[index] = true;
          };
        }

        return offscreen;
      });

      let rotation = { x: 0, y: 0 };
      let targetRotation: TargetRotation | null = null;
      let isDragging = false;
      let lastMousePos = { x: 0, y: 0 };
      let mousePos = { x: 0, y: 0 };
      let frameId = 0;

      const onMouseDown = (event: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        for (const icon of icons) {
          const { rotatedX, rotatedY, scale } = project(icon, rotation);
          const dx = x - (canvas.width / 2 + rotatedX);
          const dy = y - (canvas.height / 2 + rotatedY);
          const radius = 22 * scale;

          if (dx * dx + dy * dy < radius * radius) {
            const targetX = -Math.atan2(icon.y, Math.sqrt(icon.x * icon.x + icon.z * icon.z));
            const targetY = Math.atan2(icon.x, icon.z);
            const distance = Math.sqrt(
              Math.pow(targetX - rotation.x, 2) + Math.pow(targetY - rotation.y, 2)
            );

            targetRotation = {
              x: targetX,
              y: targetY,
              startX: rotation.x,
              startY: rotation.y,
              startTime: performance.now(),
              duration: Math.min(1800, Math.max(700, distance * 900))
            };
            return;
          }
        }

        isDragging = true;
        lastMousePos = { x: event.clientX, y: event.clientY };
      };

      const onMouseMove = (event: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mousePos = { x: event.clientX - rect.left, y: event.clientY - rect.top };

        if (!isDragging) return;

        rotation = {
          x: rotation.x + (event.clientY - lastMousePos.y) * 0.002,
          y: rotation.y + (event.clientX - lastMousePos.x) * 0.002
        };
        lastMousePos = { x: event.clientX, y: event.clientY };
      };

      const onMouseUp = () => {
        isDragging = false;
      };

      const animate = () => {
        if (!ctx) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY);
        const dx = mousePos.x - centerX;
        const dy = mousePos.y - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const speed = 0.0025 + (distance / maxDistance) * 0.008;

        if (targetRotation) {
          const progress = Math.min(
            1,
            (performance.now() - targetRotation.startTime) / targetRotation.duration
          );
          const eased = easeOutCubic(progress);

          rotation = {
            x: targetRotation.startX + (targetRotation.x - targetRotation.startX) * eased,
            y: targetRotation.startY + (targetRotation.y - targetRotation.startY) * eased
          };

          if (progress >= 1) targetRotation = null;
        } else if (!isDragging) {
          rotation = {
            x: rotation.x + (dy / canvas.height) * speed,
            y: rotation.y + (dx / canvas.width) * speed
          };
        }

        for (const icon of icons) {
          const { rotatedX, rotatedY, rotatedZ, scale } = project(icon, rotation);
          const opacity = Math.max(0.22, Math.min(1, (rotatedZ + 170) / 220));
          const imageCanvas = iconCanvases[icon.id];

          ctx.save();
          ctx.translate(centerX + rotatedX, centerY + rotatedY);
          ctx.scale(scale, scale);
          ctx.globalAlpha = opacity;

          if (imageCanvas && loaded[icon.id]) {
            ctx.drawImage(imageCanvas, -22, -22, ICON_SIZE, ICON_SIZE);
          }

          ctx.restore();
        }

        frameId = requestAnimationFrame(animate);
      };

      canvas.addEventListener('mousedown', onMouseDown);
      canvas.addEventListener('mousemove', onMouseMove);
      canvas.addEventListener('mouseup', onMouseUp);
      canvas.addEventListener('mouseleave', onMouseUp);
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        canvas.removeEventListener('mousedown', onMouseDown);
        canvas.removeEventListener('mousemove', onMouseMove);
        canvas.removeEventListener('mouseup', onMouseUp);
        canvas.removeEventListener('mouseleave', onMouseUp);
      };
    }),
    (dispose) => Effect.sync(dispose)
  ).pipe(Effect.andThen(Effect.never))
);

// An interactive 3D cloud of icon images.
export function IconCloud<M>(
  h: Html.H<M>,
  options: { readonly images: ReadonlyArray<string>; readonly class?: string }
) {
  return h.canvas
    .attrs({
      width: '420',
      height: '420',
      'aria-label': 'Interactive 3D icon cloud',
      'data-images': options.images.join('\n')
    })
    .class(options.class ?? '')
    .onMount(AnimateIconCloud());
}
