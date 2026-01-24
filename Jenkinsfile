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
        stage('Run tests') {
            steps {
                // Lance tes tests Mocha avec le reporter qui génère un fichier XML
                bat 'npx mocha --reporter mocha-junit-reporter --reporter-options mochaFile=results.xml'
            }
        }
    }
    post {
        always {
            // Ici on dit à Jenkins de chercher le fichier results.xml pour afficher les résultats
            junit 'results.xml'
        }
    }
}
