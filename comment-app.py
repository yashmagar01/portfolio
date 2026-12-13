#!/usr/bin/env python3
"""
Project Notes Commenting App
Serves a line-by-line annotation UI for the 32 project-note markdown files.
"""

import http.server
import json
import os
import urllib.parse
from pathlib import Path

NOTES_DIR = Path(r"C:\Users\Yash\OneDrive\Desktop\yashmagar\project-notes")
PORT = 8080

# ─── API Handlers ──────────────────────────────────────────────────────────

def handle_api(path, method, body=None):
    """Route API requests."""
    if path == "/api/files" and method == "GET":
        return list_files()
    if path.startswith("/api/file/") and method == "GET":
        slug = path.replace("/api/file/", "")
        return get_file(slug)
    if path == "/api/submit" and method == "POST":
        return save_comments(body)
    return {"error": "Not found"}, 404


def list_files():
    """List all markdown files in the notes directory."""
    files = sorted(NOTES_DIR.glob("*.md"))
    result = []
    for f in files:
        slug = f.stem
        # Skip _INDEX.md for the commenting UI
        if slug == "_INDEX":
            continue
        result.append({
            "slug": slug,
            "name": slug.replace("-", " ").title(),
            "path": f.name,
            "size": f.stat().st_size
        })
    return {"files": result}, 200


def get_file(slug):
    """Get the content of a specific project note file."""
    # Try exact match
    path = NOTES_DIR / f"{slug}.md"
    if not path.exists():
        # Try to find it
        matches = list(NOTES_DIR.glob(f"{slug}*.md"))
        if not matches:
            return {"error": f"File not found: {slug}"}, 404
        path = matches[0]
    
    content = path.read_text(encoding="utf-8")
    return {
        "slug": path.stem,
        "content": content,
        "lines": content.split("\n")
    }, 200


def save_comments(body):
    """Save submitted comments to a JSON file."""
    if not body:
        return {"error": "No data"}, 400
    
    data = json.loads(body) if isinstance(body, str) else body
    slug = data.get("slug", "unknown")
    
    out_dir = NOTES_DIR / "_comments"
    out_dir.mkdir(exist_ok=True)
    
    out_path = out_dir / f"{slug}_comments.json"
    # Append timestamp to avoid overwriting
    import datetime
    timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    out_path = out_dir / f"{slug}_comments_{timestamp}.json"
    
    out_path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    
    return {
        "status": "ok",
        "saved_to": str(out_path),
        "comment_count": len(data.get("comments", []))
    }, 200


# ─── Request Handler ───────────────────────────────────────────────────────

class CommentHandler(http.server.SimpleHTTPRequestHandler):
    """Custom HTTP handler that serves the app and API."""
    
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        
        # API routes
        if path.startswith("/api/"):
            self._send_json(*handle_api(path, "GET"))
            return
        
        # Serve the main HTML app
        if path == "/":
            self._serve_html()
            return
        
        # Serve static files from the app directory
        super().do_GET()
    
    def do_POST(self):
        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length).decode("utf-8") if content_length else None
        
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        
        if path.startswith("/api/"):
            result, status = handle_api(path, "POST", body)
            self._send_json(result, status)
            return
        
        self._send_json({"error": "Not found"}, 404)
    
    def _send_json(self, data, status=200):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(json.dumps(data, ensure_ascii=False).encode("utf-8"))
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
    
    def _serve_html(self):
        """Serve the main HTML application."""
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(HTML_APP.encode("utf-8"))
    
    def log_message(self, format, *args):
        """Suppress default logging and use cleaner output."""
        msg = format % args
        if "api/submit" in msg:
            print(f"\n✅ COMMENTS SUBMITTED! Check _comments/ folder.\n")
        elif "/api/" in msg:
            print(f"  API: {msg}")


# ─── HTML Application (inline) ─────────────────────────────────────────────

