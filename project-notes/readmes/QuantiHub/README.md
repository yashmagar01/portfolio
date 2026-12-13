# 🧮 QuantiHub

**Your All-in-One Calculator Toolkit**

[![Version](https://img.shields.io/badge/version-1.5.0-blue.svg)](https://github.com/yashmagar01/QuantiHub)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://reactjs.org/)

A modern, beautifully designed collection of **16 calculators and converters**
built with React, TypeScript, and Tailwind CSS. Perfect for everyday
calculations with real-time updates and dark mode support.

![QuantiHub Screenshot](https://github.com/yashmagar01/QuantiHub/raw/main/screenshot.png)

---

## ✨ Features

### 🔢 16 Powerful Calculators

| Category               | Calculators                                                               |
| ---------------------- | ------------------------------------------------------------------------- |
| **Currency & Finance** | Currency Converter (Live Rates), Simple Interest, Discount Calculator     |
| **Unit Conversion**    | Length, Weight, Temperature, Data Storage, Network Bandwidth              |
| **Time & Numbers**     | World Clock (DST-Aware), Roman Numerals, Number Base Converter            |
| **Specialized**        | BMI Calculator, Fuel Cost, Aspect Ratio, Percentage, Cooking Measurements |

### 🎨 Modern Design

- **Dark Mode** - System-aware with manual toggle
- **Responsive Layout** - Works beautifully on desktop and mobile
- **Real-time Updates** - Results appear as you type
- **Accessible** - WCAG 2.1 AA compliant with proper contrast and focus states

### 🔧 Technical Highlights

- **Live Currency Rates** - Fetches real-time exchange rates from API
- **DST-Aware Timezones** - Uses IANA timezone database for accuracy
- **Strict Validation** - Roman numerals reject malformed input like `IIII`
- **Smart Caching** - Exchange rates cached for 30 minutes
- **Zero Dependencies Issues** - Clean hook patterns with proper dependencies

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yashmagar01/QuantiHub.git

# Navigate to directory
cd QuantiHub

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
QuantiHub/
├── src/
│   ├── components/
│   │   ├── calculators/         # 16 calculator components
│   │   │   ├── CurrencyConverter.tsx
│   │   │   ├── BMICalculator.tsx
│   │   │   ├── TimeZoneConverter.tsx
│   │   │   └── ... (13 more)
│   │   ├── ThemeToggle.tsx      # Dark mode toggle
│   │   └── ui/                  # shadcn/ui components
│   ├── pages/
│   │   └── Index.tsx            # Main dashboard
│   ├── lib/
│   │   └── utils.ts             # Utility functions
│   └── index.css                # Global styles & design system
├── LOGIC_AUDIT_REPORT.md        # Technical audit
├── UI_AUDIT_REPORT.md           # Design audit
└── package.json
```

---

## 🧮 Calculators Overview

### 💱 Currency Converter

- Real-time exchange rates from ExchangeRate API
- 30+ currencies supported
- Cached results for performance
- Swap currencies with one click

### 🌍 World Clock

- 10 major cities worldwide
- Automatic Daylight Saving Time handling
- Updates every second
- Shows current UTC offset

### 🔢 Roman Numerals

- Converts numbers 1-3999 to Roman numerals
- Strict validation (rejects `IIII`, `VV`, etc.)
- Bidirectional conversion

### 📊 Data Storage

- Toggle between Binary (1024) and Decimal (1000) units
- Bits to Petabytes
- Proper KiB/KB labeling

### 🌡️ Temperature

- Celsius, Fahrenheit, Kelvin
- Quick reference points included

### ⚖️ Weight & Length

- Metric and Imperial units
- Real-time conversion

### 📐 Aspect Ratio

- Find height from width or vice versa
- Calculate ratio from dimensions
- Common ratio presets (16:9, 4:3, etc.)

### 🍳 Cooking Measurements

- Volume conversions (cups, ml, tbsp, etc.)
- Ingredient-specific weight conversion
- 9 common ingredients

---

## 🛠️ Tech Stack

| Technology       | Purpose           |
| ---------------- | ----------------- |
| **React 18**     | UI Framework      |
| **TypeScript**   | Type Safety       |
| **Vite**         | Build Tool        |
| **Tailwind CSS** | Styling           |
| **shadcn/ui**    | Component Library |
| **next-themes**  | Dark Mode         |
| **lucide-react** | Icons             |
| **React Router** | Navigation        |

---

## 📈 Version History

### v1.5.0 (December 2024) - Major Enhancement

- ✅ Complete UI redesign with modern flat design
- ✅ Dark mode implementation
- ✅ Live currency exchange rates (API integration)
- ✅ DST-aware timezone converter
- ✅ Strict Roman numeral validation
- ✅ Real-time calculations for all 16 calculators
- ✅ Mobile hamburger menu
- ✅ Binary/Decimal toggle for data storage
- ✅ Bytes/second units for network bandwidth
- ✅ Accessibility improvements (focus rings, contrast)

### v1.0.0 (May 2024) - Initial Release

- Basic calculator functionality
- 16 converters and calculators
- Simple gradient UI

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file
for details.

---

## 👨‍💻 Authors

Built with ❤️ by **Yash**, **Srushti**, and **Pranjal**

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [ExchangeRate-API](https://www.exchangerate-api.com/) for currency data
- [Lucide](https://lucide.dev/) for icons

---

**⭐ Star this repo if you found it useful!**
