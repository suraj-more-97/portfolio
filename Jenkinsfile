pipeline {
    agent any
    triggers {
        pollSCM('H/5 * * * *')
            }
    stages {
        stage('Check Environment') {
            steps {
                bat 'node --version'
                bat 'npm --version'
            }
        }

        stage('Checkout') {
            steps {
                echo 'Source code is available from GitHub'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build React App') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Archive Artifacts') {
            steps {
                echo 'Archiving React production build files'
                archiveArtifacts artifacts: 'build/**', fingerprint: true
            }
        }
    }
}
