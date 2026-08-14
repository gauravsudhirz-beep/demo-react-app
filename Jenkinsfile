// Jenkinsfile — declarative pipeline for the jenkins-react-demo app.
//
// What it does, stage by stage:
//   1. Checkout   — pulls the source (implicit when using "Pipeline from SCM")
//   2. Install    — npm ci for reproducible installs
//   3. Lint       — oxlint, fails the build on lint errors
//   4. Test       — vitest in run mode (CI-friendly, no watch mode)
//   5. Build      — vite build, with BUILD_NUMBER/GIT_COMMIT baked in
//   6. Archive    — stashes dist/ as a build artifact
//
// Requirements on the Jenkins agent: Node.js + npm on PATH. Easiest way is
// the NodeJS plugin (Manage Jenkins > Tools > NodeJS installations), then
// reference it in the `tools` block below, or use the Docker agent instead
// (see the commented-out `agent` block).

pipeline {
    agent any

    // Uncomment to run everything inside a Node docker container instead
    // of relying on an agent that already has Node installed:
    // agent {
    //     docker { image 'node:20-alpine' }
    // }

    tools {
        // Name must match a NodeJS installation configured in
        // Manage Jenkins > Tools. Remove this block if using the
        // Docker agent above.
        nodejs 'node20'
    }

    environment {
        CI = 'true'
    }

    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Test') {
            steps {
                sh 'npm run test:ci'
            }
        }

        stage('Build') {
            steps {
                sh 'BUILD_NUMBER=${BUILD_NUMBER} GIT_COMMIT=${GIT_COMMIT} npm run build'
            }
        }

        stage('Archive') {
            steps {
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }
    }

    post {
        always {
            echo "Pipeline finished with status: ${currentBuild.currentResult}"
        }
        failure {
            echo 'Build failed — check the Lint/Test/Build stage logs above.'
        }
    }
}
