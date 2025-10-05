# MPGA - Make Pluto Great Again
## Exoplanet Discovery Web Application

A beautiful Flask web application for exoplanet discovery using machine learning and NASA's open-source datasets. Features a stunning dark blue space theme with warm orange and beige accents.

### Features

- 🌌 **Stunning Space Theme** - Dark blue gradient background with animated stars
- 🎨 **Warm Color Palette** - Orange (#FF8C42) and beige (#F5E6D3) accents
- ✨ **Smooth Animations** - Fade-ins, slide-ups, floating effects, and interactive elements
- 🌟 **Interactive UI** - Vanilla JavaScript with hover effects and transitions
- 📱 **Mobile Responsive** - Beautiful on all devices with adaptive navigation
- ☁️ **Cloud Ready** - Configured for Google Cloud Run deployment

### Project Structure

```
simple-web-app/
├── app.py                  # Flask application
├── requirements.txt        # Python dependencies
├── Dockerfile             # Container configuration
├── cloudbuild.yaml        # Cloud Build configuration
├── templates/
│   ├── base.html          # Base template
│   ├── home.html          # Home page
│   ├── contact.html       # Contact page
│   └── fun_facts.html     # Fun facts page
└── static/
    ├── css/
    │   └── style.css      # Main stylesheet
    ├── js/
    │   ├── main.js        # Main JavaScript
    │   └── contact.js     # Contact form handling
    └── images/
        └── MPGA.png       # Logo (add your logo here)
```

### Local Development

#### Quick Start (Windows)
```bash
run.bat
```

#### Quick Start (Mac/Linux)
```bash
chmod +x run.sh
./run.sh
```

#### Manual Setup
1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the application:**
   ```bash
   python app.py
   ```

3. **Open browser:**
   Navigate to `http://localhost:8080`

**Important:** Add your `MPGA.png` logo to `static/images/` directory before running.

### Deploy to Google Cloud Run

#### Prerequisites
- Google Cloud Platform account
- gcloud CLI installed and configured
- GitHub repository connected to Cloud Build

#### Deployment Steps

1. **Enable required APIs:**
   ```bash
   gcloud services enable cloudbuild.googleapis.com run.googleapis.com
   ```

2. **Set up Cloud Build trigger:**
   - Go to Cloud Build > Triggers in Google Cloud Console
   - Connect your GitHub repository
   - Create a trigger that runs on push to main branch
   - Use the included `cloudbuild.yaml` configuration

3. **Manual deployment (alternative):**
   ```bash
   gcloud builds submit --config cloudbuild.yaml
   ```

4. **Access your app:**
   Your app will be available at: `https://mpga-webapp-[hash]-uc.a.run.app`

### About the Project

This web application is designed to support exoplanet discovery initiatives using data from:
- **NASA Kepler Mission** - 530k+ light curves
- **K2 Mission** - 400k+ targeted campaigns
- **TESS** (Transiting Exoplanet Survey Satellite) - 1.2M+ near-total sky coverage

The platform will integrate machine learning models to automatically classify exoplanet candidates from transit method data, achieving 95%+ precision in detection.

### Design & Color Palette

**Primary Colors:**
- Primary Orange: `#FF8C42`
- Secondary Orange: `#F4A261`
- Accent: `#E76F51`

**Neutrals:**
- Beige Light: `#F5E6D3`
- Beige Medium: `#E8D5C4`

**Background:**
- Deep Space: `#000814`
- Dark Blue: `#0A1128`
- Darker Blue: `#001F54`
- Space Blue: `#034078`

### Technology Stack

- **Backend:** Flask (Python)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Deployment:** Docker, Google Cloud Run
- **CI/CD:** Google Cloud Build + GitHub

### Future Enhancements

- [ ] Machine learning model integration
- [ ] Data upload and processing interface
- [ ] Real-time exoplanet classification
- [ ] Interactive data visualization
- [ ] User authentication
- [ ] Database integration for results storage

### License

This project is open source and available for educational and research purposes.

### Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

---

**Make Pluto Great Again!** 🪐✨
