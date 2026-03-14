import re
import os

base_dir = r'c:\coding\python\ims-app'
out_file = os.path.join(base_dir, 'ims-single.html')

# Read CSS
with open(os.path.join(base_dir, 'styles.css'), 'r', encoding='utf-8') as f:
    css_content = f.read()

# Read JS files in correct order
js_files = [
    r'js\store.js',
    r'js\auth.js',
    r'js\layout.js',
    r'pages\dashboard.js',
    r'pages\products.js',
    r'pages\operations.js',
    r'pages\ledger.js',
    r'pages\settings.js',
    r'app.js'
]

js_content = ''
for js_file in js_files:
    file_path = os.path.join(base_dir, js_file)
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            # Remove import statements
            content = re.sub(r'^import .*?;?\n', '', content, flags=re.MULTILINE)
            # Remove export keywords
            content = re.sub(r'^export ', '', content, flags=re.MULTILINE)
            js_content += f'\n// --- {js_file} ---\n'
            js_content += content
    else:
        print(f"Warning: {file_path} not found")

# Read index HTML
with open(os.path.join(base_dir, 'index.html'), 'r', encoding='utf-8') as f:
    html_content = f.read()

# Inject CSS
html_content = html_content.replace(
    '<link rel="stylesheet" href="styles.css">', 
    f'<style>\n{css_content}\n</style>'
)

# Inject JS
html_content = html_content.replace(
    '<script type="module" src="app.js"></script>', 
    f'<script>\n{js_content}\n</script>'
)

# Write output
with open(out_file, 'w', encoding='utf-8') as f:
    f.write(html_content)

print(f'Single file created at: {out_file}')
