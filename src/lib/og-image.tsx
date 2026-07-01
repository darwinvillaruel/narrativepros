export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

export function OgImageTemplate() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(135deg, #0b1c33 0%, #060e1c 100%)",
        color: "#faf8f3",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: "#dcb96a",
        }}
      >
        Speech &amp; Communication Coaching
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 28,
          fontSize: 72,
          fontWeight: 600,
          lineHeight: 1.1,
          maxWidth: 900,
        }}
      >
        The coaching engine behind confident communicators
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 40,
          fontSize: 34,
          fontWeight: 600,
        }}
      >
        Narrative<span style={{ color: "#dcb96a" }}>Pros</span>
      </div>
    </div>
  );
}
