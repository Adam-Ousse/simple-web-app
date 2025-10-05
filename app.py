from flask import Flask, render_template, request, jsonify
import os

app = Flask(__name__)

@app.route('/')
def home():
    """Home page with project overview"""
    return render_template('home.html')

@app.route('/contact')
def contact():
    """Contact page"""
    return render_template('contact.html')

@app.route('/fun-facts')
def fun_facts():
    """Fun facts about exoplanets and Pluto"""
    return render_template('fun_facts.html')

@app.route('/api/contact', methods=['POST'])
def submit_contact():
    """Handle contact form submissions"""
    data = request.get_json()
    # For now, just return success. In production, you'd save to database or send email
    return jsonify({
        'success': True,
        'message': 'Thank you for your message! We will get back to you soon.'
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))
    app.run(host='0.0.0.0', port=port, debug=True)
