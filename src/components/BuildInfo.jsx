// These values are injected at build time via Vite's `define` config
// (see vite.config.js). Jenkins can pass BUILD_NUMBER, GIT_COMMIT, etc.
// as environment variables so you can see them show up here after a
// pipeline run — handy for confirming *which* build you're looking at.
function BuildInfo() {
  const buildNumber = __BUILD_NUMBER__
  const gitCommit = __GIT_COMMIT__
  const buildTime = __BUILD_TIME__

  return (
    <footer className="build-info">
      <span>build #{buildNumber}</span>
      <span>commit {gitCommit}</span>
      <span>{buildTime}</span>
    </footer>
  )
}

export default BuildInfo
