import json
import os
from flask import Flask, abort, redirect, render_template, url_for

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROFILE_PATH = os.path.join(BASE_DIR, "profile.json")


def load_profile():
    """Load portfolio profile data from profile.json."""
    with open(PROFILE_PATH, "r", encoding="utf-8") as file:
        return json.load(file)


def get_project(project_slug):
    """Return a project matching the requested slug."""
    profile = load_profile()

    for project in profile.get("projects", []):
        if project.get("slug") == project_slug:
            return project

    return None


@app.route("/")
def index():
    profile = load_profile()
    return render_template("index.html", profile=profile)


@app.route("/services")
def services():
    profile = load_profile()
    return render_template("services.html", profile=profile)


@app.route("/projects")
def projects():
    profile = load_profile()
    return render_template("projects.html", profile=profile)


@app.route("/projects/<project_slug>")
def project_detail(project_slug):
    profile = load_profile()
    project = get_project(project_slug)

    if project is None:
        abort(404)

    return render_template(
        "project_detail.html",
        profile=profile,
        project=project
    )


@app.route("/experience")
def experience():
    profile = load_profile()
    return render_template("experience.html", profile=profile)


@app.route("/contact")
def contact():
    profile = load_profile()
    return render_template("contact.html", profile=profile)


# Backward-compatible routes for existing website links.
@app.route("/architecture")
def old_architecture():
    return redirect(url_for("projects"), code=301)


@app.route("/clients")
def old_clients():
    return redirect(url_for("experience"), code=301)


@app.route("/hire")
def old_hire():
    return redirect(url_for("contact"), code=301)


@app.errorhandler(404)
def page_not_found(error):
    return render_template("404.html"), 404


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=os.environ.get("FLASK_DEBUG") == "1"
    )