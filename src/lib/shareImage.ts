import bottle from "../assets/scene/bottle.webp";
import headlands from "../assets/scene/headlands.webp";
import seal from "../assets/scene/seal.webp";
import ship from "../assets/scene/ship.webp";
import shoreline from "../assets/scene/shoreline.webp";
import sky from "../assets/scene/sky.webp";
import wavesFront from "../assets/scene/waves-front.webp";
import wavesMid from "../assets/scene/waves-mid.webp";
import { config } from "../config";
import { drawShareCard, SHARE_SIZE, type ShareCard } from "./shareCard";

const FILE_NAME = "fortune-compass-question.jpg";

async function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

/** Make sure the web fonts are ready, so the image never falls back to a default font. */
async function loadFonts(): Promise<void> {
  try {
    await Promise.all([
      document.fonts.load('500 60px "Cormorant Garamond"'),
      document.fonts.load('600 40px "Cormorant Garamond"'),
      document.fonts.load('italic 500 36px "Cormorant Garamond"'),
      document.fonts.load('600 34px "DM Sans"'),
      document.fonts.load('400 24px "DM Sans"'),
    ]);
  } catch {
    // Offline or blocked: the image uses the fallback fonts.
  }
}

export type QuestionImageContent = Omit<ShareCard, "title" | "host">;

/** Render the question to a JPEG (1080×1350, 4:5). */
export async function makeQuestionImage(content: QuestionImageContent): Promise<Blob> {
  const [, images] = await Promise.all([
    loadFonts(),
    Promise.all([sky, headlands, ship, wavesMid, wavesFront, shoreline, bottle, seal].map(loadImage)),
  ]);
  const [skyImg, headlandsImg, shipImg, wavesMidImg, wavesFrontImg, shorelineImg, bottleImg, sealImg] = images;

  const canvas = document.createElement("canvas");
  canvas.width = SHARE_SIZE.width;
  canvas.height = SHARE_SIZE.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser can't draw images.");

  drawShareCard(
    ctx,
    {
      sky: skyImg as HTMLImageElement,
      headlands: headlandsImg as HTMLImageElement,
      ship: shipImg as HTMLImageElement,
      wavesMid: wavesMidImg as HTMLImageElement,
      wavesFront: wavesFrontImg as HTMLImageElement,
      shoreline: shorelineImg as HTMLImageElement,
      bottle: bottleImg as HTMLImageElement,
      seal: sealImg as HTMLImageElement,
    },
    { ...content, title: config.siteName, host: config.siteUrl.replace(/^https?:\/\//, "") },
  );

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Couldn't create the image."))), "image/jpeg", 0.92),
  );
}

function download(blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = FILE_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/**
 * Open the phone's share sheet with the image attached (WhatsApp, Messages, …).
 * Where that isn't supported, save the image to the device instead.
 */
export async function deliverImage(blob: Blob): Promise<"shared" | "saved" | "cancelled"> {
  const file = new File([blob], FILE_NAME, { type: blob.type });
  if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: config.siteName });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
      // Any other failure: fall through to saving the file.
    }
  }
  download(blob);
  return "saved";
}
