from flask import Flask, request, jsonify, render_template
import json
import os
from datetime import datetime
from flask import send_from_directory

app = Flask(__name__, template_folder='templates', static_folder='static')

# Load product data
with open(os.path.join("static", "data", "product_data.json"), "r") as f:
    PRODUCT_DATA = json.load(f)

# ----------- NEW: Load History File -----------
HISTORY_FILE = os.path.join("static", "data", "history.json")

# Create history file if not exists
if not os.path.exists(HISTORY_FILE):
    with open(HISTORY_FILE, "w") as f:
        json.dump([], f)

# Helper: Save product scan to history
def save_history(barcode):
    with open(HISTORY_FILE, "r") as f:
        history = json.load(f)

    item = PRODUCT_DATA.get(barcode)
    if item:
        history.append({
            "barcode": barcode,
            "name": item["name"],
            "plastic": item["plastic_content"],
            "co2": item["carbon_footprint"],
            "recycle": item["recyclability"],
            "image": item["image"],
            "date": datetime.now().strftime("%d %b %Y")
        })

        with open(HISTORY_FILE, "w") as f:
            json.dump(history, f, indent=4)


# ------------------- ROUTES ---------------------

@app.route('/')
def index():
    return render_template('input.html')

@app.route("/profile")
def profile():
    return render_template("profile.html")

@app.route("/menu")
def menu():
    return render_template("menu.html")

@app.route("/history")
def history():
    # NEW: Load the history list and send to template
    with open(HISTORY_FILE, "r") as f:
        history_items = json.load(f)

    return render_template("history.html", history=history_items)

@app.route("/rewards")
def rewards():
    return render_template("rewards.html")

@app.route("/aichat")
def aichat():
    return render_template("aichat.html")

@app.route("/help")
def help_page():
    return render_template("help.html")

@app.route("/logout")
def logout():
    return render_template("logout.html")

@app.route("/clear_history", methods=["POST"])
def clear_history():
    with open(HISTORY_FILE, "w") as f:
        json.dump([], f)
    return jsonify({"status": "cleared"})

# ------------------- SCAN ENDPOINT ---------------------
@app.route("/global")
def global_page():
    return render_template("global.html")

@app.route("/api/country_scores")
def api_country_scores():
    # returns JSON mapping of ISO -> data
    with open(os.path.join("static", "data", "country_scores.json")) as f:
        return app.response_class(f.read(), mimetype='application/json')
@app.route('/scan', methods=['POST'])
def scan():
    barcode = request.json.get("barcode")
    product = PRODUCT_DATA.get(barcode)

    if product:
        # NEW: Save scan in history
        save_history(barcode)
        return jsonify({"redirect": f"/output/{barcode}"})
    else:
        return jsonify({"error": "Product not found"}), 404
@app.route("/api/country/<iso>")
def api_country(iso):
    iso = iso.upper()
    with open(os.path.join("static","data","country_scores.json")) as f:
        data = json.load(f)
    item = data.get(iso)
    if item:
        return jsonify(item)
    return jsonify({"error":"not found"}),404


# ----------------- OUTPUT PAGE ---------------------

@app.route("/output/<barcode>")
def show_output(barcode):
    product = PRODUCT_DATA.get(barcode)
    if not product:
        return "Product not found", 404

    plastic = int(product["plastic_content"].replace("%", ""))
    recycle = int(product["recyclability"].replace("%", ""))

    # --------------------------
    # Expert-level sustainability advice
    # --------------------------

    if plastic >= 70 and recycle <= 40:
        tip = (
            "⚠️ This product uses high plastic and has poor recyclability. Reduce consumption wherever possible. "
            "Look for glass, tin, or biodegradable packaging alternatives. "
            "If you must buy, wash → dry → crush the item before disposal to reduce microplastic release and landfill volume."
        )

    elif plastic >= 70 and recycle > 40:
        tip = (
            "🔁 High plastic use but still recyclable. Rinse thoroughly to avoid contaminating other recyclables. "
            "Avoid exposure to sunlight as it speeds up microplastic breakdown. "
            "Check if your local municipality accepts this specific grade of plastic."
        )

    elif plastic < 70 and recycle <= 40:
        tip = (
            "⚠️ Moderate plastic but low recyclability. Prefer refill packs or buy in bulk to cut plastic intensity. "
            "Do not burn or mix with wet waste — this releases toxic fumes. "
            "Look for brands offering EPR (Extended Producer Responsibility) take-back programs."
        )

    elif recycle >= 70:
        tip = (
            "♻️ This is a highly recyclable product. Clean, dry, and flatten the packaging to improve recycling yields. "
            "You can prefer this product over similar items with non-recyclable multilayer packaging."
        )

    else:
        tip = (
            "ℹ️ This product has moderate environmental impact. Practice proper segregation: wash, dry, and recycle. "
            "If alternatives with biodegradable, compostable, or low-carbon packaging exist, consider switching."
        )

    # --------------------------
    # Render page
    # --------------------------
    return render_template("output.html", product=product, tip=tip)




if __name__ == "__main__":
    app.run(debug=True)
