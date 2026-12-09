// Maven Central rate-limits shared CI runner IPs for minutes at a time (429), longer than any retry
// backoff. Google's mirror serves the same artifacts without that limit.
//
// Rewritten here, for every build in the image, rather than in the warmup's build script: Gradle keys
// its dependency cache by repository URL, so the `--offline` test builds, which declare `mavenCentral()`,
// only find what the warmup downloaded if both resolve through the same URL.
val mirror = "https://maven-central.storage-download.googleapis.com/maven2/"

fun RepositoryHandler.useMirror() {
    withType<MavenArtifactRepository>().configureEach {
        if (url.toString().trimEnd('/') == "https://repo.maven.apache.org/maven2") setUrl(mirror)
    }
}

// Plugin markers (`kotlin("jvm")`) are on Maven Central too. The Plugin Portal stays as fallback; it
// redirects Kotlin artifacts to repo.maven.apache.org, so it only serves what the mirror lacks.
beforeSettings {
    pluginManagement.repositories {
        maven(mirror)
        gradlePluginPortal()
    }
}

allprojects {
    buildscript.repositories.useMirror()
    repositories.useMirror()
}
