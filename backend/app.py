from flask import Flask
from config import Config
from extensions import db, migrate, login_manager
from routes.auth import auth_bp
from routes.user import user_bp  
from models import User
from routes.sentiment import sentiment_bp
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Init extensions
    db.init_app(app)
    migrate.init_app(app, db)
    login_manager.init_app(app)

    # Blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(user_bp)   
    
    CORS(app)
    # Default route
    @app.route("/")
    def home():
        return {"message": "Flask backend is running 🚀"}

    app.register_blueprint(sentiment_bp, url_prefix="/sentiment")
    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)