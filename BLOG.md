# How to publish a blog post

The blog is built by GitHub Pages from markdown files in `_posts/`. No local tools needed.

1. Open `_posts/` on GitHub → **Add file** → **Create new file**.
2. Name it `YYYY-MM-DD-slug.md`, e.g. `2026-12-20-rust-audio.md`.
3. Start the file with this header, then write the post in Markdown:

```markdown
---
title: "My post title"
date: 2026-12-20
description: "One sentence shown in the blog list and in link previews."
---

Post text goes here.
```

4. Commit. GitHub Pages rebuilds in about a minute and the post appears at
   `https://neksand.github.io/blog/YYYY/MM/DD/slug/` and in `https://neksand.github.io/blog/`.

Notes:

- The date can be omitted from the header; it is taken from the file name.
- If a post contains code with `{{` or `{%`, wrap that part in
  `{% raw %}` … `{% endraw %}` so the template engine leaves it alone.
- Optional header fields: `tags: [rust, audio]` (shown under the title),
  `updated: 2026-12-21`.
- Layout: `_layouts/post.html`. Styles: `blog.css`. Blog index: `blog/index.html`.
- Delete the file (or set `published: false` in the header) to unpublish.
