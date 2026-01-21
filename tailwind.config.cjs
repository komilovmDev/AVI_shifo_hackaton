module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#f7fafc",
        "medical-blue": "#e6f2ff",
        "medical-green": "#2bb673",
        "soft-gray": "#edf1f5",
        "text-primary": "#1f2937",
        "text-muted": "#6b7280"
      },
      boxShadow: {
        card: "0 10px 30px rgba(15, 23, 42, 0.08)"
      },
      borderRadius: {
        xl: "16px"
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
