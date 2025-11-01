# 🎯 QR Code Generator

A modern, responsive web application built with React and Vite for generating and downloading QR codes instantly. Create QR codes from any text, URL, or data with customizable sizes.

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.12-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- **Instant QR Code Generation** - Generate QR codes in real-time from any input data
- **Customizable Size** - Adjust QR code dimensions to fit your needs
- **Download Support** - Download generated QR codes as PNG images
- **Responsive Design** - Fully responsive UI that works on desktop, tablet, and mobile devices
- **Modern UI** - Beautiful, clean interface built with Tailwind CSS
- **Fast & Lightweight** - Built with Vite for optimal performance
- **External API Integration** - Uses QR Server API for reliable QR code generation

## 🚀 Tech Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.2
- **Styling**: Tailwind CSS 4.1.12
- **Routing**: React Router DOM 7.8.1
- **Code Quality**: ESLint
- **Language**: JavaScript (ES6+)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/qrcode-gen.git
   cd qrcode-gen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📖 Usage

### Generating a QR Code

1. Enter the data you want to encode (text, URL, email, etc.) in the "Qr Data" input field
2. Specify the desired size (in pixels) for the QR code in the "Qr Size" input field (e.g., 200, 300, 500)
3. Click the **"Generate Qr"** button
4. Your QR code will appear on the screen

### Downloading a QR Code

1. After generating a QR code, click the **"Download Qr"** button
2. The QR code will be downloaded as `Qr.png` to your device

### Example Inputs

- **URL**: `https://www.example.com`
- **Text**: `Hello, World!`
- **Email**: `mailto:contact@example.com`
- **Phone**: `tel:+1234567890`
- **WiFi**: `WIFI:T:WPA;S:MyNetwork;P:MyPassword;`

## 🏗️ Project Structure

```
qrcode-gen/
├── public/                 # Static assets
│   └── vite.svg
├── src/
│   ├── assets/            # Images and media files
│   │   ├── 2.jpg
│   │   ├── Qr.png
│   │   └── react.svg
│   ├── Components/        # React components
│   │   └── QrCode.jsx     # Alternative QR code component
│   ├── App.jsx            # Main application component
│   ├── Qr.jsx             # Primary QR generator component
│   ├── main.jsx           # Application entry point
│   ├── App.css            # Application styles
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Project dependencies
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

## 🔌 API Reference

This application uses the [QR Server API](https://goqr.me/api/) for QR code generation:

```
https://api.qrserver.com/v1/create-qr-code/?size={size}x{size}&data={data}
```

### Parameters

- `size`: The size of the QR code in pixels (e.g., 200, 300, 500)
- `data`: The data to encode (URL-encoded)

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎨 Features in Development

- [ ] Multiple QR code formats (SVG, EPS)
- [ ] Color customization
- [ ] Error correction levels
- [ ] Batch QR code generation
- [ ] QR code scanning capability
- [ ] History of generated QR codes

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Jai**

Designed and developed with ❤️

## 🙏 Acknowledgments

- [QR Server API](https://goqr.me/api/) for providing the QR code generation service
- [React](https://react.dev/) team for the amazing framework
- [Vite](https://vitejs.dev/) for the fast build tool
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

⭐ If you found this project helpful, please consider giving it a star!
