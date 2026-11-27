import os
from flask import Flask
from flask_cors import CORS
from config import Config
from nlc_system.models import db
from nlc_system.routes.main import main_bp
from nlc_system.routes.hr import hr_bp
from nlc_system.routes.verifier import verifier_bp
from nlc_system.routes.candidate import candidate_bp
from nlc_system.routes.auth import auth_bp
from nlc_system.sample_data import seed_sample_data

def create_app():
    app = Flask(__name__, template_folder='templates', static_folder='static')
    app.config.from_object(Config)

    CORS(app)
    db.init_app(app)

    # Register Blueprints
    app.register_blueprint(main_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(hr_bp)
    app.register_blueprint(verifier_bp)
    app.register_blueprint(candidate_bp)

    # Ensure upload, QR, and PDF folders exist
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    os.makedirs(app.config['QR_FOLDER'], exist_ok=True)
    os.makedirs(app.config['PDF_FOLDER'], exist_ok=True)

    # Seed initial database
    seed_sample_data(app)

    return app

app = create_app()

if __name__ == '__main__':
    print("Starting Intelligent Employment Reference System (UK NLC Project)...")
    print("Serving portals on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True, use_reloader=False)
