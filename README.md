# 🌍 Sustaina Scan

> Scan any product barcode to instantly understand its environmental impact and make smarter, eco-friendly choices.

---

## 🚧 Project Status

⚡ This project is **actively under development**.
New features, improved accuracy, and AI-based enhancements are continuously being added.

---

## 📌 Problem Statement

Most consumers have **zero visibility into the environmental impact** of the products they use daily.

* People don’t know:

  * How much plastic a product contains
  * Whether it is recyclable
  * Its carbon footprint

This leads to **unconscious consumption and increased environmental damage**.

---

## 💡 Solution

Sustaina Scan provides a **real-time product analysis system** using barcode scanning.

* Scan a product
* Get instant eco insights
* Receive actionable sustainability tips

It bridges the gap between **consumer awareness and responsible decision-making**.

---

## ⚙️ Features

* 📷 Barcode scanning using camera (real-time detection)
* 📊 Environmental analysis (plastic %, recyclability, carbon footprint)
* 🧠 Smart sustainability tips based on rule-based logic
* 📁 Scan history tracking
* 🌍 Global Eco Navigation (interactive map with country insights)
* 📤 Export eco data (CSV)

---

## 🧠 How It Works

1. User scans a product barcode
2. System checks local database
3. If not found → fetches data via external API
4. Environmental metrics are estimated using logic
5. Smart sustainability tips are generated
6. Output is displayed and stored in history

---

## 📂 Project Structure

```
Sustaina_Scan/
├── static/
│   ├── css/
│   ├── js/
│   ├── data/
│   └── product_images/
├── templates/
├── scan.py
├── requirements.txt
└── README.md
```

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **Backend:** Python (Flask)
* **Libraries:**

  * QuaggaJS (barcode scanning)
  * Leaflet.js (map visualization)
* **Data Handling:** JSON
* **APIs:** Open Food Facts API

---

## 🚀 Installation

```bash
git clone https://github.com/shashankchetty2005-code/Sustaina-Scan.git
cd Sustaina-Scan
pip install -r requirements.txt
```

---

## ▶️ Usage

```bash
python scan.py
```

Open in browser:

```
http://127.0.0.1:5000
```

---

## 🎯 Results / Output

Users get:

* 📦 Product environmental data
* ♻️ Recycling recommendations
* ⚠️ Sustainability warnings
* 📊 Eco-awareness insights

---

## ⚠️ Limitations

* Not all barcodes are available in the database
* External API provides limited environmental data
* Eco metrics are partially estimated (rule-based)
* Requires internet for API-based lookup

---

## 🔮 Future Improvements

* 🤖 AI-based eco score prediction model
* 📈 Accurate carbon footprint estimation
* 🧾 Large-scale product database integration
* 📱 Mobile app version
* 🧠 Personalized sustainability recommendations

---

## 👤 Author

Shashank Chetty
GitHub: https://github.com/shashankchetty2005-code