HTML_APP = r"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>📝 Project Notes — Comment & Review</title>
<style>
  :root {
    --bg: #0d1117;
    --surface: #161b22;
    --surface2: #21262d;
    --border: #30363d;
    --text: #e6edf3;
    --text-dim: #8b949e;
    --accent: #58a6ff;
    --accent2: #3fb950;
    --warning: #d29922;
    --danger: #f85149;
    --comment-bg: #1c2333;
    --comment-border: #30363d;
    --radius: 6px;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { 
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: var(--bg); color: var(--text); 
    display: flex; height: 100vh; overflow: hidden;
  }
  
  /* ─── Sidebar ─── */
  .sidebar {
    width: 280px; min-width: 280px;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    overflow: hidden;
  }
  .sidebar-header {
    padding: 16px; border-bottom: 1px solid var(--border);
  }
  .sidebar-header h1 { font-size: 16px; font-weight: 600; }
  .sidebar-header p { font-size: 12px; color: var(--text-dim); margin-top: 4px; }
  .sidebar-search {
    padding: 8px 12px;
  }
  .sidebar-search input {
    width: 100%; padding: 6px 10px;
    background: var(--bg); border: 1px solid var(--border);
    border-radius: var(--radius); color: var(--text);
    font-size: 13px;
  }
  .file-list { flex: 1; overflow-y: auto; padding: 4px 0; }
  .file-item {
    padding: 8px 16px; cursor: pointer; font-size: 13px;
    border-left: 3px solid transparent;
    display: flex; align-items: center; justify-content: space-between;
    transition: background 0.15s;
  }
  .file-item:hover { background: var(--surface2); }
  .file-item.active { 
    background: var(--surface2); border-left-color: var(--accent);
    color: var(--accent); font-weight: 500;
  }
  .file-item .score {
    font-size: 11px; padding: 1px 6px; border-radius: 10px;
    background: var(--surface2); color: var(--text-dim);
  }
  .file-item .bucket-featured { color: var(--accent2); }
  .file-item .bucket-archive { color: var(--text-dim); }
  .file-item .bucket-wip { color: var(--warning); }
  
  .sidebar-footer {
    padding: 12px 16px; border-top: 1px solid var(--border);
    font-size: 12px; color: var(--text-dim);
  }
  .progress-bar {
    height: 4px; background: var(--surface2); border-radius: 2px; margin-top: 6px;
  }
  .progress-fill {
    height: 100%; background: var(--accent2); border-radius: 2px;
    transition: width 0.3s;
  }
  
  /* ─── Main Content ─── */
  .main {
    flex: 1; display: flex; flex-direction: column;
    overflow: hidden;
  }
  .main-header {
    padding: 12px 24px; border-bottom: 1px solid var(--border);
    display: flex; justify-content: space-between; align-items: center;
  }
  .main-header h2 { font-size: 18px; font-weight: 600; }
  .main-header .status { font-size: 12px; color: var(--text-dim); }
  .main-header .submit-btn {
    padding: 8px 20px; background: var(--accent2); color: #000;
    border: none; border-radius: var(--radius); font-weight: 600;
    cursor: pointer; font-size: 14px; transition: opacity 0.2s;
  }
  .main-header .submit-btn:hover { opacity: 0.85; }
  .main-header .submit-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  
  .content {
    flex: 1; overflow-y: auto; padding: 24px 32px;
    max-width: 900px; margin: 0 auto; width: 100%;
  }
  
  /* ─── Markdown Render ─── */
  .md-block {
    margin-bottom: 8px;
    position: relative;
    border-radius: var(--radius);
    transition: background 0.15s;
  }
  .md-block:hover {
    background: rgba(88, 166, 255, 0.03);
  }
  .md-block.has-comment {
    background: rgba(210, 153, 34, 0.05);
    border-left: 3px solid var(--warning);
    padding-left: 12px;
  }
  .md-block.needs-input {
    background: rgba(248, 81, 73, 0.06);
    border-left: 3px solid var(--danger);
    padding-left: 12px;
  }
  
  .md-block h1 { font-size: 26px; font-weight: 700; margin: 20px 0 8px; }
  .md-block h2 { font-size: 20px; font-weight: 600; margin: 16px 0 6px; }
  .md-block h3 { font-size: 16px; font-weight: 600; margin: 12px 0 4px; }
  .md-block p { line-height: 1.6; margin: 4px 0; }
  .md-block ul, .md-block ol { margin: 4px 0; padding-left: 20px; }
  .md-block li { margin: 2px 0; line-height: 1.5; }
  .md-block code { 
    background: var(--surface2); padding: 1px 5px; border-radius: 3px;
    font-size: 0.9em; font-family: 'JetBrains Mono', monospace;
  }
  .md-block pre {
    background: var(--surface2); padding: 12px; border-radius: var(--radius);
    overflow-x: auto; margin: 8px 0;
  }
  .md-block pre code { background: none; padding: 0; }
  .md-block strong { font-weight: 600; color: var(--text); }
  .md-block hr { border: none; border-top: 1px solid var(--border); margin: 16px 0; }
  .md-block table { border-collapse: collapse; margin: 8px 0; font-size: 13px; width: 100%; }
  .md-block th, .md-block td { 
    padding: 6px 10px; border: 1px solid var(--border); text-align: left; 
  }
  .md-block th { background: var(--surface2); font-weight: 600; }
  
  /* Needs Input badge */
  .needs-badge {
    display: inline-block; font-size: 10px; font-weight: 700;
    padding: 1px 6px; border-radius: 3px;
    background: var(--danger); color: white; text-transform: uppercase;
    margin-right: 6px;
  }
  
  /* ─── Comment Toggle & Input ─── */
  .comment-toggle {
    display: inline-block; font-size: 11px; color: var(--text-dim);
    cursor: pointer; margin-left: 6px; opacity: 0.4;
    transition: opacity 0.2s;
    user-select: none;
  }
  .md-block:hover .comment-toggle { opacity: 1; }
  .comment-toggle:hover { color: var(--accent); }
  .comment-toggle.active { opacity: 1; color: var(--warning); }
  
  .comment-box {
    display: none; margin: 6px 0 6px 16px;
    padding: 8px 12px; background: var(--comment-bg);
    border: 1px solid var(--comment-border); border-radius: var(--radius);
  }
  .comment-box.visible { display: block; }
  .comment-box textarea {
    width: 100%; min-height: 50px; padding: 8px;
    background: var(--bg); border: 1px solid var(--border);
    border-radius: 4px; color: var(--text); font-size: 13px;
    font-family: inherit; resize: vertical;
  }
  .comment-box textarea:focus { outline: none; border-color: var(--accent); }
  .comment-box .hint {
    font-size: 11px; color: var(--text-dim); margin-top: 4px;
  }
  .comment-box .char-count {
    font-size: 11px; color: var(--text-dim); text-align: right; margin-top: 2px;
  }
  
  /* ─── Submit overlay ─── */
  .submit-overlay {
    display: none;
    position: fixed; top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.7);
    align-items: center; justify-content: center; z-index: 100;
  }
  .submit-overlay.visible { display: flex; }
  .submit-dialog {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 24px; max-width: 600px; width: 90%;
    max-height: 80vh; overflow-y: auto;
  }
  .submit-dialog h3 { font-size: 18px; margin-bottom: 12px; }
  .submit-preview {
    font-size: 13px; line-height: 1.5;
    background: var(--bg); padding: 12px; border-radius: var(--radius);
    max-height: 300px; overflow-y: auto; margin-bottom: 12px;
    white-space: pre-wrap; font-family: 'JetBrains Mono', monospace;
    color: var(--text-dim);
  }
  .submit-actions { display: flex; gap: 8px; justify-content: flex-end; }
  .submit-actions button {
    padding: 8px 20px; border: none; border-radius: var(--radius);
    font-weight: 600; cursor: pointer; font-size: 14px;
  }
  .btn-cancel { background: var(--surface2); color: var(--text); }
  .btn-confirm { background: var(--accent2); color: #000; }
  .btn-copy { background: var(--accent); color: #000; }
  
  /* ─── Empty state ─── */
  .empty-state {
    display: flex; flex-direction: column; align-items: center; 
    justify-content: center; height: 60vh; color: var(--text-dim);
    text-align: center;
  }
  .empty-state h2 { font-size: 22px; margin-bottom: 8px; }
  .empty-state p { font-size: 14px; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  /* Stats */
  .comment-count {
    font-size: 12px; color: var(--warning); margin-left: 8px;
  }
</style>
</head>
<body>

<!-- ─── Sidebar ─── -->
<div class="sidebar">
  <div class="sidebar-header">
    <h1>📝 Project Notes</h1>
    <p>Comment & review all 32 repos</p>
  </div>
  <div class="sidebar-search">
    <input type="text" id="searchInput" placeholder="Search files..." oninput="filterFiles()">
  </div>
  <div class="file-list" id="fileList"></div>
  <div class="sidebar-footer">
    <div>Comments: <span id="totalComments">0</span> / <span id="totalFiles">0</span> files</div>
    <div class="progress-bar">
      <div class="progress-fill" id="progressFill" style="width:0%"></div>
    </div>
  </div>
</div>

<!-- ─── Main Content ─── -->
<div class="main">
  <div class="main-header">
    <div>
      <h2 id="fileName">Select a file</h2>
      <div class="status" id="fileStatus"></div>
    </div>
    <div>
      <span class="comment-count" id="fileCommentCount"></span>
      <button class="submit-btn" id="submitBtn" onclick="showSubmitDialog()" disabled>
        📮 Submit All Comments
      </button>
    </div>
  </div>
  <div class="content" id="fileContent">
    <div class="empty-state">
      <h2>👈 Select a file from the sidebar</h2>
      <p>Each section is commentable — click the 💬 icon to add your thoughts.</p>
      <p style="margin-top:12px;font-size:12px;">
        Sections with <span class="needs-badge">NEEDS INPUT</span> need your answers most.
      </p>
    </div>
  </div>
</div>

<!-- ─── Submit Dialog ─── -->
<div class="submit-overlay" id="submitOverlay">
  <div class="submit-dialog">
    <h3>📮 Submit All Comments</h3>
    <p style="font-size:13px;color:var(--text-dim);margin-bottom:12px;">
      Review your comments below, then submit. They'll be saved to the server and I'll process them.
    </p>
    <div class="submit-preview" id="submitPreview"></div>
    <div class="submit-actions">
      <button class="btn-cancel" onclick="closeSubmitDialog()">Cancel</button>
      <button class="btn-copy" onclick="copyComments()">📋 Copy All</button>
      <button class="btn-confirm" onclick="submitComments()">✅ Confirm Submit</button>
    </div>
  </div>
</div>

<script>
// ══════════════════════════════════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════════════════════════════════

const state = {
  files: [],
  currentSlug: null,
  comments: {},  // { fileSlug: { lineIndex: "comment text", ... }, ... }
  contentCache: {} // { fileSlug: content }
};

// Load saved comments from localStorage
function loadComments() {
  try {
    const saved = localStorage.getItem('projectComments');
    if (saved) state.comments = JSON.parse(saved);
  } catch(e) {}
}
function saveComments() {
  localStorage.setItem('projectComments', JSON.stringify(state.comments));
  updateStats();
}

// ══════════════════════════════════════════════════════════════════════════
// API
// ══════════════════════════════════════════════════════════════════════════

async function api(path, method='GET', body=null) {
  const opts = { method, headers: {} };
  if (body) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(path, opts);
  return res.json();
}

async function loadFileList() {
  const data = await api('/api/files');
  state.files = data.files;
  document.getElementById('totalFiles').textContent = data.files.length;
  renderFileList();
  updateStats();
}

async function loadFileContent(slug) {
  state.currentSlug = slug;
  // Check cache first
  if (!state.contentCache[slug]) {
    const data = await api(`/api/file/${slug}`);
    state.contentCache[slug] = data;
  }
  const data = state.contentCache[slug];
  renderContent(data);
  document.getElementById('fileName').textContent = formatName(slug);
  document.getElementById('fileStatus').textContent = `${data.lines.length} lines`;
  document.getElementById('submitBtn').disabled = false;
  // Highlight in sidebar
  document.querySelectorAll('.file-item').forEach(el => el.classList.remove('active'));
  const activeEl = document.querySelector(`.file-item[data-slug="${slug}"]`);
  if (activeEl) activeEl.classList.add('active');
}

// ══════════════════════════════════════════════════════════════════════════
// RENDER
// ══════════════════════════════════════════════════════════════════════════

function formatName(slug) {
  return slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

let blockIndex = 0;

function renderContent(data) {
  const container = document.getElementById('fileContent');
  const lines = data.lines;
  const slug = data.slug;
  container.innerHTML = '';
  blockIndex = 0;
  
  // Group lines into blocks (separate on blank lines, headings, etc.)
  const blocks = groupIntoBlocks(lines);
  
  for (const block of blocks) {
    const blockId = blockIndex++;
    const hasComment = state.comments[slug] && state.comments[slug][blockId];
    const isNeedsInput = block.text.includes('NEEDS YASH INPUT');
    
    const div = document.createElement('div');
    div.className = `md-block${hasComment ? ' has-comment' : ''}${isNeedsInput ? ' needs-input' : ''}`;
    div.id = `block-${slug}-${blockId}`;
    
    // Content
    const contentDiv = document.createElement('div');
    contentDiv.className = 'md-content';
    contentDiv.innerHTML = renderMarkdown(block.text);
    div.appendChild(contentDiv);
    
    // Comment toggle + box
    if (block.text.trim()) {
      const toggle = document.createElement('span');
      toggle.className = `comment-toggle${hasComment ? ' active' : ''}`;
      toggle.textContent = hasComment ? '💬' : '💬';
      toggle.title = 'Add comment';
      toggle.onclick = () => toggleCommentBox(slug, blockId);
      contentDiv.appendChild(toggle);
      
      const box = document.createElement('div');
      box.className = `comment-box${hasComment ? ' visible' : ''}`;
      box.id = `box-${slug}-${blockId}`;
      
      const textarea = document.createElement('textarea');
      textarea.id = `ta-${slug}-${blockId}`;
      textarea.placeholder = isNeedsInput 
        ? 'Write your answer here... (Marathi/Hinglish is fine, I\'ll refine it)'
        : 'Add your thoughts, corrections, or answers...';
      if (hasComment) textarea.value = state.comments[slug][blockId];
      textarea.oninput = () => {
        const val = textarea.value;
        if (!state.comments[slug]) state.comments[slug] = {};
        if (val.trim()) {
          state.comments[slug][blockId] = val;
        } else {
          delete state.comments[slug][blockId];
        }
        saveComments();
        updateFileCommentCount(slug);
        // Update visual state
        if (val.trim()) {
          div.classList.add('has-comment');
          toggle.classList.add('active');
        } else {
          div.classList.remove('has-comment');
          toggle.classList.remove('active');
        }
      };
      
      const hint = document.createElement('div');
      hint.className = 'hint';
      hint.textContent = isNeedsInput 
        ? '⚠️ This is a [NEEDS YASH INPUT] question — your answer is especially needed here.'
        : 'Write in any language. I\'ll refine your English while keeping your meaning.';
      
      const charCount = document.createElement('div');
      charCount.className = 'char-count';
      charCount.textContent = '0 chars';
      textarea.oninput = (e) => {
        charCount.textContent = `${textarea.value.length} chars`;
        // trigger the save too
        const evt = new Event('input');
      };
      // Re-bind to capture both
      textarea.addEventListener('input', () => {
        if (!state.comments[slug]) state.comments[slug] = {};
        if (textarea.value.trim()) {
          state.comments[slug][blockId] = textarea.value;
        } else {
          delete state.comments[slug][blockId];
        }
        saveComments();
        updateFileCommentCount(slug);
        if (textarea.value.trim()) {
          div.classList.add('has-comment');
          toggle.classList.add('active');
        } else {
          div.classList.remove('has-comment');
          toggle.classList.remove('active');
        }
        charCount.textContent = `${textarea.value.length} chars`;
      });
      
      box.appendChild(textarea);
      box.appendChild(charCount);
      box.appendChild(hint);
      div.appendChild(box);
    }
    
    container.appendChild(div);
  }
  
  updateFileCommentCount(slug);
}

function groupIntoBlocks(lines) {
  const blocks = [];
  let current = [];
  let inCode = false;
  
  for (const line of lines) {
    // Track code blocks
    if (line.trimStart().startsWith('```')) {
      if (inCode) {
        current.push(line);
        blocks.push({ text: current.join('\n'), type: 'code' });
        current = [];
        inCode = false;
        continue;
      } else {
        if (current.length > 0) {
          blocks.push({ text: current.join('\n'), type: 'text' });
        }
        current = [line];
        inCode = true;
        continue;
      }
    }
    
    if (inCode) {
      current.push(line);
      continue;
    }
    
    // Headings start new blocks (all levels: #, ##, ###)
    if (line.trimStart().match(/^#{1,6}\s/)) {
      if (current.length > 0) {
        blocks.push({ text: current.join('\n'), type: 'text' });
      }
      current = [line];
      continue;
    }
    
    // Separators
    if (line.trim() === '---') {
      if (current.length > 0) {
        blocks.push({ text: current.join('\n'), type: 'text' });
      }
      blocks.push({ text: '---', type: 'hr' });
      current = [];
      continue;
    }
    
    // Blank lines within text
    if (line.trim() === '' && current.length > 0 && current[current.length-1].trim() !== '') {
      // Just push blank line to keep paragraphs together
    }
    
    current.push(line);
  }
  
  if (current.length > 0) {
    blocks.push({ text: current.join('\n'), type: 'text' });
  }
  
  return blocks;
}

function renderMarkdown(text) {
  // Simple markdown -> HTML (enough for our project notes)
  let html = text;
  
  // Escape HTML
  html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  
  // Headings
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  
  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  
  // Italic
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  
  // Inline code
  html = html.replace(/`(.+?)`/g, '<code>$1</code>');
  
  // Code blocks
  html = html.replace(/```[\w]*\n?([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
  
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" style="color:var(--accent)">$1</a>');
  
  // Bullet lists
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');
  
  // Numbered lists
  html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
  
  // NEEDS YASH INPUT badge
  html = html.replace(/\[NEEDS YASH INPUT:?([^\]]*)\]/g, 
    '<span class="needs-badge">NEEDS INPUT</span> <em style="color:var(--warning)">$1</em>');
  
  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr>');
  
  // Tables (basic)
  html = html.replace(/\|(.+)\|/g, function(match) {
    if (match.includes('---')) return '<tr style="display:none"><td colspan="10">---</td></tr>';
    const cells = match.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('');
    return `<tr>${cells}</tr>`;
  });
  
  // Paragraphs
  if (!html.startsWith('<h') && !html.startsWith('<pre') && !html.startsWith('<ul') && !html.startsWith('<hr') && !html.startsWith('<li')) {
    html = html.replace(/^(?!<[a-z])(.+)$/gm, function(m) {
      if (m.trim()) return `<p>${m.trim()}</p>`;
      return m;
    });
  }
  
  return html;
}

// ══════════════════════════════════════════════════════════════════════════
// INTERACTIONS
// ══════════════════════════════════════════════════════════════════════════

function toggleCommentBox(slug, blockId) {
  const box = document.getElementById(`box-${slug}-${blockId}`);
  if (!box) return;
  box.classList.toggle('visible');
  if (box.classList.contains('visible')) {
    const ta = document.getElementById(`ta-${slug}-${blockId}`);
    if (ta) setTimeout(() => ta.focus(), 100);
  }
}

function updateStats() {
  const totalComments = Object.values(state.comments).reduce((sum, file) => {
    return sum + Object.keys(file).length;
  }, 0);
  document.getElementById('totalComments').textContent = totalComments;
  
  const filesWithComments = Object.keys(state.comments).filter(k => 
    Object.keys(state.comments[k]).length > 0
  ).length;
  
  const total = state.files.length || 32;
  const pct = total > 0 ? (filesWithComments / total) * 100 : 0;
  document.getElementById('progressFill').style.width = `${pct}%`;
}

function updateFileCommentCount(slug) {
  const el = document.getElementById('fileCommentCount');
  if (!slug || !state.comments[slug]) {
    el.textContent = '';
    return;
  }
  const count = Object.keys(state.comments[slug]).length;
  el.textContent = count > 0 ? `📝 ${count} comments` : '';
  updateStats();
}

function filterFiles() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.file-item').forEach(el => {
    const name = el.textContent.toLowerCase();
    el.style.display = name.includes(q) ? '' : 'none';
  });
}

function renderFileList() {
  const container = document.getElementById('fileList');
  container.innerHTML = '';
  
  for (const file of state.files) {
    const div = document.createElement('div');
    div.className = 'file-item';
    div.dataset.slug = file.slug;
    
    const nameSpan = document.createElement('span');
    nameSpan.textContent = formatName(file.slug);
    
    div.onclick = () => loadFileContent(file.slug);
    div.appendChild(nameSpan);
    container.appendChild(div);
  }
}

// ══════════════════════════════════════════════════════════════════════════
// SUBMIT
// ══════════════════════════════════════════════════════════════════════════

function showSubmitDialog() {
  const overlay = document.getElementById('submitOverlay');
  const preview = document.getElementById('submitPreview');
  
  // Generate preview text
  let text = '';
  let totalComments = 0;
  
  for (const slug of Object.keys(state.comments)) {
    const fileComments = state.comments[slug];
    const commentKeys = Object.keys(fileComments);
    if (commentKeys.length === 0) continue;
    
    totalComments += commentKeys.length;
    text += `\n╔═══════════════════════════════════════════\n`;
    text += `║ ${formatName(slug)}\n`;
    text += `╚═══════════════════════════════════════════\n\n`;
    
    // Load file content to show context
    const data = state.contentCache[slug];
    if (data) {
      const blocks = groupIntoBlocks(data.lines);
      for (const key of commentKeys) {
        const blockIdx = parseInt(key);
        const block = blocks[blockIdx];
        if (block) {
          const snippet = block.text.substring(0, 100).replace(/\n/g, ' ').trim();
          text += `  📄 ${snippet}...\n`;
          text += `  💬 ${fileComments[key]}\n\n`;
        } else {
          text += `  💬 ${fileComments[key]}\n\n`;
        }
      }
    } else {
      for (const key of commentKeys) {
        text += `  💬 ${fileComments[key]}\n\n`;
      }
    }
  }
  
  if (totalComments === 0) {
    text = 'No comments yet! Add some before submitting.';
  } else {
    text = `Total: ${totalComments} comments across ${Object.keys(state.comments).length} files\n${text}`;
  }
  
  preview.textContent = text;
  overlay.classList.add('visible');
}

function closeSubmitDialog() {
  document.getElementById('submitOverlay').classList.remove('visible');
}

async function submitComments() {
  const btn = document.querySelector('.btn-confirm');
  btn.textContent = '⏳ Submitting...';
  btn.disabled = true;
  
  let submitted = 0;
  let errors = 0;
  
  for (const slug of Object.keys(state.comments)) {
    const fileComments = state.comments[slug];
    const commentKeys = Object.keys(fileComments);
    if (commentKeys.length === 0) continue;
    
    // Build comments with context
    const data = state.contentCache[slug];
    const comments = [];
    
    if (data) {
      const blocks = groupIntoBlocks(data.lines);
      for (const key of commentKeys) {
        const blockIdx = parseInt(key);
        const context = blocks[blockIdx] ? blocks[blockIdx].text.substring(0, 200) : '';
        comments.push({
          blockIndex: blockIdx,
          context: context,
          comment: fileComments[key]
        });
      }
    }
    
    try {
      await api('/api/submit', 'POST', {
        slug: slug,
        comments: comments,
        timestamp: new Date().toISOString()
      });
      submitted++;
    } catch(e) {
      errors++;
      console.error(`Failed to submit ${slug}:`, e);
    }
  }
  
  btn.textContent = errors ? `✅ ${submitted} submitted (${errors} errors)` : `✅ ${submitted} files submitted!`;
  
  // Show success message
  setTimeout(() => {
    closeSubmitDialog();
    btn.textContent = '✅ Confirm Submit';
    btn.disabled = false;
    alert(`✅ Submitted comments for ${submitted} files!\n${errors > 0 ? `⚠️ ${errors} had errors` : ''}\n\nThe server saved them to the _comments/ folder.`);
  }, 1500);
}

function copyComments() {
  const preview = document.getElementById('submitPreview');
  navigator.clipboard.writeText(preview.textContent).then(() => {
    alert('📋 Copied to clipboard!');
  });
}

// ══════════════════════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════════════════════

loadComments();
loadFileList();

// Keyboard shortcut: Ctrl+Enter to submit
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter') {
    e.preventDefault();
    showSubmitDialog();
  }
});
</script>
</body>
</html>"""

# ─── Start Server ──────────────────────────────────────────────────────────

if __name__ == "__main__":
    os.chdir(str(NOTES_DIR.parent))  # Serve from parent so markdown files are accessible
    
    server = http.server.HTTPServer(("0.0.0.0", PORT), CommentHandler)
    
    print(f"""
╔══════════════════════════════════════════════════════════╗
║     📝 Project Notes — Comment & Review App             ║
║                                                        ║
║     Open in browser:                                    ║
║     → http://localhost:{PORT}                           ║
║                                                        ║
║     How to use:                                         ║
║     1. Click any file in the sidebar                    ║
║     2. Click the 💬 icon next to any section            ║
║     3. Write your comments (Marathi/Hinglish is fine!)  ║
║     4. When done, click "Submit All Comments"           ║
║     5. I'll process them and refine your English        ║
║                                                        ║
║     🔄 Your comments auto-save to browser               ║
║     📁 Submitted data goes to _comments/ folder         ║
║     ⌨️  Ctrl+Enter to submit                            ║
╚══════════════════════════════════════════════════════════╝
""")
    
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 Server stopped.")
        server.server_close()
