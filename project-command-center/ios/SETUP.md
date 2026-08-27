# iOS Setup Guide

## Requirements
- Xcode 15.0+
- iOS 17.0+ Target
- macOS Sonoma / Sequoia

## Building & Running

1. Open `project-command-center/ios/AlNawrasCommandCenter/AlNawrasCommandCenter.xcodeproj` in Xcode.
2. Select target device (iPhone 15 Pro Simulator or Physical iPhone).
3. Build command:

```bash
xcodebuild -project ios/AlNawrasCommandCenter/AlNawrasCommandCenter.xcodeproj -scheme AlNawrasCommandCenter -sdk iphonesimulator CODE_SIGNING_ALLOWED=NO build
```

4. Configure server API environment in App Settings tab (`Development LAN`, `Staging`, `Production`).
