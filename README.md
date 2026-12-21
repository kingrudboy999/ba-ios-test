# Water "Log" \ $x

A native iOS app in Swift with SwiftUI (iOS 17+, Swift 6, Xcode 26).

- **Code:** `iOSApp/` (app and views), `iOSApp/TaskList.swift` (plain logic), `iOSAppTests/` (XCTest unit tests).
  The Xcode project uses synchronized folders: any `.swift` file added under `iOSApp/` or `iOSAppTests/` is part
  of the build without editing `iOSApp.xcodeproj`.
- **Building:** the Build Apps sandbox runs Linux and has no Xcode, so nothing iOS runs there. GitHub Actions
  (`.github/workflows/ios.yml`, on a macOS runner) runs the unit tests on an iPhone simulator, builds the app for
  the simulator, installs and launches it, and uploads a screenshot and the simulator app (`ios-simulator-app`).
  Put the project on GitHub from the Git panel and open the repository's Actions tab.
- **Real iPhones, .ipa files, TestFlight, App Store:** need an Apple Developer Program membership and its
  signing certificate and provisioning profile. They are not set up here.
- **Cost:** GitHub bills macOS minutes at 10x the Linux rate on private repositories (free on public ones).

On a Mac: open `iOSApp.xcodeproj` in Xcode 26 and press Run, or

```bash
xcodebuild test -project iOSApp.xcodeproj -scheme iOSApp -destination 'platform=iOS Simulator,name=iPhone 17'
```

The name on the home screen is set in the project (`INFOPLIST_KEY_CFBundleDisplayName`); the bundle id is
`app.buildapps.waterlogx`.
