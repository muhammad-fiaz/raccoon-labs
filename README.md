# Raccoon Labs - AI for Everyone, Everywhere

🦝 **Building AI for everyone, everywhere**

## About

Raccoon Labs is dedicated to developing lightweight, efficient AI models that can run on any device - from edge devices to cloud infrastructure. Our mission is to democratize access to powerful AI capabilities without compromising on performance or privacy.

## 🚀 Current Status: In Development

**This website is currently in development.** We're actively working on our AI models and will be releasing them soon. Stay tuned for updates!

## Features

- **Lightweight AI Models**: Optimized for edge computing and resource-constrained devices
- **Privacy-First**: Built with privacy in mind, enabling on-device processing
- **Open Source**: All models will be released under permissive open-source licenses
- **Cross-Platform**: Support for multiple platforms and deployment scenarios

## Project Structure

```
raccoon-labs.github.io/
├── index.html              # Homepage
├── about.html              # About Raccoon Labs
├── models.html             # AI Models showcase
├── features.html           # Product features
├── research.html           # Research and publications
├── contact.html            # Contact information
├── assets/
│   ├── css/               # Stylesheets
│   ├── js/                # JavaScript files
│   │   ├── common.js      # Common functionality
│   │   └── models.js      # Models data and functions
│   └── img/               # Images and assets
├── models/                 # Model documentation
├── privacy.html           # Privacy policy
├── terms.html             # Terms of service
├── cookies.html           # Cookie policy
└── README.md              # This file
```

## Technology Stack

- **Frontend**: HTML5, Tailwind CSS, JavaScript
- **Animations**: GSAP, Anime.js
- **Icons**: Lucide Icons
- **Deployment**: GitHub Pages

## Development

### Prerequisites

- Modern web browser
- Git
- Text editor (VS Code recommended)

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Raccoon-Labs/raccoon-labs.github.io.git
   cd raccoon-labs.github.io
   ```

2. Open `index.html` in your browser or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx serve .

   # Then visit http://localhost:8000
   ```

### Adding New Models

When new AI models are ready for release, add them to `assets/js/models.js`:

```javascript
const modelsData = [
    {
        id: "model-id",
        name: "Model Name",
        shortName: "Short Name",
        description: "Brief description",
        // ... other model properties
    }
    // ... more models
];
```

## Contributing

We welcome contributions! Please feel free to:

- Report bugs and issues
- Suggest new features
- Submit pull requests
- Improve documentation

## License

This website and its contents are © 2025 Raccoon Labs / Raccoon AI. All rights reserved.

## Contact

- **Website**: [raccoon-labs.github.io](https://raccoon-labs.github.io)
- **GitHub**: [Raccoon-Labs](https://github.com/Raccoon-Labs)
- **Hugging Face**: [RaccoonAi](https://huggingface.co/RaccoonAi)

---

*Built with ❤️ by the Raccoon Labs team*