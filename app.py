from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/projects')
def projects():
    projects_list = [
        {
            "title": "Straight to Your Dream Home",
            "description": "Straight to Your Dream Home Platform is a user-friendly website designed to simplify the process of listing, selling, and buying properties such as apartments, villas, and houses.",
            "images": ["css/images/pr1.png", "css/images/pr2.png", "css/images/pr3.png"],
            "link": "http://localhost/Straight_To_Your_Dream_Home/"
        },
        {
            "title": "My Private Diary",
            "description": "My Private Diary is a personalized, secure, and user-centric digital diary platform designed to help individuals record, track, reflect, and improve their daily thoughts, moods, and life events.",
            "images": ["css/images/mpd1.png", "css/images/mpd2.png", "css/images/mpd3.png"],
            "link": "http://localhost/MPD/index.html"
        }
    ]
    return render_template('projects.html', projects=projects_list)

if __name__ == '__main__':
    app.run(debug=True)