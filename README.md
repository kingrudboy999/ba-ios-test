# Water Log

A Flutter app (Material 3).

The Build Apps sandbox has no Flutter SDK, so this project is checked and built by GitHub Actions
(`.github/workflows/flutter.yml`): `flutter analyze`, `flutter test`, a debug APK and a web build, uploaded as
artifacts. Put the project on GitHub from the Git panel (or ask the agent) and open the repository's Actions tab.

Locally, with Flutter installed:

```bash
flutter create --platforms=android,web --project-name water_log .   # once: platform folders
flutter run
flutter test
```
