module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "transparent",
        "medical-blue": "#eaf2ff",
        "medical-green": "#3bc6b8",
        "soft-gray": "rgba(255, 255, 255, 0.35)",
        "text-primary": "#1c1c1e",
        "text-muted": "#8e8e93",
        "ios-blue": "#0a84ff"
      },
      boxShadow: {
        card: "0 14px 36px rgba(15, 23, 42, 0.08)"
      },
      borderRadius: {
        xl: "18px"
      },
      fontFamily: {
        sans: [
          "Inter",
          "Roboto",
          "SF Pro Text",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};
