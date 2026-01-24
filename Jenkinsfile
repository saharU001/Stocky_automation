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
                bat 'npx cypress run --reporter mochawesome --reporter-options reportDir=reports/mochawesome-report,overwrite=false,html=true,json=true'
            }
        }
    }
    post {
        always {
            // Archive le rapport JSON/HTML pour pouvoir le consulter plus tard
            archiveArtifacts artifacts: 'reports/mochawesome-report/**', allowEmptyArchive: true
            // Publie le rapport HTML dans Jenkins avec HTML Publisher Plugin
            publishHTML(target: [
                allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'reports/mochawesome-report',
                reportFiles: 'mochawesome.html',
                reportName: 'Mochawesome Test Report'
            ])
        }
    }
}
