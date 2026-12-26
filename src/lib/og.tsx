import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { ImageResponse } from "next/og";

// Share images (Open Graph / X cards). Generated once at build time.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const asset = (file: string) =>
  readFile(join(process.cwd(), "src/assets", file));
const publicCover = (file: string) =>
  readFile(join(process.cwd(), "public/covers", file));
const jpeg = async (file: Promise<Buffer>) =>
  `data:image/jpeg;base64,${(await file).toString("base64")}`;

type Options = {
  title: string;
  subtitle: string;
  /** Book cover paths such as /covers/name.jpg. One cover replaces the headshot; several sit in a row. */
  covers?: string[];
};

export async function ogImage({ title, subtitle, covers = [] }: Options) {
  const [regular, semibold, headshot, images] = await Promise.all([
    asset("inter-400.ttf"),
    asset("inter-600.ttf"),
    jpeg(asset("headshot.jpg")),
    Promise.all(covers.map((c) => jpeg(publicCover(basename(c))))),
  ]);
  const row = images.length > 1;

  const text = (
    <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
      <div
        style={{
          fontSize: row ? 60 : 68,
          fontWeight: 600,
          letterSpacing: -2,
          lineHeight: 1.1,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 30,
          color: "#525252",
          marginTop: row ? 14 : 24,
          lineHeight: 1.4,
        }}
      >
        {subtitle}
      </div>
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#171717",
          fontFamily: "Inter",
          padding: "64px 72px 48px",
        }}
      >
        {row ? (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex" }}>{text}</div>
            <div style={{ display: "flex", gap: 28, marginTop: 36 }}>
              {images.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
                <img key={i} src={src} width={178} height={276} style={{ objectFit: "cover", borderRadius: 4, border: "1px solid #d4d4d4" }} />
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 64 }}>
            {text}
            {images[0] ? (
              // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
              <img src={images[0]} width={284} height={440} style={{ objectFit: "cover", borderRadius: 6, border: "1px solid #d4d4d4" }} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
              <img src={headshot} width={280} height={280} style={{ borderRadius: 140 }} />
            )}
          </div>
        )}
        <div style={{ display: "flex", fontSize: 24, color: "#737373" }}>
          danthomson.co.uk
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
