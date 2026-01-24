pipeline {
    agent any
    tools {
        nodejs 'nodejs'
    }
    stages {
        stage('Install dependencies') {
            steps {
                bat 'npm ci'
            }
        }
        stage('Run Cypress tests') {
            steps {
                bat 'npx cypress run --reporter mocha-junit-reporter --reporter-options "mochaFile=cypress/results/results.xml,toConsole=true"'
            }
        }
    }
    post {
        always {
            archiveArtifacts artifacts: 'cypress/screenshots/**', allowEmptyArchive: true
            archiveArtifacts artifacts: 'cypress/videos/**', allowEmptyArchive: true
            junit 'cypress/results/*.xml'
        }
    }
}
