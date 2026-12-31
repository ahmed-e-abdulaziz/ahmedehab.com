---
title: 'Cropping My Webcam on macOS Without Running OBS'
excerpt: 'I was running a whole streaming studio to cut the edges off my webcam. A small menu bar app does it now.'
publishDate: 'Dec 31 2026'
isFeatured: true
tags:
  - macOS
  - Open Source
  - AI
  - Developer Tools
seo:
  image:
    src: '/webcam-crop-hero.webp'
    alt: A curved fish-eye grid with a small orange crop box over its center
---

![A curved fish-eye grid with a small orange crop box over its center](/webcam-crop-hero.webp)

My webcam is a Razer Kiyo X. The picture is good, but it has a fish-eye look to it, so on calls I only want the area around my face.

OBS can do that. You add the camera, crop it, start the virtual camera, then pick "OBS Virtual Camera" in Zoom or Meet. It works, but it means running a whole streaming studio just to cut the edges off a picture.

So I asked an AI agent for something lighter. About two hours later I had [Webcam Crop](https://github.com/ahmed-e-abdulaziz/webcam-crop), a small macOS menu bar app that only does this one job. It's free and open source, and I still use it.

---

## Why not just zoom the camera?

I tried that first. Many USB webcams accept zoom commands, and a free app called CameraController lets you send them. The maximum zoom on my camera was too small though, and that limit comes from the camera's firmware, so no app can go past it.

Cropping doesn't fix the fish-eye effect either. It cuts off the edges, where the distortion is strongest. If your face is in the middle, that's enough.

## The first version wasn't light

The first version was a Python script. It read the camera with OpenCV, cropped each frame, and sent it to the OBS virtual camera with [pyvirtualcam](https://github.com/letmaik/pyvirtualcam). The second did the same job in Swift, still as a command line program. Both took 1080p in and sent 720p out at 30 fps:

| Version            | CPU (of one core) | Memory |
| ------------------ | ----------------- | ------ |
| Python script      | about 30%         | 199 MB |
| Swift command line | about 7%          | 57 MB  |

I never measured OBS itself, so I can't tell you exactly how much lighter this is.

The Swift version leaves the pixels to VideoToolbox, Apple's video framework, which crops, scales and converts the colors in a single pass. The trick is to mark the area you want as the "clean aperture" of the frame, then tell VideoToolbox to crop to it:

```swift
VTSessionSetProperty(session,
                     key: kVTPixelTransferPropertyKey_ScalingMode,
                     value: kVTScalingMode_CropSourceToCleanAperture)
```

## You still need OBS installed

This is the part I couldn't get rid of.

To add your own virtual camera on a recent macOS, you need a Camera Extension. Unless you loosen the system's security settings, macOS only installs one that is signed with a paid Apple Developer account, which is $99 a year.

OBS already ships a signed one, and other programs can send frames to it. So Webcam Crop uses the OBS driver, and OBS stays installed but closed.

The downside is that this depends on OBS internals, like a fixed device ID. A future OBS update could break it.

## The crop is the cheap part

The menu bar app came after that, and on my Mac it uses about 40% of a core. That looks terrible next to 7%.

The reason is Studio Light. macOS has its own video effects, and it runs them inside any app that reads the camera, including this one. Mine was on the day the app was built, and it's still on now.

I profiled the app for eight seconds while writing this post. About 70% of the busy time was Apple's face detection and Portrait code. The part that captures and crops was about 4%. I haven't measured the finished app with Studio Light off, so the 7% above only belongs to the command line version.

If a camera app on your Mac uses more CPU than it should, check the Video Effects menu first.

## What the agent did and what I did

I didn't write the Swift code. The agent did, from six messages I sent in one evening. It also rewrote the Python version on its own after measuring it.

My part was deciding what to build. I asked for no CameraController, up to 8x zoom and a real settings window. Before publishing, I also asked if sharing it could infringe on OBS's or Apple's rights.

That question found a real problem. The agent had drawn the app icon from one of Apple's SF Symbols, and Apple doesn't allow those in app icons. It only told me when I asked, and it had to redraw the icon before the repo went public. OBS was fine, because none of its code is in the app.

I see AI as a productivity multiplier, and who prompts it matters far more than people admit. This time it was one question about licenses.

## Try it

You need macOS 15 or later, the Xcode Command Line Tools, and OBS 30 or later. Open OBS once, start and stop its virtual camera, then close it.

```bash
git clone https://github.com/ahmed-e-abdulaziz/webcam-crop.git
cd webcam-crop
./build.sh
```

There is no ready-made download, because macOS blocks apps that aren't notarized, and that needs the same paid account.

Two things to know before you use it:

- Above 4x zoom the picture gets soft. At 8x you are looking at a 240×135 patch of a 1080p camera.
- The app can't tell when a call starts, so the camera stays on for as long as sending is on. Turn it on before a call and off after it.

If you try it and something breaks, [open an issue](https://github.com/ahmed-e-abdulaziz/webcam-crop/issues). Pull requests are welcome too.
