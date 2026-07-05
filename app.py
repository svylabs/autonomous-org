import sqlite3
import os
import urllib.parse
from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)
DB_FILE = 'feature_close.db'

def get_db_connection():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    if not os.path.exists(DB_FILE):
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE feature_promises (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                prospect_name TEXT NOT NULL,
                prospect_email TEXT NOT NULL,
                requested_feature TEXT NOT NULL,
                blocked_mrr INTEGER NOT NULL,
                is_shipped BOOLEAN NOT NULL DEFAULT 0
            )
        ''')
        conn.commit()
        conn.close()

# Initialize DB on startup
init_db()

@app.route('/')
def index():
    conn = get_db_connection()
    promises = conn.execute('SELECT * FROM feature_promises ORDER BY is_shipped ASC, blocked_mrr DESC').fetchall()
    conn.close()

    total_blocked_mrr = sum(p['blocked_mrr'] for p in promises if not p['is_shipped'])

    # Process promises to add mailto link for shipped ones
    processed_promises = []
    for p in promises:
        p_dict = dict(p)
        if p_dict['is_shipped']:
            subject = urllib.parse.quote(f"Update regarding {p_dict['requested_feature']}")
            body = urllib.parse.quote(f"Hi {p_dict['prospect_name']},\n\nGreat news! We just shipped the {p_dict['requested_feature']} feature we discussed. I'd love to show it to you.\n\nBest,\nFounder")
            p_dict['mailto_link'] = f"mailto:{p_dict['prospect_email']}?subject={subject}&body={body}"
        processed_promises.append(p_dict)

    return render_template('index.html', promises=processed_promises, total_blocked_mrr=total_blocked_mrr)

@app.route('/add', methods=('POST',))
def add_promise():
    prospect_name = request.form['prospect_name']
    prospect_email = request.form['prospect_email']
    requested_feature = request.form['requested_feature']
    blocked_mrr = request.form['blocked_mrr']

    if prospect_name and prospect_email and requested_feature and blocked_mrr:
        conn = get_db_connection()
        conn.execute('INSERT INTO feature_promises (prospect_name, prospect_email, requested_feature, blocked_mrr) VALUES (?, ?, ?, ?)',
                     (prospect_name, prospect_email, requested_feature, int(blocked_mrr)))
        conn.commit()
        conn.close()

    return redirect(url_for('index'))

@app.route('/ship/<int:promise_id>', methods=('POST',))
def ship_feature(promise_id):
    conn = get_db_connection()
    conn.execute('UPDATE feature_promises SET is_shipped = 1 WHERE id = ?', (promise_id,))
    conn.commit()
    conn.close()

    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5000)
