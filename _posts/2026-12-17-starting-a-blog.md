---
title: "Starting a blog"
date: 2026-12-17
description: "Why I'm writing things down: notes from building sound_rs, TrueHalo and everything around them."
---

I build software mostly in Rust and Python, and I've been bad at writing about it.
This blog is where that changes.

Most of my time right now goes into two projects. **sound_rs** is an audio library for
Python with a Rust core — playback, streaming, decoding, recording and editing with no
ffmpeg and no system libraries to install. **TrueHalo** is a privacy-first screen
overlay for desktop built with Tauri: it reads what's on your screen only when you ask
and keeps everything on your machine.

Along the way I've learned a lot about PyO3 bindings, portable wheels, audio formats,
benchmarks that don't lie to you, and release engineering for small projects. That's
what I want to write down here: short notes on systems programming in Rust and Python,
audio, and the practical side of shipping software on your own.

I'm studying Mathematical and Computational Sciences at Astana IT University, so expect
the occasional post about simulation and numerical code too.

Posts are markdown files in this repository — no CMS, no build step on my side.
